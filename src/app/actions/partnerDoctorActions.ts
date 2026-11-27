"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { Doctor } from "@/services/db";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";

async function findInitialDoctorById(doctorId: string) {
  const { initialDoctors } = await import("@/services/initialDoctors");
  return initialDoctors.find((d) => d.id === doctorId);
}
import { updateTag, revalidateTag, revalidatePath } from "next/cache";
import { invalidateMemoryCacheByTag } from "@/lib/memoryCache";
import { ensureStorageUrl } from "@/services/storageService";
import { generateDoctorSlug, resolveUniqueDoctorSlug } from "@/lib/slugify";
import { broadcastAdminAlert } from "@/lib/realtimeEmitter";

import {
  formatDoctor,
  DOCTOR_CARD_SELECT_FIELDS,
  DOCTOR_FULL_SELECT_FIELDS,
} from "@/lib/doctorFormat";

const DOCTORS_TAG = "doctors";

async function getAuthenticatedPartnerId(): Promise<string | null> {
  const session = await getSessionUser();
  if (!session || (session.role !== "partner" && session.role !== "partner_staff")) {
    return null;
  }
  return session.role === "partner_staff" ? session.partnerId || null : session.userId;
}

/**
 * Validates that the active session is a primary partner organization or a staff member
 * with 'manager' role. Cashier staff are strictly restricted to billing and card verification.
 */
async function getAuthorizedPartnerManagerId(): Promise<string | null> {
  const session = await getSessionUser();
  if (!session) return null;
  if (session.role === "partner") return session.userId;
  if (session.role === "partner_staff" && session.staffRole === "manager") {
    return session.partnerId || session.userId;
  }
  return null;
}

function revalidateDoctorCaches(doctorSlug?: string) {
  try {
    invalidateMemoryCacheByTag(DOCTORS_TAG);
    invalidateMemoryCacheByTag("admin-stats");
    updateTag(DOCTORS_TAG);
    updateTag("admin-stats");
    revalidateTag(DOCTORS_TAG, "max");
    revalidateTag("admin-stats", "max");
    revalidatePath("/consultants");
    revalidatePath("/api/doctors-cards");
    // Removed: updateTag(PARTNERS_TAG) / revalidatePath("/partner-hospitals") — doctor updates must not bust partner hospital caches
    revalidatePath("/partner/dashboard");
    revalidatePath("/admin/doctors");
    if (doctorSlug) {
      revalidatePath(`/consultants/${doctorSlug}`);
    }
  } catch (err) {
    logger.warn("[partnerDoctorActions] Revalidation error:", err);
  }
}

import {
  partnerDoctorChamberSchema,
  addPartnerDoctorSchema,
  updatePartnerDoctorSchema,
  type PartnerDoctorChamberFormValues,
  type AddPartnerDoctorFormValues,
  type UpdatePartnerDoctorFormValues,
} from "@/lib/validations/doctor";

export type PartnerDoctorChamberInput = PartnerDoctorChamberFormValues;
export type AddPartnerDoctorInput = AddPartnerDoctorFormValues;
export type UpdatePartnerDoctorInput = UpdatePartnerDoctorFormValues;

/**
 * Fetch all doctors practicing in the logged-in partner's hospital/chamber.
 */
