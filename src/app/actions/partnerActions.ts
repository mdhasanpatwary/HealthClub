"use server";

import { prisma, withDbRetry } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { Partner } from "@/services/db";
import { getSessionUser, assertAdminPermission, invalidatePartnerSessionCache } from "@/lib/session";
import { hashPassword, generateSecurePassword } from "@/lib/crypto";
import { logger } from "@/lib/logger";
import { withMemoryCache, surgicallyRevalidateCache } from "@/lib/memoryCache";
import { ActionResult, successResult, failureResult } from "@/lib/actionClient";
import { partnerMutationSchema } from "@/lib/validations/partnerRequest";
import { PaginatedResult } from "@/types/pagination";
import {
  addPartnerRequestAction as _addPartnerRequestAction,
  getPartnerRequestsAction as _getPartnerRequestsAction,
  getPaginatedPartnerRequestsAction as _getPaginatedPartnerRequestsAction,
  updatePartnerRequestStatusAction as _updatePartnerRequestStatusAction,
  approvePartnerRequestAction as _approvePartnerRequestAction,
  rejectPartnerRequestAction as _rejectPartnerRequestAction,
} from "./partnerRequestActions";
import {
  deletePartnerRequestAction as _deletePartnerRequestAction,
  deleteAllRejectedPartnerRequestsAction as _deleteAllRejectedPartnerRequestsAction,
} from "./partnerRequestDeleteActions";
import {
  loginPartnerAction as _loginPartnerAction,
  changePartnerPasswordAction as _changePartnerPasswordAction,
} from "./partnerAuthActions";
import {
  requestPartnerPasswordResetAction as _requestPartnerPasswordResetAction,
  resetPartnerPasswordAction as _resetPartnerPasswordAction,
} from "./partnerPasswordResetActions";
import { getPartnerTransactionsAction as _getPartnerTransactionsAction, addPartnerTransactionAction as _addPartnerTransactionAction } from "./partnerTransactionActions";
import { getPartnerAnalyticsAction as _getPartnerAnalyticsAction, getPartnerMonthlyTransactionsAction as _getPartnerMonthlyTransactionsAction } from "./partnerAnalyticsActions";
import {
  impersonatePartnerAction as _impersonatePartnerAction,
  stopImpersonatingPartnerAction as _stopImpersonatingPartnerAction,
  getImpersonationStatusAction as _getImpersonationStatusAction,
} from "./partnerImpersonationActions";
import {
  getPartnerById,
  getDoctorsByPartnerId,
  getRelatedPartners,
  getPartnerLookupList,
} from "@/dal/partnerQueries";
export type { PartnerLookupItem } from "@/lib/partnerFormat";
import { generatePartnerSlug, sanitizePartnerSlug, resolveUniquePartnerSlug } from "@/lib/slugify";
import { ensureStorageUrl } from "@/services/storageService";
import { notifyPartnerUpdatedToIndexNow } from "@/lib/seo/indexNowHelper";

const PARTNERS_TAG = "partners";

async function verifyPartnerAdmin(): Promise<boolean> {
  return Boolean(await assertAdminPermission("manage_partners"));
}

