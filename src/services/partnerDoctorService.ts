import "server-only";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { Doctor } from "@/services/db";
import {
  DOCTOR_FULL_SELECT_FIELDS,
  DOCTOR_CARD_SELECT_FIELDS,
  formatDoctor,
} from "@/lib/doctorFormat";
import { ensureStorageUrl } from "@/services/storageService";
import { generateDoctorSlug, resolveUniqueDoctorSlug } from "@/lib/slugify";
import { logger } from "@/lib/logger";
import {
  PartnerDoctorChamberFormValues,
  AddPartnerDoctorFormValues,
  UpdatePartnerDoctorFormValues,
} from "@/lib/validations/doctor";

async function findInitialDoctorById(doctorId: string) {
  const { initialDoctors } = await import("@/services/initialDoctors");
  return initialDoctors.find((d) => d.id === doctorId);
}

/**
 * Fetch all doctors practicing in a given partner's hospital/chamber.
 */
export async function fetchPartnerDoctors(partnerId: string): Promise<Doctor[]> {
  const data = await prisma.doctor.findMany({
    where: { partnerId },
    orderBy: { createdAt: "desc" },
    select: DOCTOR_FULL_SELECT_FIELDS,
  });

  return data.map(formatDoctor);
}

/**
 * Fetch active doctors available to be linked to a partner.
 */
export async function fetchAvailableDoctorsToLink(params: {
  search?: string;
  page: number;
  limit: number;
}): Promise<{ doctors: Doctor[]; hasMore: boolean; total: number }> {
  const { search, page, limit } = params;
  const safePage = Math.max(1, page);
  const safeLimit = Math.max(1, Math.min(limit, 100));
  const skip = (safePage - 1) * safeLimit;
  const trimmed = search?.trim();

  const andConditions: Prisma.DoctorWhereInput[] = [{ partnerId: null }];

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
    doctors: data.map(formatDoctor),
    hasMore: total > skip + data.length,
    total,
  };
}

/**
 * Links a doctor to a partner facility inside an atomic transaction.
 */
