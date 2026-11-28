"use server";

import { prisma, withDbRetry } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { Doctor } from "@/services/db";
import { logger } from "@/lib/logger";
import { updateTag } from "next/cache";
import { ensureStorageUrl } from "@/services/storageService";
import { generateDoctorSlug, sanitizeDoctorSlug, resolveUniqueDoctorSlug } from "@/lib/slugify";
import {
  serializeDoctorWithChambers,
  stripInternalDoctorNotice,
} from "@/lib/doctorChamberUtils";
import {
  formatDoctor,
  DOCTOR_FULL_SELECT_FIELDS,
  DOCTOR_ADMIN_SELECT_FIELDS,
} from "@/lib/doctorFormat";
import { bustDoctorCaches, verifyDoctorAdmin } from "@/lib/doctorAdminUtils";
import { ActionResult, successResult, failureResult } from "@/lib/actionClient";
import { doctorMutationSchema } from "@/lib/validations/doctor";
import {
  getDoctors,
  getDoctorsByDepartment,
  getDoctorImage,
  getDoctorById,
  getRelatedDoctors,
  searchDoctors,
} from "@/dal/doctorQueries";

export async function getDoctorsAction(): Promise<Doctor[]> {
  return getDoctors();
}

export async function getDoctorsByDepartmentAction(department: string): Promise<Doctor[]> {
  return getDoctorsByDepartment(department);
}

export async function getDoctorImageAction(id: string): Promise<string | null> {
  return getDoctorImage(id);
}

export async function getDoctorByIdAction(idOrSlug: string) {
  return getDoctorById(idOrSlug);
}

export async function getRelatedDoctorsAction(
  department: string,
  excludeDoctorId: string,
  limit = 3
) {
  return getRelatedDoctors(department, excludeDoctorId, limit);
}

export async function searchDoctorsAction(
  query: string,
  options?: { department?: string; upazila?: string; limit?: number }
) {
  return searchDoctors(query, options);
}

/**
 * Fetch all doctors including inactive ones (for Admin dashboard).
 */
export async function getAllDoctorsAdminAction(): Promise<Doctor[]> {
  if (!await verifyDoctorAdmin()) return [];

  try {
    const data = await withDbRetry(() =>
      prisma.doctor.findMany({
        orderBy: { createdAt: "desc" },
        select: {
          ...DOCTOR_ADMIN_SELECT_FIELDS,
          imageUrl: false,
        },
      })
    );

    return data.map(formatDoctor);
  } catch (error) {
    logger.error("Error in getAllDoctorsAdminAction:", error);
    return [];
  }
}

/**
 * Admin action to add a doctor.
 */
export async function addDoctorAction(
  rawDoctor: unknown
): Promise<ActionResult<{ doctor: Doctor }>> {
  if (!await verifyDoctorAdmin()) {
    return failureResult("অননুমোদিত অ্যাক্সেস।");
  }

  const parsed = doctorMutationSchema.safeParse(rawDoctor);
  if (!parsed.success) {
    const errorMsg = parsed.error.issues[0]?.message || "ইনপুট ডাটা সঠিক নয়।";
    return failureResult(errorMsg);
  }

  const doctor = parsed.data;
  const newDocId = `doc_${crypto.randomUUID().slice(0, 8)}`;
  try {
    const baseSlug = doctor.slug?.trim()
      ? sanitizeDoctorSlug(doctor.slug)
      : generateDoctorSlug(doctor.name, doctor.nameEn || undefined) || `doc-${newDocId.replace(/^doc_/, "")}`;
    const disambiguator = doctor.specialty || doctor.department || undefined;
    const resolvedSlug = await withDbRetry(() =>
      resolveUniqueDoctorSlug(prisma, baseSlug, undefined, disambiguator)
    );

    const chambersList = doctor.chambers && doctor.chambers.length > 0
      ? doctor.chambers
      : [
          {
            chamberName: doctor.chamberName,
            chamberAddress: doctor.chamberAddress,
            roomNo: doctor.roomNo,
            visitingDays: doctor.visitingDays,
            visitingHours: doctor.visitingHours,
            serialPhone: doctor.serialPhone,
            consultationFee: doctor.consultationFee,
            partnerId: doctor.partnerId,
            upazila: doctor.upazila,
          },
        ];

    const { primaryChamber, noticeWithChambers } = serializeDoctorWithChambers(
      chambersList,
      doctor.notice
    );

    const resolvedImageUrl = (await ensureStorageUrl(doctor.imageUrl || undefined, "doctors")) || null;

    const d = await withDbRetry(() =>
      prisma.doctor.create({
        data: {
          id: newDocId,
          slug: resolvedSlug,
          name: doctor.name,
          nameEn: doctor.nameEn ? doctor.nameEn.trim() || null : null,
          specialty: doctor.specialty,
          department: doctor.department,
          degrees: doctor.degrees,
          designation: doctor.designation,
          chamberName: primaryChamber.chamberName,
          chamberAddress: primaryChamber.chamberAddress,
          roomNo: primaryChamber.roomNo || null,
          visitingDays: primaryChamber.visitingDays,
          visitingHours: primaryChamber.visitingHours,
          serialPhone: primaryChamber.serialPhone,
          consultationFee: primaryChamber.consultationFee || null,
          imageUrl: resolvedImageUrl,
          partnerId: primaryChamber.partnerId || doctor.partnerId || null,
          upazila: primaryChamber.upazila || doctor.upazila || "feni-sadar",
          isActive: doctor.isActive ?? true,
          availableToday: doctor.availableToday ?? true,
          onLeaveUntil: doctor.onLeaveUntil ? new Date(doctor.onLeaveUntil) : null,
          notice: noticeWithChambers || null,
        },
        select: DOCTOR_FULL_SELECT_FIELDS,
      })
    );

    bustDoctorCaches(d.slug || d.id, d.department);
    return successResult({
      doctor: formatDoctor(d),
    });
  } catch (error) {
    logger.error("Error in addDoctorAction:", error);
    return failureResult("ডাক্তারের তথ্য যুক্ত করতে সমস্যা হয়েছে।");
  }
}

