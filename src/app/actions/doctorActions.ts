"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/client/client";
import { Doctor } from "@/services/db";
import { initialDoctors } from "@/services/initialDoctors";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { updateTag, revalidatePath } from "next/cache";
import { invalidateMemoryCacheByTag } from "@/lib/memoryCache";
import { PaginatedResult } from "@/types/pagination";
import { hasAdminPermission } from "@/lib/permissions";
import { ensureStorageUrl } from "@/services/storageService";
import { generateDoctorSlug, sanitizeDoctorSlug, resolveUniqueDoctorSlug } from "@/lib/slugify";
import { notifyDoctorUpdatedToIndexNow } from "@/lib/seo/indexNowHelper";
import {
  serializeDoctorWithChambers,
  stripInternalDoctorNotice,
} from "@/lib/doctorChamberUtils";
import {
  formatDoctor,
  DOCTOR_FULL_SELECT_FIELDS,
  DOCTOR_ADMIN_SELECT_FIELDS,
} from "@/lib/doctorFormat";
import {
  getDoctorsAction as _getDoctorsAction,
  getDoctorsByDepartmentAction as _getDoctorsByDepartmentAction,
  getDoctorImageAction as _getDoctorImageAction,
  getDoctorByIdAction as _getDoctorByIdAction,
  getRelatedDoctorsAction as _getRelatedDoctorsAction,
} from "./doctorQueryActions";

export async function getDoctorsAction(): Promise<Doctor[]> {
  return _getDoctorsAction();
}

export async function getDoctorsByDepartmentAction(department: string): Promise<Doctor[]> {
  return _getDoctorsByDepartmentAction(department);
}

export async function getDoctorImageAction(id: string): Promise<string | null> {
  return _getDoctorImageAction(id);
}

export async function getDoctorByIdAction(idOrSlug: string) {
  return _getDoctorByIdAction(idOrSlug);
}

export async function getRelatedDoctorsAction(
  department: string,
  excludeDoctorId: string,
  limit = 3
) {
  return _getRelatedDoctorsAction(department, excludeDoctorId, limit);
}

const DOCTORS_TAG = "doctors";

function bustDoctorCaches(slugOrId?: string, department?: string) {
  invalidateMemoryCacheByTag(DOCTORS_TAG);
  invalidateMemoryCacheByTag("admin-stats");
  updateTag(DOCTORS_TAG);
  updateTag("admin-stats");
  revalidatePath("/consultants");
  revalidatePath("/admin/doctors");
  if (slugOrId) {
    revalidatePath(`/consultants/${slugOrId}`);
    notifyDoctorUpdatedToIndexNow(slugOrId, department).catch((err) => {
      logger.warn(`[IndexNow] Doctor ping failed for ${slugOrId}:`, err);
    });
  }
}

async function verifyDoctorAdmin(): Promise<boolean> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") return false;
  const role = session.adminRole || "super_admin";
  return hasAdminPermission(role, "manage_doctors");
}

export interface GetPaginatedDoctorsAdminParams {
  page?: number;
  pageSize?: number;
  search?: string;
  department?: string;
  upazila?: string;
  isActive?: boolean;
}

export interface PaginatedDoctorsAdminResult extends PaginatedResult<Doctor> {
  pendingCount: number;
}

export async function getPaginatedDoctorsAdminAction(
  params?: GetPaginatedDoctorsAdminParams
): Promise<PaginatedDoctorsAdminResult> {
  if (!await verifyDoctorAdmin()) {
    return {
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: params?.pageSize || 10,
      pendingCount: 0,
    };
  }

  const page = Math.max(1, params?.page || 1);
  const pageSize = Math.max(1, params?.pageSize || 10);
  const search = params?.search?.trim();
  const department = params?.department;
  const upazila = params?.upazila;
  const isActive = params?.isActive;

  const where: Prisma.DoctorWhereInput = {};
  if (department && department !== "all") {
    where.department = department;
  }
  if (upazila && upazila !== "all") {
    where.upazila = upazila;
  }
  if (isActive !== undefined) {
    where.isActive = isActive;
  }
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { nameEn: { contains: search, mode: "insensitive" } },
      { specialty: { contains: search, mode: "insensitive" } },
      { department: { contains: search, mode: "insensitive" } },
      { chamberName: { contains: search, mode: "insensitive" } },
      { chamberAddress: { contains: search, mode: "insensitive" } },
      { serialPhone: { contains: search, mode: "insensitive" } },
      { partner: { is: { name: { contains: search, mode: "insensitive" } } } },
      { partner: { is: { logoText: { contains: search, mode: "insensitive" } } } },
    ];
  }

  try {
    const [totalItems, data, pendingCount] = await Promise.all([
      prisma.doctor.count({ where }),
      prisma.doctor.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: {
          ...DOCTOR_ADMIN_SELECT_FIELDS,
          imageUrl: false,
        },
      }),
      prisma.doctor.count({ where: { isActive: false } }),
    ]);

    // Non-blocking auto-cleanup of legacy partner notice tags in the database
    prisma.doctor.findMany({
      where: { notice: { contains: "[পার্টনার আবেদন:" } },
      select: { id: true, notice: true },
      take: 20,
    }).then((legacyDocs) => {
      for (const d of legacyDocs) {
        prisma.doctor.update({
          where: { id: d.id },
          data: {
            notice: stripInternalDoctorNotice(d.notice),
            isActive: true,
            availableToday: true,
          },
        }).catch(() => {});
      }
    }).catch(() => {});

    return {
      data: data.map(formatDoctor),
      totalItems,
      totalPages: Math.max(1, Math.ceil(totalItems / pageSize)),
      currentPage: page,
      pageSize,
      pendingCount,
    };
  } catch (error) {
    logger.error("Error in getPaginatedDoctorsAdminAction:", error);
    return { data: [], totalItems: 0, totalPages: 1, currentPage: 1, pageSize, pendingCount: 0 };
  }
}

