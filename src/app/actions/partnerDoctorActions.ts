"use server";

import { Doctor } from "@/services/db";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { updateTag, revalidateTag, revalidatePath } from "next/cache";
import { invalidateMemoryCacheByTag } from "@/lib/memoryCache";
import { broadcastAdminAlert } from "@/lib/realtimeEmitter";
import {
  partnerDoctorChamberSchema,
  addPartnerDoctorSchema,
  updatePartnerDoctorSchema,
  type PartnerDoctorChamberFormValues,
  type AddPartnerDoctorFormValues,
  type UpdatePartnerDoctorFormValues,
} from "@/lib/validations/doctor";
import {
  fetchPartnerDoctors,
  fetchAvailableDoctorsToLink,
  linkDoctorToPartnerService,
  unlinkDoctorFromPartnerService,
  createPartnerDoctorService,
  updatePartnerDoctorChamberService,
  deletePartnerDoctorService,
} from "@/services/partnerDoctorService";

const DOCTORS_TAG = "doctors";

export type PartnerDoctorChamberInput = PartnerDoctorChamberFormValues;
export type AddPartnerDoctorInput = AddPartnerDoctorFormValues;
export type UpdatePartnerDoctorInput = UpdatePartnerDoctorFormValues;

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
    revalidatePath("/partner/dashboard");
    revalidatePath("/admin/doctors");
    if (doctorSlug) {
      revalidatePath(`/consultants/${doctorSlug}`);
    }
  } catch (err) {
    logger.warn("[partnerDoctorActions] Revalidation error:", err);
  }
}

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
    const doctors = await fetchPartnerDoctors(partnerId);
    return { success: true, doctors };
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

  try {
    const result = await fetchAvailableDoctorsToLink({ search, page, limit });
    return {
      success: true,
      ...result,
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
  const cleanDoctorId = doctorId?.trim();
  if (!cleanDoctorId) {
    return { success: false, error: "অবৈধ ডাক্তার আইডি।" };
  }

  const partnerId = await getAuthorizedPartnerManagerId();
  if (!partnerId) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র পার্টনার ও ম্যানেজাররা ডাক্তার লিঙ্ক করতে পারেন।" };
  }

  const parsed = partnerDoctorChamberSchema.safeParse(chamberData);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message || "সঠিক চেম্বার তথ্য দিন।" };
  }

  try {
    const result = await linkDoctorToPartnerService(partnerId, cleanDoctorId, parsed.data);

    if (result.success) {
      revalidateDoctorCaches();
    }
    return result;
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
  const cleanDoctorId = doctorId?.trim();
  if (!cleanDoctorId) {
    return { success: false, error: "অবৈধ ডাক্তার আইডি।" };
  }

  const partnerId = await getAuthorizedPartnerManagerId();
  if (!partnerId) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র পার্টনার ও ম্যানেজাররা ডাক্তার আনলিঙ্ক করতে পারেন।" };
  }

  try {
    const result = await unlinkDoctorFromPartnerService(partnerId, cleanDoctorId);

    if (result.success) {
      revalidateDoctorCaches();
    }
    return result;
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
    const result = await createPartnerDoctorService(partnerId, parsed.data);

    if (!result.success || !result.doctor) {
      return { success: false, error: result.error || "নতুন ডাক্তার যুক্ত করতে সমস্যা হয়েছে।" };
    }

    try {
      broadcastAdminAlert({
        category: "partner_request",
        titleBn: `পার্টনার চেম্বারে নতুন ডাক্তার যুক্ত: ${input.name.trim()} (${result.partnerName || "পার্টনার"})`,
        titleEn: `Partner added doctor to chamber: ${input.name.trim()} (${result.partnerName || "Partner"})`,
        id: result.doctor.id,
        timestamp: new Date().toISOString(),
      });
    } catch {}

    revalidateDoctorCaches(result.doctor.slug || undefined);
    return {
      success: true,
      doctor: result.doctor,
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
    const result = await updatePartnerDoctorChamberService(partnerId, doctorId, parsed.data);

    if (!result.success) {
      return { success: false, error: result.error || "চেম্বার তথ্য আপডেট করতে সমস্যা হয়েছে।" };
    }

    revalidateDoctorCaches(result.slug);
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
  const cleanDoctorId = doctorId?.trim();
  if (!cleanDoctorId) {
    return { success: false, error: "অবৈধ ডাক্তার আইডি।" };
  }

  const partnerId = await getAuthorizedPartnerManagerId();
  if (!partnerId) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র পার্টনার ও ম্যানেজাররা ডাক্তার মুছে ফেলতে পারেন।" };
  }

  try {
    const result = await deletePartnerDoctorService(partnerId, cleanDoctorId);

    if (result.success) {
      revalidateDoctorCaches();
    }
    return result;
  } catch (error) {
    logger.error("Error in deletePartnerDoctorAction:", error);
    return { success: false, error: "ডাক্তার মুছে ফেলতে সমস্যা হয়েছে।" };
  }
}