export async function linkDoctorToPartnerService(
  partnerId: string,
  cleanDoctorId: string,
  chamberData: PartnerDoctorChamberFormValues
): Promise<{ success: boolean; error?: string }> {
  const initDocFallback = await findInitialDoctorById(cleanDoctorId);

  return prisma.$transaction(async (txPrisma) => {
    const partner = await txPrisma.partner.findUnique({
      where: { id: partnerId },
      select: { name: true, address: true, phone: true, upazila: true },
    });

    if (!partner) {
      return { success: false, error: "পার্টনার খুঁজে পাওয়া যায়নি।" };
    }

    const existingDoctor = await txPrisma.doctor.findUnique({
      where: { id: cleanDoctorId },
      select: { id: true, partnerId: true, name: true },
    });

    if (existingDoctor) {
      if (existingDoctor.partnerId && existingDoctor.partnerId !== partnerId) {
        logger.warn(
          `[Security Warning] Doctor link IDOR blocked: Partner ${partnerId} attempted to link doctor ${cleanDoctorId} (${existingDoctor.name}) already linked to partner ${existingDoctor.partnerId}`
        );
        return {
          success: false,
          error: "এই চিকিৎসক ইতিমধ্যে অন্য একটি পার্টনার প্রতিষ্ঠানের সাথে যুক্ত আছেন। অন্য পার্টনারের ডাক্তার পরিবর্তন করা সম্ভব নয়।",
        };
      }

      await txPrisma.doctor.update({
        where: { id: cleanDoctorId },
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
      return { success: true };
    }

    if (initDocFallback) {
      await txPrisma.doctor.create({
        data: {
          id: initDocFallback.id,
          name: initDocFallback.name,
          nameEn: initDocFallback.nameEn || null,
          specialty: initDocFallback.specialty,
          department: initDocFallback.department,
          degrees: initDocFallback.degrees,
          designation: initDocFallback.designation,
          chamberName: partner.name,
          chamberAddress: partner.address,
          roomNo: chamberData.roomNo?.trim() || initDocFallback.roomNo || null,
          visitingDays: chamberData.visitingDays?.trim() || initDocFallback.visitingDays,
          visitingHours: chamberData.visitingHours?.trim() || initDocFallback.visitingHours,
          serialPhone: chamberData.serialPhone?.trim() || partner.phone || initDocFallback.serialPhone,
          consultationFee: chamberData.consultationFee !== undefined ? chamberData.consultationFee.trim() || null : initDocFallback.consultationFee || null,
          imageUrl: initDocFallback.imageUrl || null,
          partnerId,
          upazila: partner.upazila || initDocFallback.upazila || "feni-sadar",
          isActive: true,
          availableToday: initDocFallback.availableToday ?? true,
          notice: initDocFallback.notice || null,
        },
      });
      return { success: true };
    }

    return { success: false, error: "ডাক্তার খুঁজে পাওয়া যায়নি।" };
  });
}

/**
 * Unlinks a doctor from a partner facility.
 */
export async function unlinkDoctorFromPartnerService(
  partnerId: string,
  cleanDoctorId: string
): Promise<{ success: boolean; error?: string }> {
  const initDoc = await findInitialDoctorById(cleanDoctorId);

  return prisma.$transaction(async (txPrisma) => {
    const doctor = await txPrisma.doctor.findUnique({
      where: { id: cleanDoctorId },
      select: { partnerId: true },
    });

    if (!doctor || doctor.partnerId !== partnerId) {
      return { success: false, error: "এই ডাক্তার আপনার চেম্বারের অন্তর্ভুক্ত নয়।" };
    }

    await txPrisma.doctor.update({
      where: { id: cleanDoctorId },
      data: {
        partnerId: null,
        roomNo: null,
        chamberName: initDoc?.chamberName || "",
        chamberAddress: initDoc?.chamberAddress || "",
        ...(initDoc?.upazila ? { upazila: initDoc.upazila } : {}),
      },
    });

    return { success: true };
  });
}

/**
 * Creates and links a new doctor to a partner facility.
 */
export async function createPartnerDoctorService(
  partnerId: string,
  input: AddPartnerDoctorFormValues
): Promise<{ success: boolean; doctor?: Doctor; error?: string; partnerName?: string }> {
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
      isActive: input.isActive ?? true,
      availableToday: input.availableToday ?? true,
      onLeaveUntil: input.onLeaveUntil ? new Date(input.onLeaveUntil) : null,
      notice: cleanNotice,
    },
  });

  return {
    success: true,
    doctor: formatDoctor(created),
    partnerName: partner.name,
  };
}

/**
 * Updates a partner doctor's chamber and schedule details.
 */
export async function updatePartnerDoctorChamberService(
  partnerId: string,
  doctorId: string,
  input: UpdatePartnerDoctorFormValues
): Promise<{ success: boolean; slug?: string; error?: string }> {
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

  return { success: true, slug: doctor.slug || undefined };
}

/**
 * Deletes or unlinks a doctor from a partner chamber.
 */
export async function deletePartnerDoctorService(
  partnerId: string,
  cleanDoctorId: string
): Promise<{ success: boolean; error?: string }> {
  const initDoc = await findInitialDoctorById(cleanDoctorId);

  return prisma.$transaction(async (txPrisma) => {
    const doctor = await txPrisma.doctor.findUnique({
      where: { id: cleanDoctorId },
      select: { id: true, partnerId: true },
    });

    if (!doctor || doctor.partnerId !== partnerId) {
      return { success: false, error: "এই ডাক্তার আপনার চেম্বারের অন্তর্ভুক্ত নয়।" };
    }

    if (initDoc) {
      await txPrisma.doctor.update({
        where: { id: cleanDoctorId },
        data: {
          partnerId: null,
          roomNo: null,
          chamberName: initDoc.chamberName || "",
          chamberAddress: initDoc.chamberAddress || "",
          ...(initDoc.upazila ? { upazila: initDoc.upazila } : {}),
        },
      });
    } else {
      await txPrisma.doctor.delete({
        where: { id: cleanDoctorId },
      });
    }

    return { success: true };
  });
}