/**
 * Fetch all doctors including inactive ones (for Admin dashboard).
 */
export async function getAllDoctorsAdminAction(): Promise<Doctor[]> {
  if (!await verifyDoctorAdmin()) return [];

  try {
    const data = await prisma.doctor.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        ...DOCTOR_ADMIN_SELECT_FIELDS,
        imageUrl: false,
      },
    });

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
  doctor: Omit<Doctor, "id">
): Promise<{ success: boolean; doctor?: Doctor; error?: string }> {
  if (!await verifyDoctorAdmin()) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  const newDocId = `doc_${crypto.randomUUID().slice(0, 8)}`;
  try {
    const baseSlug = doctor.slug?.trim()
      ? sanitizeDoctorSlug(doctor.slug)
      : generateDoctorSlug(doctor.name, doctor.nameEn || undefined) || `doc-${newDocId.replace(/^doc_/, "")}`;
    const disambiguator = doctor.specialty || doctor.department || undefined;
    const resolvedSlug = await resolveUniqueDoctorSlug(prisma, baseSlug, undefined, disambiguator);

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

    const d = await prisma.doctor.create({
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
        imageUrl: (await ensureStorageUrl(doctor.imageUrl, "doctors")) || null,
        partnerId: primaryChamber.partnerId || doctor.partnerId || null,
        upazila: primaryChamber.upazila || doctor.upazila || "feni-sadar",
        isActive: doctor.isActive ?? true,
        availableToday: doctor.availableToday ?? true,
        onLeaveUntil: doctor.onLeaveUntil ? new Date(doctor.onLeaveUntil) : null,
        notice: noticeWithChambers || null,
      },
      select: DOCTOR_FULL_SELECT_FIELDS,
    });

    bustDoctorCaches(d.slug || d.id, d.department);
    return {
      success: true,
      doctor: formatDoctor(d),
    };
  } catch (error) {
    logger.error("Error in addDoctorAction:", error);
    return { success: false, error: "ডাক্তারের তথ্য যুক্ত করতে সমস্যা হয়েছে।" };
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
      finalSlug = await resolveUniqueDoctorSlug(prisma, sanitized, id, disambiguator);
    } else if (doctor.name) {
      const current = await prisma.doctor.findUnique({
        where: { id },
        select: { slug: true },
      });
      if (!current?.slug) {
        finalSlug = await resolveUniqueDoctorSlug(
          prisma,
          generateDoctorSlug(doctor.name, doctor.nameEn || undefined),
          id,
          disambiguator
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

    await prisma.doctor.update({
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
        ...(doctor.imageUrl !== undefined && { imageUrl: (await ensureStorageUrl(doctor.imageUrl, "doctors", id)) || null }),
        ...(doctor.partnerId !== undefined && { partnerId: doctor.partnerId || null }),
        ...(doctor.upazila !== undefined && { upazila: doctor.upazila || "feni-sadar" }),
        ...(doctor.isActive !== undefined && { isActive: doctor.isActive }),
        ...(doctor.availableToday !== undefined && { availableToday: doctor.availableToday }),
        ...(doctor.onLeaveUntil !== undefined && {
          onLeaveUntil: doctor.onLeaveUntil ? new Date(doctor.onLeaveUntil) : null,
        }),
        ...(finalNotice !== undefined && { notice: finalNotice }),
      },
    });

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
    const existing = await prisma.doctor.findUnique({
      where: { id },
      select: { id: true, name: true, slug: true, notice: true, department: true },
    });

    if (!existing) {
      return { success: false, error: "ডাক্তারের তথ্য খুঁজে পাওয়া যায়নি।" };
    }

    const updatedNotice = stripInternalDoctorNotice(existing.notice);

    await prisma.doctor.update({
      where: { id },
      data: {
        isActive: true,
        availableToday: true,
        notice: updatedNotice,
      },
    });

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
    await prisma.doctor.delete({
      where: { id },
    });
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

    const res = await prisma.doctor.createMany({
      data: dataWithSlugs,
      skipDuplicates: true,
    });

    bustDoctorCaches();
    return { success: true, count: res.count };
  } catch (error) {
    logger.error("Error in seedDoctorsAction:", error);
    return { success: false, error: "ডাক্তার সিড করতে সমস্যা হয়েছে।" };
  }
}