export async function getPartnerByIdAction(id: string) { return getPartnerById(id); }
export async function getDoctorsByPartnerIdAction(partnerId: string) { return getDoctorsByPartnerId(partnerId); }
export async function getRelatedPartnersAction(category: string, currentId: string, limit?: number) { return getRelatedPartners(category, currentId, limit); }
export async function getPartnerLookupListAction() { return getPartnerLookupList(); }
export async function addPartnerRequestAction(...args: Parameters<typeof _addPartnerRequestAction>) { return _addPartnerRequestAction(...args); }
export async function getPartnerRequestsAction() { return _getPartnerRequestsAction(); }
export async function getPaginatedPartnerRequestsAction(...args: Parameters<typeof _getPaginatedPartnerRequestsAction>) { return _getPaginatedPartnerRequestsAction(...args); }
export async function updatePartnerRequestStatusAction(id: string, status: "approved" | "rejected") { return _updatePartnerRequestStatusAction(id, status); }
export async function approvePartnerRequestAction(id: string) { return _approvePartnerRequestAction(id); }
export async function rejectPartnerRequestAction(id: string) { return _rejectPartnerRequestAction(id); }
export async function deletePartnerRequestAction(id: string) { return _deletePartnerRequestAction(id); }
export async function deleteAllRejectedPartnerRequestsAction() { return _deleteAllRejectedPartnerRequestsAction(); }
export async function loginPartnerAction(identifier: string, password: string) { return _loginPartnerAction(identifier, password); }
export async function changePartnerPasswordAction(currentPassword: string, newPassword: string) { return _changePartnerPasswordAction(currentPassword, newPassword); }
export async function requestPartnerPasswordResetAction(email: string) { return _requestPartnerPasswordResetAction(email); }
export async function resetPartnerPasswordAction(email: string, code: string, rawNewPassword: string) { return _resetPartnerPasswordAction(email, code, rawNewPassword); }
export async function impersonatePartnerAction(partnerId: string) { return _impersonatePartnerAction(partnerId); }
export async function stopImpersonatingPartnerAction() { return _stopImpersonatingPartnerAction(); }
export async function getImpersonationStatusAction() { return _getImpersonationStatusAction(); }

import {
  PARTNER_SELECT_FIELDS,
  PARTNER_CARD_SELECT_FIELDS,
  PARTNER_ADMIN_SELECT_FIELDS,
  formatPartner,
} from "@/lib/partnerFormat";

export interface GetPaginatedPartnersAdminParams {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: string;
  upazila?: string;
}

export async function getPaginatedPartnersAdminAction(
  params?: GetPaginatedPartnersAdminParams
): Promise<PaginatedResult<Partner>> {
  if (!await verifyPartnerAdmin()) {
    return {
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: Math.min(100, Math.max(1, params?.pageSize || 10)),
    };
  }

  const page = Math.max(1, params?.page || 1);
  const pageSize = Math.min(100, Math.max(1, params?.pageSize || 10));
  const search = params?.search?.trim();
  const category = params?.category;
  const upazila = params?.upazila;

  const where: Prisma.PartnerWhereInput = {};
  if (category && category !== "all") {
    where.category = category;
  }
  if (upazila && upazila !== "all") {
    where.upazila = upazila;
  }
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { address: { contains: search, mode: "insensitive" } },
      { phone: { contains: search, mode: "insensitive" } },
      { discount: { contains: search, mode: "insensitive" } },
      { logoText: { contains: search, mode: "insensitive" } },
    ];
  }

  try {
    const [totalItems, data] = await Promise.all([
      prisma.partner.count({ where }),
      prisma.partner.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: PARTNER_ADMIN_SELECT_FIELDS,
      }),
    ]);

    return {
      data: data.map(formatPartner),
      totalItems,
      totalPages: Math.max(1, Math.ceil(totalItems / pageSize)),
      currentPage: page,
      pageSize,
    };
  } catch (error) {
    logger.error("Error in getPaginatedPartnersAdminAction:", error);
    return { data: [], totalItems: 0, totalPages: 1, currentPage: 1, pageSize };
  }
}

function revalidatePartnerCaches(slugOrId?: string, category?: string) {
  try {
    const paths = [
      "/partner-hospitals",
      "/admin/partners",
      "/dashboard",
      "/partner/dashboard",
    ];
    if (slugOrId) {
      paths.push(`/partner-hospitals/${slugOrId}`);
      notifyPartnerUpdatedToIndexNow(slugOrId, category).catch((err) => {
        logger.warn(`[IndexNow] Partner ping failed for ${slugOrId}:`, err);
      });
    }

    surgicallyRevalidateCache({
      tags: [PARTNERS_TAG, "homepage-partners", "admin-stats"],
      paths,
    });
  } catch (err) {
    logger.warn("[partnerActions] Revalidation error:", err);
  }
}

// --- PARTNERS ACTIONS ---