export async function getPartnerDoctorsAction(): Promise<{
  success: boolean;
  doctors: Doctor[];
  error?: string;
}> {
  const partnerId = await getAuthenticatedPartnerId();
  if (!partnerId) {
    return { success: false, doctors: [], error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    const data = await prisma.doctor.findMany({
      where: { partnerId },
      orderBy: { createdAt: "desc" },
      select: DOCTOR_FULL_SELECT_FIELDS,
    });

    return { success: true, doctors: data.map(formatDoctor) };
  } catch (error) {
    logger.error("Error in getPartnerDoctorsAction:", error);
    return { success: false, doctors: [], error: "ডাক্তারদের তালিকা লোড করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Fetch active doctors available to be linked to this partner (with pagination).
 */
export async function getAvailableDoctorsToLinkAction(
  search?: string,
  page: number = 1,
  limit: number = 50
): Promise<{
  success: boolean;
  doctors: Doctor[];
  hasMore: boolean;
  total: number;
  error?: string;
}> {
  const partnerId = await getAuthorizedPartnerManagerId();
  if (!partnerId) {
    return {
      success: false,
      doctors: [],
      hasMore: false,
      total: 0,
      error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র পার্টনার ও ম্যানেজাররা ডাক্তার লিঙ্ক করতে পারেন।",
    };
  }

  const safePage = Math.max(1, page);
  const safeLimit = Math.max(1, Math.min(limit, 100));
  const skip = (safePage - 1) * safeLimit;
  const trimmed = search?.trim();

  try {
    const andConditions: Prisma.DoctorWhereInput[] = [
      { partnerId: null },
    ];

    if (trimmed) {
      andConditions.push({
        OR: [
          { name: { contains: trimmed, mode: "insensitive" } },
          { specialty: { contains: trimmed, mode: "insensitive" } },
          { department: { contains: trimmed, mode: "insensitive" } },
          { degrees: { contains: trimmed, mode: "insensitive" } },
          { designation: { contains: trimmed, mode: "insensitive" } },
          { chamberName: { contains: trimmed, mode: "insensitive" } },
        ],
      });
    }

    const where: Prisma.DoctorWhereInput = {
      isActive: true,
      AND: andConditions,
    };

    const [total, data] = await Promise.all([
      prisma.doctor.count({ where }),
      prisma.doctor.findMany({
        where,
        orderBy: { name: "asc" },
        skip,
        take: safeLimit,
        select: DOCTOR_CARD_SELECT_FIELDS,
      }),
    ]);

    return {
      success: true,
      doctors: data.map(formatDoctor),
      hasMore: total > skip + data.length,
      total,
    };
  } catch (error) {
    logger.error("Error in getAvailableDoctorsToLinkAction:", error);
    return {
      success: false,
      doctors: [],
      hasMore: false,
      total: 0,
      error: "উপলব্ধ ডাক্তার লোড করতে সমস্যা হয়েছে।",
    };
  }
}

/**
 * Link an existing doctor to this partner's chamber.
 */
export async function linkDoctorToPartnerAction(
  doctorId: string,
  chamberData: PartnerDoctorChamberInput
): Promise<{ success: boolean; error?: string }> {
  const partnerId = await getAuthorizedPartnerManagerId();
  if (!partnerId) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র পার্টনার ও ম্যানেজাররা ডাক্তার লিঙ্ক করতে পারেন।" };
  }

  const parsed = partnerDoctorChamberSchema.safeParse(chamberData);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message || "সঠিক চেম্বার তথ্য দিন।" };
  }

  try {
    const partner = await prisma.partner.findUnique({
      where: { id: partnerId },
      select: { name: true, address: true, phone: true, upazila: true },
    });

    if (!partner) {
      return { success: false, error: "পার্টনার খুঁজে পাওয়া যায়নি।" };
    }

    const existingDoctor = await prisma.doctor.findUnique({
      where: { id: doctorId },
      select: { id: true, partnerId: true, name: true },
    });

    if (existingDoctor) {
      if (existingDoctor.partnerId && existingDoctor.partnerId !== partnerId) {
        logger.warn(
          `[Security Warning] Doctor link IDOR blocked: Partner ${partnerId} attempted to link doctor ${doctorId} (${existingDoctor.name}) already linked to partner ${existingDoctor.partnerId}`
        );
        return {
          success: false,
          error: "এই চিকিৎসক ইতিমধ্যে অন্য একটি পার্টনার প্রতিষ্ঠানের সাথে যুক্ত আছেন। অন্য পার্টনারের ডাক্তার পরিবর্তন করা সম্ভব নয়।",
        };
      }
    } else {
      const initDoc = await findInitialDoctorById(doctorId);
      if (initDoc) {
        await prisma.doctor.create({
          data: {
            id: initDoc.id,
            name: initDoc.name,
            nameEn: initDoc.nameEn || null,
            specialty: initDoc.specialty,
            department: initDoc.department,
            degrees: initDoc.degrees,
            designation: initDoc.designation,
            chamberName: partner.name,
            chamberAddress: partner.address,
            roomNo: chamberData.roomNo?.trim() || initDoc.roomNo || null,
            visitingDays: chamberData.visitingDays?.trim() || initDoc.visitingDays,
            visitingHours: chamberData.visitingHours?.trim() || initDoc.visitingHours,
            serialPhone: chamberData.serialPhone?.trim() || partner.phone || initDoc.serialPhone,
            consultationFee: chamberData.consultationFee !== undefined ? chamberData.consultationFee.trim() || null : initDoc.consultationFee || null,
            imageUrl: initDoc.imageUrl || null,
            partnerId,
            upazila: partner.upazila || initDoc.upazila || "feni-sadar",
            isActive: true,
            availableToday: initDoc.availableToday ?? true,
            notice: initDoc.notice || null,
          },
        });
        revalidateDoctorCaches();
        return { success: true };
      }
      return { success: false, error: "ডাক্তার খুঁজে পাওয়া যায়নি।" };
    }

    await prisma.doctor.update({
      where: { id: doctorId },
      data: {
        partnerId,
        chamberName: partner.name,
        chamberAddress: partner.address,
        upazila: partner.upazila || "feni-sadar",
        roomNo: chamberData.roomNo?.trim() || null,
        ...(chamberData.visitingDays?.trim() && { visitingDays: chamberData.visitingDays.trim() }),
        ...(chamberData.visitingHours?.trim() && { visitingHours: chamberData.visitingHours.trim() }),
        ...(chamberData.serialPhone?.trim() ? { serialPhone: chamberData.serialPhone.trim() } : { serialPhone: partner.phone }),
        ...(chamberData.consultationFee !== undefined && { consultationFee: chamberData.consultationFee.trim() || null }),
      },
    });

    revalidateDoctorCaches();
    return { success: true };
  } catch (error) {
    logger.error("Error in linkDoctorToPartnerAction:", error);
    return { success: false, error: "ডাক্তার লিঙ্ক করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Unlink a doctor from this partner's chamber.
 */
export async function unlinkDoctorFromPartnerAction(
  doctorId: string
): Promise<{ success: boolean; error?: string }> {
  const partnerId = await getAuthorizedPartnerManagerId();
  if (!partnerId) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র পার্টনার ও ম্যানেজাররা ডাক্তার আনলিঙ্ক করতে পারেন।" };
  }

  try {
    const doctor = await prisma.doctor.findUnique({
      where: { id: doctorId },
      select: { partnerId: true },
    });

    if (!doctor || doctor.partnerId !== partnerId) {
      return { success: false, error: "এই ডাক্তার আপনার চেম্বারের অন্তর্ভুক্ত নয়।" };
    }

    const initDoc = await findInitialDoctorById(doctorId);

    await prisma.doctor.update({
      where: { id: doctorId },
      data: {
        partnerId: null,
        roomNo: null,
        chamberName: initDoc?.chamberName || "",
        chamberAddress: initDoc?.chamberAddress || "",
        ...(initDoc?.upazila ? { upazila: initDoc.upazila } : {}),
      },
    });

    revalidateDoctorCaches();
    return { success: true };
  } catch (error) {
    logger.error("Error in unlinkDoctorFromPartnerAction:", error);
    return { success: false, error: "ডাক্তার আনলিঙ্ক করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Add a new specialist doctor directly to this partner's chamber.
 */
export async function addPartnerDoctorAction(
  input: AddPartnerDoctorInput
): Promise<{ success: boolean; doctor?: Doctor; error?: string }> {
  const partnerId = await getAuthorizedPartnerManagerId();
  if (!partnerId) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র পার্টনার ও ম্যানেজাররা নতুন ডাক্তার যুক্ত করতে পারেন।" };
  }

  const parsed = addPartnerDoctorSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message || "অনুগ্রহ করে সকল আবশ্যকীয় তথ্য পূরণ করুন।" };
  }

  try {
    const partner = await prisma.partner.findUnique({
      where: { id: partnerId },
      select: { name: true, address: true, upazila: true },
    });

    if (!partner) {
      return { success: false, error: "পার্টনার খুঁজে পাওয়া যায়নি।" };
    }

    const newDocId = `doc_${crypto.randomUUID().slice(0, 8)}`;
    const baseSlug = generateDoctorSlug(input.name.trim(), input.nameEn?.trim()) || `doc-${newDocId.replace(/^doc_/, "")}`;
    const disambiguator = input.specialty.trim() || input.department.trim() || undefined;
    const resolvedSlug = await resolveUniqueDoctorSlug(prisma, baseSlug, undefined, disambiguator);
    const cleanNotice = input.notice ? input.notice.trim() || null : null;
    const created = await prisma.doctor.create({
      data: {
        id: newDocId,
        slug: resolvedSlug,
        name: input.name.trim(),
        nameEn: input.nameEn?.trim() || null,
        specialty: input.specialty.trim(),
        department: input.department.trim(),
        degrees: input.degrees?.trim() || "",
        designation: input.designation?.trim() || "",
        chamberName: partner.name,
        chamberAddress: partner.address,
        roomNo: input.roomNo?.trim() || null,
        visitingDays: input.visitingDays.trim(),
        visitingHours: input.visitingHours.trim(),
        serialPhone: input.serialPhone.trim(),
        consultationFee: input.consultationFee?.trim() || null,
        imageUrl: (await ensureStorageUrl(input.imageUrl?.trim(), "doctors")) || null,
        partnerId,
        upazila: input.upazila || partner.upazila || "feni-sadar",
        isActive: input.isActive ?? true, // Auto-approved for verified partners
        availableToday: input.availableToday ?? true,
        onLeaveUntil: input.onLeaveUntil ? new Date(input.onLeaveUntil) : null,
        notice: cleanNotice,
      },
    });

    try {
      broadcastAdminAlert({
        category: "partner_request",
        titleBn: `পার্টনার চেম্বারে নতুন ডাক্তার যুক্ত: ${input.name.trim()} (${partner.name})`,
        titleEn: `Partner added doctor to chamber: ${input.name.trim()} (${partner.name})`,
        id: newDocId,
        timestamp: new Date().toISOString(),
      });
    } catch {}

    revalidateDoctorCaches(resolvedSlug);
    return {
      success: true,
      doctor: formatDoctor(created),
    };
  } catch (error) {
    logger.error("Error in addPartnerDoctorAction:", error);
    return { success: false, error: "নতুন ডাক্তার যুক্ত করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Update chamber details & schedule for a doctor linked to this partner.
 */
export async function updatePartnerDoctorChamberAction(
  doctorId: string,
  input: UpdatePartnerDoctorInput
): Promise<{ success: boolean; error?: string }> {
  const partnerId = await getAuthorizedPartnerManagerId();
  if (!partnerId) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র পার্টনার ও ম্যানেজাররা চেম্বার তথ্য আপডেট করতে পারেন।" };
  }

  const parsed = updatePartnerDoctorSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message || "সঠিক তথ্য প্রদান করুন।" };
  }

  try {
    const doctor = await prisma.doctor.findUnique({
      where: { id: doctorId },
      select: { partnerId: true, slug: true },
    });

    if (!doctor || doctor.partnerId !== partnerId) {
      return { success: false, error: "এই ডাক্তার আপনার চেম্বারের তালিকাভুক্ত নয়।" };
    }

    await prisma.doctor.update({
      where: { id: doctorId },
      data: {
        ...(input.name && { name: input.name.trim() }),
        ...(input.nameEn !== undefined && { nameEn: input.nameEn?.trim() || null }),
        ...(input.specialty && { specialty: input.specialty.trim() }),
        ...(input.department && { department: input.department.trim() }),
        ...(input.degrees !== undefined && { degrees: input.degrees?.trim() || "" }),
        ...(input.designation !== undefined && { designation: input.designation?.trim() || "" }),
        ...(input.roomNo !== undefined && { roomNo: input.roomNo?.trim() || null }),
        ...(input.visitingDays && { visitingDays: input.visitingDays.trim() }),
        ...(input.visitingHours && { visitingHours: input.visitingHours.trim() }),
        ...(input.serialPhone && { serialPhone: input.serialPhone.trim() }),
        ...(input.consultationFee !== undefined && { consultationFee: input.consultationFee?.trim() || null }),
        ...(input.imageUrl !== undefined && {
          imageUrl: input.imageUrl?.trim()
            ? (await ensureStorageUrl(input.imageUrl.trim(), "doctors", doctorId)) || null
            : null,
        }),
        ...(input.upazila !== undefined && { upazila: input.upazila || "feni-sadar" }),
        ...(input.isActive !== undefined && { isActive: input.isActive }),
        ...(input.availableToday !== undefined && { availableToday: input.availableToday }),
        ...(input.onLeaveUntil !== undefined && {
          onLeaveUntil: input.onLeaveUntil?.trim() ? new Date(input.onLeaveUntil.trim()) : null,
        }),
        ...(input.notice !== undefined && { notice: input.notice?.trim() || null }),
      },
    });

    revalidateDoctorCaches(doctor.slug || undefined);
    return { success: true };
  } catch (error) {
    logger.error("Error in updatePartnerDoctorChamberAction:", error);
    return { success: false, error: "চেম্বার তথ্য আপডেট করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Delete a doctor created by this partner, or unlink if it is a central directory doctor.
 */
export async function deletePartnerDoctorAction(
  doctorId: string
): Promise<{ success: boolean; error?: string }> {
  const partnerId = await getAuthorizedPartnerManagerId();
  if (!partnerId) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র পার্টনার ও ম্যানেজাররা ডাক্তার মুছে ফেলতে পারেন।" };
  }

  try {
    const doctor = await prisma.doctor.findUnique({
      where: { id: doctorId },
      select: { id: true, partnerId: true },
    });

    if (!doctor || doctor.partnerId !== partnerId) {
      return { success: false, error: "এই ডাক্তার আপনার চেম্বারের অন্তর্ভুক্ত নয়।" };
    }

    const initDoc = await findInitialDoctorById(doctorId);

    if (initDoc) {
      await prisma.doctor.update({
        where: { id: doctorId },
        data: {
          partnerId: null,
          roomNo: null,
          chamberName: initDoc.chamberName || "",
          chamberAddress: initDoc.chamberAddress || "",
          ...(initDoc.upazila ? { upazila: initDoc.upazila } : {}),
        },
      });
    } else {
      await prisma.doctor.delete({
        where: { id: doctorId },
      });
    }

    revalidateDoctorCaches();
    return { success: true };
  } catch (error) {
    logger.error("Error in deletePartnerDoctorAction:", error);
    return { success: false, error: "ডাক্তার মুছে ফেলতে সমস্যা হয়েছে।" };
  }
}