/**
 * Admin action to update a doctor.
 */
export async function updateDoctorAction(
  id: string,
  doctor: Partial<Omit<Doctor, "id">>
): Promise<{ success: boolean; error?: string }> {
  if (!await verifyDoctorAdmin()) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    let finalSlug: string | undefined = undefined;
    const disambiguator = doctor.specialty || doctor.department || undefined;
    if (doctor.slug && doctor.slug.trim()) {
      const sanitized = sanitizeDoctorSlug(doctor.slug);
      finalSlug = await withDbRetry(() =>
        resolveUniqueDoctorSlug(prisma, sanitized, id, disambiguator)
      );
    } else if (doctor.name) {
      const current = await withDbRetry(() =>
        prisma.doctor.findUnique({
          where: { id },
          select: { slug: true },
        })
      );
      if (!current?.slug && doctor.name) {
        finalSlug = await withDbRetry(() =>
          resolveUniqueDoctorSlug(
            prisma,
            generateDoctorSlug(doctor.name!, doctor.nameEn || undefined),
            id,
            disambiguator
          )
        );
      }
    }

    let finalNotice = doctor.notice !== undefined ? stripInternalDoctorNotice(doctor.notice) : undefined;
    let primaryChamberFields: Prisma.DoctorUncheckedUpdateInput = {};
    if (doctor.chambers && doctor.chambers.length > 0) {
      const serialized = serializeDoctorWithChambers(
        doctor.chambers,
        doctor.notice !== undefined ? doctor.notice : undefined
      );
      finalNotice = serialized.noticeWithChambers || null;
      primaryChamberFields = {
        chamberName: serialized.primaryChamber.chamberName,
        chamberAddress: serialized.primaryChamber.chamberAddress,
        roomNo: serialized.primaryChamber.roomNo || null,
        visitingDays: serialized.primaryChamber.visitingDays,
        visitingHours: serialized.primaryChamber.visitingHours,
        serialPhone: serialized.primaryChamber.serialPhone,
        consultationFee: serialized.primaryChamber.consultationFee || null,
        ...(serialized.primaryChamber.partnerId !== undefined && { partnerId: serialized.primaryChamber.partnerId || null }),
        ...(serialized.primaryChamber.upazila !== undefined && { upazila: serialized.primaryChamber.upazila || "feni-sadar" }),
      };
    }

    const resolvedImageUrl =
      doctor.imageUrl !== undefined
        ? (await ensureStorageUrl(doctor.imageUrl, "doctors", id)) || null
        : undefined;

    await withDbRetry(() =>
      prisma.doctor.update({
        where: { id },
        data: {
          ...(finalSlug !== undefined && { slug: finalSlug }),
          ...(doctor.name !== undefined && { name: doctor.name }),
          ...(doctor.nameEn !== undefined && { nameEn: doctor.nameEn ? doctor.nameEn.trim() || null : null }),
          ...(doctor.specialty !== undefined && { specialty: doctor.specialty }),
          ...(doctor.department !== undefined && { department: doctor.department }),
          ...(doctor.degrees !== undefined && { degrees: doctor.degrees }),
          ...(doctor.designation !== undefined && { designation: doctor.designation }),
          ...(doctor.chamberName !== undefined && { chamberName: doctor.chamberName }),
          ...(doctor.chamberAddress !== undefined && { chamberAddress: doctor.chamberAddress }),
          ...(doctor.roomNo !== undefined && { roomNo: doctor.roomNo || null }),
          ...(doctor.visitingDays !== undefined && { visitingDays: doctor.visitingDays }),
          ...(doctor.visitingHours !== undefined && { visitingHours: doctor.visitingHours }),
          ...(doctor.serialPhone !== undefined && { serialPhone: doctor.serialPhone }),
          ...(doctor.consultationFee !== undefined && { consultationFee: doctor.consultationFee || null }),
          ...primaryChamberFields,
          ...(resolvedImageUrl !== undefined && { imageUrl: resolvedImageUrl }),
          ...(doctor.partnerId !== undefined && { partnerId: doctor.partnerId || null }),
          ...(doctor.upazila !== undefined && { upazila: doctor.upazila || "feni-sadar" }),
          ...(doctor.isActive !== undefined && { isActive: doctor.isActive }),
          ...(doctor.availableToday !== undefined && { availableToday: doctor.availableToday }),
          ...(doctor.onLeaveUntil !== undefined && {
            onLeaveUntil: doctor.onLeaveUntil ? new Date(doctor.onLeaveUntil) : null,
          }),
          ...(finalNotice !== undefined && { notice: finalNotice }),
        },
      })
    );

    updateTag(`doctor-${id.toLowerCase()}`);
    if (finalSlug) updateTag(`doctor-${finalSlug.toLowerCase()}`);
    bustDoctorCaches(finalSlug || id, doctor.department);
    return { success: true };
  } catch (error) {
    logger.error("Error in updateDoctorAction:", error);
    return { success: false, error: "তথ্য আপডেট করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Admin action to approve a pending doctor and publish to the main directory.
 */
export async function approveDoctorAction(
  id: string
): Promise<{ success: boolean; message?: string; error?: string }> {
  if (!await verifyDoctorAdmin()) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    const existing = await withDbRetry(() =>
      prisma.doctor.findUnique({
        where: { id },
        select: { id: true, name: true, slug: true, notice: true, department: true },
      })
    );

    if (!existing) {
      return { success: false, error: "ডাক্তারের তথ্য খুঁজে পাওয়া যায়নি।" };
    }

    const updatedNotice = stripInternalDoctorNotice(existing.notice);

    await withDbRetry(() =>
      prisma.doctor.update({
        where: { id },
        data: {
          isActive: true,
          availableToday: true,
          notice: updatedNotice,
        },
      })
    );

    bustDoctorCaches(existing.slug || existing.id, existing.department);

    return {
      success: true,
      message: `"${existing.name}" সফলভাবে অনুমোদিত হয়েছে এবং মূল ডিরেক্টরিতে যুক্ত করা হয়েছে!`,
    };
  } catch (error) {
    logger.error("Error in approveDoctorAction:", error);
    return { success: false, error: "ডাক্তার অনুমোদন করতে সমস্যা হয়েছে।" };
  }
}

/** Admin action to reject a pending doctor application (delegates to deleteDoctorAction). */
export async function rejectDoctorAction(id: string): Promise<{ success: boolean; error?: string }> {
  return deleteDoctorAction(id);
}

/** Admin action to delete a doctor. */
export async function deleteDoctorAction(id: string): Promise<{ success: boolean; error?: string }> {
  if (!await verifyDoctorAdmin()) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    await withDbRetry(() =>
      prisma.doctor.delete({
        where: { id },
      })
    );
    bustDoctorCaches(id);
    return { success: true };
  } catch (error) {
    logger.error("Error in deleteDoctorAction:", error);
    return { success: false, error: "ডাক্তার ডিলিট করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Admin action to seed default doctors into the database if needed.
 */
export async function seedDoctorsAction(): Promise<{ success: boolean; count?: number; error?: string }> {
  if (!await verifyDoctorAdmin()) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    const { initialDoctors } = await import("@/services/initialDoctors");
    const dataWithSlugs = await Promise.all(
      initialDoctors.map(async (doc) => {
        const baseSlug = doc.slug || generateDoctorSlug(doc.name, doc.nameEn) || `doc-${doc.id.replace(/^doc_/, "")}`;
        const uniqueSlug = await resolveUniqueDoctorSlug(prisma, baseSlug, doc.id, doc.specialty || doc.department);
        return {
          id: doc.id,
          slug: uniqueSlug,
          name: doc.name,
          nameEn: doc.nameEn || null,
          specialty: doc.specialty,
          department: doc.department,
          degrees: doc.degrees,
          designation: doc.designation,
          chamberName: doc.chamberName,
          chamberAddress: doc.chamberAddress,
          roomNo: doc.roomNo || null,
          visitingDays: doc.visitingDays,
          visitingHours: doc.visitingHours,
          serialPhone: doc.serialPhone,
          consultationFee: doc.consultationFee || null,
          imageUrl: doc.imageUrl || null,
          partnerId: doc.partnerId || null,
          upazila: doc.upazila || "feni-sadar",
          isActive: doc.isActive ?? true,
          availableToday: doc.availableToday ?? true,
          onLeaveUntil: doc.onLeaveUntil ? new Date(doc.onLeaveUntil) : null,
          notice: doc.notice || null,
        };
      })
    );

    const res = await withDbRetry(() =>
      prisma.doctor.createMany({
        data: dataWithSlugs,
        skipDuplicates: true,
      })
    );

    bustDoctorCaches();
    return { success: true, count: res.count };
  } catch (error) {
    logger.error("Error in seedDoctorsAction:", error);
    return { success: false, error: "ডাক্তার সিড করতে সমস্যা হয়েছে।" };
  }
}