export const getPartnersAction = async (): Promise<Partner[]> => {
  try {
    return await withMemoryCache(
      "partners-list",
      async (): Promise<Partner[]> => {
        const data = await withDbRetry(() =>
          prisma.partner.findMany({
            where: { isPartner: true },
            orderBy: { createdAt: "desc" },
            select: PARTNER_CARD_SELECT_FIELDS,
          })
        );

        return data.map(formatPartner);
      },
      { ttlMs: 10 * 60 * 1000, tags: [PARTNERS_TAG] }
    );
  } catch (error) {
    logger.error("Error in getPartnersAction:", error);
    return [];
  }
};

export async function addPartnerAction(
  rawPartner: unknown
): Promise<ActionResult<{ partner: Partner }>> {
  if (!await verifyPartnerAdmin()) return failureResult("অননুমোদিত অ্যাক্সেস।");

  const parsed = partnerMutationSchema.safeParse(rawPartner);
  if (!parsed.success) {
    const errorMsg = parsed.error.issues[0]?.message || "ইনপুট ডাটা সঠিক নয়।";
    return failureResult(errorMsg);
  }

  const partner = parsed.data;
  const newPartnerId = `p_${crypto.randomUUID()}`;
  try {
    const rawSlug = partner.slug ? sanitizePartnerSlug(partner.slug) : generatePartnerSlug(partner.name);
    const finalSlug = await resolveUniquePartnerSlug(prisma, rawSlug);

    const p = await prisma.partner.create({
      data: {
        id: newPartnerId,
        slug: finalSlug,
        name: partner.name,
        category: partner.category,
        address: partner.address,
        discount: partner.discount,
        phone: partner.phone,
        email: partner.email || null,
        password: hashPassword(generateSecurePassword(10)),
        logoText: partner.logoText || partner.name.substring(0, 15),
        mapLink: partner.mapLink || null,
        imageUrl: (await ensureStorageUrl(partner.imageUrl || undefined, "partners")) || null,
        emergencyPhone: partner.emergencyPhone || null,
        workingHours: partner.workingHours || null,
        departmentDiscounts: partner.departmentDiscounts || null,
        upazila: partner.upazila || "feni-sadar",
      },
      select: PARTNER_SELECT_FIELDS,
    });

    revalidatePartnerCaches(p.slug || p.id, p.category);
    return successResult({ partner: formatPartner(p) });
  } catch (error) {
    logger.error("Error in addPartnerAction:", error);
    return failureResult("পার্টনার যোগ করতে সমস্যা হয়েছে।");
  }
}

export async function updatePartnerAction(
  id: string,
  rawPartner: unknown
): Promise<ActionResult> {
  if (!await verifyPartnerAdmin()) return failureResult("অননুমোদিত অ্যাক্সেস।");

  const parsed = partnerMutationSchema.safeParse(rawPartner);
  if (!parsed.success) {
    const errorMsg = parsed.error.issues[0]?.message || "ইনপুট ডাটা সঠিক নয়।";
    return failureResult(errorMsg);
  }

  const partner = parsed.data;
  try {
    let finalSlug: string | undefined = undefined;
    if (partner.slug && partner.slug.trim()) {
      const sanitized = sanitizePartnerSlug(partner.slug);
      finalSlug = await resolveUniquePartnerSlug(prisma, sanitized, id);
    } else if (partner.name) {
      const current = await prisma.partner.findUnique({
        where: { id },
        select: { slug: true },
      });
      if (!current?.slug) {
        finalSlug = await resolveUniquePartnerSlug(
          prisma,
          generatePartnerSlug(partner.name),
          id
        );
      }
    }

    await prisma.partner.update({
      where: { id },
      data: {
        ...(finalSlug ? { slug: finalSlug } : {}),
        name: partner.name,
        category: partner.category,
        address: partner.address,
        discount: partner.discount,
        phone: partner.phone,
        email: partner.email || null,
        logoText: partner.logoText || partner.name.substring(0, 15),
        mapLink: partner.mapLink || null,
        imageUrl: (await ensureStorageUrl(partner.imageUrl || undefined, "partners", id)) || null,
        emergencyPhone: partner.emergencyPhone || null,
        workingHours: partner.workingHours || null,
        departmentDiscounts: partner.departmentDiscounts || null,
        socialLinks: partner.socialLinks || null,
        upazila: partner.upazila || "feni-sadar",
      },
    });

    invalidatePartnerSessionCache(id);
    revalidatePartnerCaches(finalSlug || id, partner.category);
    return successResult();
  } catch (error) {
    logger.error("Error in updatePartnerAction:", error);
    return failureResult("পার্টনার তথ্য আপডেট করতে সমস্যা হয়েছে।");
  }
}

export async function deletePartnerAction(id: string): Promise<{ success: boolean; error?: string }> {
  if (!await verifyPartnerAdmin()) return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };

  try {
    const [txCount, billCount] = await Promise.all([
      prisma.transaction.count({ where: { partnerId: id } }),
      prisma.hospitalBill.count({ where: { partnerId: id } }),
    ]);

    if (txCount > 0 || billCount > 0) {
      logger.warn(`Cannot delete partner ${id}: has ${txCount} transactions and ${billCount} hospital bills`);
      return {
        success: false,
        error: "এই প্রতিষ্ঠানের আর্থিক লেনদেন বা বিল রেকর্ড থাকায় মুছে ফেলা সম্ভব নয়। প্রয়োজনবোধে নিষ্ক্রিয় করতে পার্টনার স্ট্যাটাস বন্ধ করুন।",
      };
    }

    invalidatePartnerSessionCache(id);
    await prisma.partner.delete({ where: { id } });
    revalidatePartnerCaches(id);
    return { success: true };
  } catch (error) {
    logger.error("Error in deletePartnerAction:", error);
    return { success: false, error: "পার্টনার মুছে ফেলতে সমস্যা হয়েছে।" };
  }
}

// --- PARTNER PROFILE ACTIONS (Self Management) ---

export async function getPartnerProfileAction(): Promise<{
  success: boolean;
  partner?: Partner;
  isImpersonating?: boolean;
  adminName?: string;
  error?: string;
}> {
  const session = await getSessionUser();
  if (!session || (session.role !== "partner" && session.role !== "partner_staff")) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  const partnerId = session.role === "partner_staff" ? session.partnerId || session.userId : session.userId;

  try {
    const data = await prisma.partner.findUnique({
      where: { id: partnerId },
      select: PARTNER_SELECT_FIELDS,
    });

    if (!data) {
      return { success: false, error: "পার্টনার খুঁজে পাওয়া যায়নি।" };
    }

    return {
      success: true,
      partner: formatPartner(data),
      isImpersonating: Boolean(session.impersonatorAdminId),
      adminName: session.impersonatorAdminName,
    };
  } catch (error) {
    logger.error("Error in getPartnerProfileAction:", error);
    return { success: false, error: "পার্টনার প্রোফাইল লোড করতে সমস্যা হয়েছে।" };
  }
}

export interface UpdatePartnerProfileInput {
  name: string;
  address: string;
  phone: string;
  discount: string;
  emergencyPhone?: string;
  ambulancePhone?: string;
  workingHours?: string;
  logoText?: string;
  mapLink?: string;
  imageUrl?: string;
  departmentDiscounts?: string;
  socialLinks?: string;
  facilities?: string;
  galleryImages?: string;
  upazila?: string;
}

export async function updatePartnerProfileAction(
  input: UpdatePartnerProfileInput
): Promise<{ success: boolean; partner?: Partner; error?: string }> {
  const session = await getSessionUser();
  if (!session || session.role !== "partner") {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  if (!input.name?.trim() || !input.address?.trim() || !input.phone?.trim() || !input.discount?.trim()) {
    return { success: false, error: "প্রয়োজনীয় ফিল্ডগুলো পূরণ করুন।" };
  }

  try {
    let sanitizedGalleryImages: string | null = null;
    if (input.galleryImages) {
      try {
        const parsed = JSON.parse(input.galleryImages);
        if (Array.isArray(parsed)) {
          const processed = await Promise.all(
            parsed.map(async (item: Record<string, unknown>) => {
              if (!item?.url || typeof item.url !== "string") return null;
              const cleanUrl = await ensureStorageUrl(item.url, "partners", `${session.userId}_gal_${String(item.id || Date.now())}`);
              return cleanUrl ? { ...item, url: cleanUrl } : null;
            })
          );
          sanitizedGalleryImages = JSON.stringify(processed.filter(Boolean));
        }
      } catch (err) {
        logger.error("[PartnerAction] Error parsing galleryImages JSON:", err);
      }
    }

    const updated = await prisma.partner.update({
      where: { id: session.userId },
      data: {
        name: input.name.trim(),
        address: input.address.trim(),
        phone: input.phone.trim(),
        discount: input.discount.trim(),
        logoText: input.logoText?.trim() || input.name.trim().slice(0, 15),
        mapLink: input.mapLink?.trim() || null,
        imageUrl: (await ensureStorageUrl(input.imageUrl?.trim(), "partners", session.userId)) || null,
        emergencyPhone: input.emergencyPhone?.trim() || null,
        ambulancePhone: input.ambulancePhone?.trim() || null,
        workingHours: input.workingHours?.trim() || null,
        departmentDiscounts: input.departmentDiscounts || null,
        socialLinks: input.socialLinks || null,
        facilities: input.facilities || null,
        galleryImages: sanitizedGalleryImages,
        ...(input.upazila !== undefined && { upazila: input.upazila || "feni-sadar" }),
      },
      select: PARTNER_SELECT_FIELDS,
    });

    revalidatePartnerCaches(updated.slug || session.userId, updated.category);
    return {
      success: true,
      partner: formatPartner(updated),
    };
  } catch (error) {
    logger.error("Error in updatePartnerProfileAction:", error);
    return { success: false, error: "প্রোফাইল আপডেট করতে সমস্যা হয়েছে।" };
  }
}

export async function getPartnerTransactionsAction(...args: Parameters<typeof _getPartnerTransactionsAction>) { return _getPartnerTransactionsAction(...args); }
export async function addPartnerTransactionAction(...args: Parameters<typeof _addPartnerTransactionAction>) { return _addPartnerTransactionAction(...args); }
export async function getPartnerAnalyticsAction() { return _getPartnerAnalyticsAction(); }
export async function getPartnerMonthlyTransactionsAction(...args: Parameters<typeof _getPartnerMonthlyTransactionsAction>) { return _getPartnerMonthlyTransactionsAction(...args); }

export async function resetPartnerPasswordByAdminAction(
  partnerId: string,
  newPassword?: string
): Promise<{ success: boolean; message: string }> {
  if (!await verifyPartnerAdmin()) {
    return { success: false, message: "অননুমোদিত অ্যাক্সেস।" };
  }

  const pass = newPassword && newPassword.trim().length >= 6 ? newPassword.trim() : generateSecurePassword(10);

  try {
    const existing = await prisma.partner.findUnique({
      where: { id: partnerId },
      select: { id: true },
    });
    if (!existing) {
      return { success: false, message: "পার্টনার খুঁজে পাওয়া যায়নি।" };
    }

    const hashed = hashPassword(pass);
    await prisma.partner.update({
      where: { id: partnerId },
      data: { password: hashed },
    });

    return {
      success: true,
      message: `পাসওয়ার্ড সফলভাবে '${pass}'-এ রিসেট করা হয়েছে।`,
    };
  } catch (error) {
    logger.error("Error in resetPartnerPasswordByAdminAction:", error);
    return { success: false, message: "পাসওয়ার্ড রিসেট করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Fetch partner image on-demand when opening edit dialog.
 */
export async function getPartnerImageAction(id: string): Promise<string | null> {
  try {
    const p = await prisma.partner.findUnique({ where: { id }, select: { imageUrl: true } });
    return p?.imageUrl || null;
  } catch (error) {
    logger.error("Error in getPartnerImageAction:", error);
    return null;
  }
}

