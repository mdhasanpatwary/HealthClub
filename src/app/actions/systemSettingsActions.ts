"use server";

import { prisma, withDbRetry } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { updateTag } from "next/cache";
import { withMemoryCache, invalidateMemoryCacheByTag } from "@/lib/memoryCache";
import { hasAdminPermission } from "@/lib/permissions";
import { systemSettingsSchema } from "@/lib/validations/settings";

const SYSTEM_SETTINGS_TAG = "system-settings";

export interface GlobalNoticeSetting {
  enabled: boolean;
  text: string;
}

export interface CallRoutingSettings {
  enabled: boolean;
  hotline: string;
  whatsapp: string;
  noticeText?: string;
}

export interface PublicLayoutSettings {
  notice: GlobalNoticeSetting;
  contact: PublicContactSettings;
  callRouting: CallRoutingSettings;
}

/**
 * Explicit allowlist of safe, non-sensitive system settings keys that can be queried by public visitors.
 * All other keys (e.g. rate limits, internal tokens, credentials, admin configurations) strictly require
 * an active administrative session with 'manage_settings' permission.
 */
const PUBLIC_SYSTEM_SETTING_KEYS = new Set<string>([
  "notice_enabled",
  "notice_text",
  "contact_hotline",
  "hotline_phone",
  "contact_whatsapp",
  "whatsapp_phone",
  "contact_email",
  "official_email",
  "facebook_url",
  "youtube_url",
  "instagram_url",
  "x_url",
  "twitter_url",
  "linkedin_url",
  "centralized_call_routing_enabled",
  "centralized_hotline_phone",
  "centralized_whatsapp_phone",
  "centralized_routing_notice",
  "bkash_personal_number",
  "bkash_merchant_number",
  "premium_fee",
  "founding_fee",
  "payment_instructions",
  "allow_member_tx",
]);

export async function getSystemSettingAction(key: string, defaultValue: string = "false"): Promise<string> {
  const session = await getSessionUser();
  const isAdmin = Boolean(
    session?.role === "admin" &&
    hasAdminPermission(session.adminRole || "super_admin", "manage_settings")
  );

  // If caller is not an authorized administrator, strictly permit only whitelisted public keys
  if (!isAdmin && !PUBLIC_SYSTEM_SETTING_KEYS.has(key)) {
    logger.warn(`[SECURITY] Blocked unauthenticated attempt to access non-public system setting: "${key}"`);
    return defaultValue;
  }

  return withMemoryCache(
    `system-setting-${key}`,
    async (): Promise<string> => {
      try {
        const setting = await prisma.systemSetting.findUnique({
          where: { key },
          select: { value: true },
        });
        return setting ? setting.value : defaultValue;
      } catch (error) {
        logger.error(`Error fetching system setting '${key}':`, error);
        return defaultValue;
      }
    },
    { ttlMs: 5 * 60 * 1000, tags: [SYSTEM_SETTINGS_TAG, key] }
  );
}

export async function updateSystemSettingAction(key: string, value: string): Promise<boolean> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin" || !hasAdminPermission(session.adminRole || "super_admin", "manage_settings")) {
    return false;
  }

  // Prevent modifying internal rate-limiting keys or sensitive credentials through general settings action
  if (key.startsWith("rl:") || key === "vapid_keys") {
    logger.warn(`[SECURITY] Blocked attempt to update protected system setting key: "${key}"`);
    return false;
  }

  try {
    await prisma.systemSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
    // Invalidate container-level in-memory cache and trigger on-demand tag revalidation so the new value is visible immediately.
    invalidateLayoutSettingsMemoryCache();
    invalidateMemoryCacheByTag(SYSTEM_SETTINGS_TAG);
    updateTag(SYSTEM_SETTINGS_TAG);
    return true;
  } catch (error) {
    logger.error(`Error updating system setting '${key}':`, error);
    return false;
  }
}

/**
 * Cached reader for allow_member_tx.
 * Hits the DB at most once per 5 minutes; instantly invalidated on writes
 * via updateTag(SYSTEM_SETTINGS_TAG) & invalidateMemoryCacheByTag(SYSTEM_SETTINGS_TAG).
 */
const getCachedMemberTxSetting = async (): Promise<string> =>
  withMemoryCache(
    "allow_member_tx",
    async (): Promise<string> => {
      try {
        const setting = await prisma.systemSetting.findUnique({
          where: { key: "allow_member_tx" },
          select: { value: true },
        });
        return setting?.value ?? "false";
      } catch (error) {
        logger.error("Error fetching allow_member_tx setting:", error);
        return "false";
      }
    },
    { ttlMs: 5 * 60 * 1000, tags: [SYSTEM_SETTINGS_TAG] }
  );

let inMemoryLayoutSettings: { data: PublicLayoutSettings; expiresAt: number } | null = null;
const IN_MEMORY_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes container in-memory shield

function invalidateLayoutSettingsMemoryCache(): void {
  inMemoryLayoutSettings = null;
}

/**
 * Consolidated cached reader for both notice and contact settings.
 * Fused into a single DB query wrapped with retry to cut TTFB and connection contention.
 */
const fetchCachedLayoutSettings = async (): Promise<PublicLayoutSettings> => {
    try {
      const settings = await withDbRetry(() =>
        prisma.systemSetting.findMany({
          where: {
            key: {
              in: [
                "notice_enabled",
                "notice_text",
                "contact_hotline",
                "hotline_phone",
                "contact_whatsapp",
                "whatsapp_phone",
                "contact_email",
                "official_email",
                "facebook_url",
                "youtube_url",
                "instagram_url",
                "x_url",
                "twitter_url",
                "linkedin_url",
                "centralized_call_routing_enabled",
                "centralized_hotline_phone",
                "centralized_whatsapp_phone",
                "centralized_routing_notice",
              ],
            },
          },
          select: { key: true, value: true },
        })
      );
      const map: Record<string, string> = {};
      for (const s of settings) {
        map[s.key] = s.value;
      }
      const defaultHotline =
        map["contact_hotline"] ||
        map["hotline_phone"] ||
        process.env.NEXT_PUBLIC_HOTLINE_PHONE ||
        process.env.HOTLINE_PHONE ||
        "01886763849";
      const defaultWhatsapp =
        map["contact_whatsapp"] ||
        map["whatsapp_phone"] ||
        process.env.NEXT_PUBLIC_WHATSAPP_PHONE ||
        process.env.WHATSAPP_PHONE ||
        "01886763849";

      return {
        notice: {
          enabled: map["notice_enabled"] === "true",
          text: map["notice_text"] || "",
        },
        contact: {
          hotline: defaultHotline,
          whatsapp: defaultWhatsapp,
          email:
            map["contact_email"] ||
            map["official_email"] ||
            process.env.NEXT_PUBLIC_OFFICIAL_EMAIL ||
            process.env.OFFICIAL_EMAIL ||
            process.env.NEXT_PUBLIC_ADMIN_EMAIL ||
            "healthclubfeni@gmail.com",
          facebookUrl:
            map["facebook_url"] ||
            process.env.NEXT_PUBLIC_FACEBOOK_URL ||
            "https://www.facebook.com/profile.php?id=61591616953090",
          youtubeUrl:
            map["youtube_url"] ||
            process.env.NEXT_PUBLIC_YOUTUBE_URL ||
            "",
          instagramUrl:
            map["instagram_url"] ||
            process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
            "",
          xUrl:
            map["x_url"] ||
            map["twitter_url"] ||
            process.env.NEXT_PUBLIC_X_URL ||
            process.env.NEXT_PUBLIC_TWITTER_URL ||
            "",
          linkedinUrl:
            map["linkedin_url"] ||
            process.env.NEXT_PUBLIC_LINKEDIN_URL ||
            "",
        },
        callRouting: {
          enabled: map["centralized_call_routing_enabled"] === "true",
          hotline: map["centralized_hotline_phone"] || defaultHotline,
          whatsapp: map["centralized_whatsapp_phone"] || defaultWhatsapp,
          noticeText: map["centralized_routing_notice"] || "হেলথ ক্লাব কনসিয়ার্জের মাধ্যমে সিরিয়াল ও সেবা নিশ্চিত করা হবে",
        },
      };
    } catch (error) {
      logger.error("Error fetching layout settings:", error);
      const fallbackHotline = process.env.NEXT_PUBLIC_HOTLINE_PHONE || process.env.HOTLINE_PHONE || "01886763849";
      const fallbackWhatsapp = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || process.env.WHATSAPP_PHONE || "01886763849";
      return {
        notice: { enabled: false, text: "" },
        contact: {
          hotline: fallbackHotline,
          whatsapp: fallbackWhatsapp,
          email: process.env.NEXT_PUBLIC_OFFICIAL_EMAIL || process.env.OFFICIAL_EMAIL || process.env.NEXT_PUBLIC_ADMIN_EMAIL || "healthclubfeni@gmail.com",
          facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/profile.php?id=61591616953090",
          youtubeUrl: "",
          instagramUrl: "",
          xUrl: "",
          linkedinUrl: "",
        },
        callRouting: {
          enabled: false,
          hotline: fallbackHotline,
          whatsapp: fallbackWhatsapp,
          noticeText: "হেলথ ক্লাব কনসিয়ার্জের মাধ্যমে সিরিয়াল ও সেবা নিশ্চিত করা হবে",
        },
      };
    }
};

/**
 * High-performance layout reader with memory shielding.
 * Serves repeat requests from active container memory with 0 Vercel Data Cache reads (0 ISR Read units).
 */
export const getCachedLayoutSettings = async (): Promise<PublicLayoutSettings> => {
  const now = Date.now();
  if (inMemoryLayoutSettings && inMemoryLayoutSettings.expiresAt > now) {
    return inMemoryLayoutSettings.data;
  }
  const data = await fetchCachedLayoutSettings();
  inMemoryLayoutSettings = { data, expiresAt: now + IN_MEMORY_CACHE_TTL_MS };
  return data;
};

export const getCachedNoticeSetting = async (): Promise<GlobalNoticeSetting> => {
  const { notice } = await getCachedLayoutSettings();
  return notice;
};

export const getCachedCallRoutingSettings = async (): Promise<CallRoutingSettings> => {
  const { callRouting } = await getCachedLayoutSettings();
  return callRouting;
};

export async function getPublicCallRoutingSettingsAction(): Promise<CallRoutingSettings> {
  return getCachedCallRoutingSettings();
};

export async function getAllSystemSettingsAction(): Promise<Record<string, string>> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin" || !hasAdminPermission(session.adminRole || "super_admin", "manage_settings")) {
    logger.warn("[SECURITY] Blocked unauthenticated attempt to fetch all system settings.");
    return {};
  }

  try {
    const settings = await prisma.systemSetting.findMany({
      select: { key: true, value: true },
    });
    const result: Record<string, string> = {};
    for (const item of settings) {
      // Exclude internal rate limiting, tokens or sensitive keys from admin form payload
      if (item.key.startsWith("rl:") || item.key.startsWith("admin_notif_ids:") || item.key === "vapid_keys") {
        continue;
      }
      result[item.key] = item.value;
    }
    return result;
  } catch (error) {
    logger.error("Error fetching all system settings:", error);
    return {};
  }
}

export async function updateMultipleSystemSettingsAction(
  settings: Record<string, string>
): Promise<{ success: boolean; message: string }> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin" || !hasAdminPermission(session.adminRole || "super_admin", "manage_settings")) {
    return { success: false, message: "অননুমোদিত অ্যাক্সেস। সেটিংস পরিবর্তনের অনুমতি নেই।" };
  }

  const parsed = systemSettingsSchema.safeParse(settings);
  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message || "সঠিক সেটিংস তথ্য প্রদান করুন।" };
  }

  try {
    const operations = Object.entries(settings).map(([key, value]) =>
      prisma.systemSetting.upsert({
        where: { key },
        update: { value },
        create: { key, value },
      })
    );

    await prisma.$transaction(operations);
    // Invalidate container-level in-memory cache and trigger on-demand tag revalidation immediately
    invalidateLayoutSettingsMemoryCache();
    invalidateMemoryCacheByTag(SYSTEM_SETTINGS_TAG);
    updateTag(SYSTEM_SETTINGS_TAG);

    return { success: true, message: "সকল সেটিংস সফলভাবে সংরক্ষণ করা হয়েছে।" };
  } catch (error) {
    logger.error("Error updating multiple system settings:", error);
    return { success: false, message: "সেটিংস সংরক্ষণ করতে সমস্যা হয়েছে।" };
  }
}

export interface PublicPaymentSettings {
  bkashPersonal: string;
  bkashMerchant: string;
  premiumFee: string;
  foundingFee: string;
  paymentInstructions: string;
}

export const getCachedPaymentSettings = async (): Promise<PublicPaymentSettings> =>
  withMemoryCache(
    "public_payment_settings",
    async (): Promise<PublicPaymentSettings> => {
      try {
        const settings = await prisma.systemSetting.findMany({
          where: {
            key: {
              in: [
                "bkash_personal_number",
                "bkash_merchant_number",
                "premium_fee",
                "founding_fee",
                "payment_instructions",
              ],
            },
          },
          select: { key: true, value: true },
        });
        const map: Record<string, string> = {};
        for (const s of settings) {
          map[s.key] = s.value;
        }
        return {
          bkashPersonal: map["bkash_personal_number"] || "01886763849",
          bkashMerchant: map["bkash_merchant_number"] || "01886763849",
          premiumFee: map["premium_fee"] || "500",
          foundingFee: map["founding_fee"] || "0",
          paymentInstructions:
            map["payment_instructions"] ||
            "বিকাশ পার্সোনাল বা মার্চেন্ট নম্বরে সেন্ড মানি/পেমেন্ট সম্পন্ন করে TrxID ও প্রেরক নম্বর লিখুন।",
        };
      } catch (error) {
        logger.error("Error fetching payment settings:", error);
        return {
          bkashPersonal: "01886763849",
          bkashMerchant: "01886763849",
          premiumFee: "500",
          foundingFee: "0",
          paymentInstructions:
            "বিকাশ পার্সোনাল বা মার্চেন্ট নম্বরে সেন্ড মানি/পেমেন্ট সম্পন্ন করে TrxID ও প্রেরক নম্বর লিখুন।",
        };
      }
    },
    { ttlMs: 5 * 60 * 1000, tags: [SYSTEM_SETTINGS_TAG] }
  );

export async function getPublicPaymentSettingsAction(): Promise<PublicPaymentSettings> {
  return getCachedPaymentSettings();
}

export async function isMemberTxAllowedAction(): Promise<boolean> {
  try {
    const value = await getCachedMemberTxSetting();
    return value === "true";
  } catch (error) {
    logger.error("Error evaluating isMemberTxAllowedAction:", error);
    return false;
  }
}

export async function setMemberTxAllowedAction(enabled: boolean): Promise<boolean> {
  return updateSystemSettingAction("allow_member_tx", enabled ? "true" : "false");
}

export interface PublicContactSettings {
  hotline: string;
  whatsapp: string;
  email: string;
  facebookUrl: string;
  youtubeUrl: string;
  instagramUrl: string;
  xUrl: string;
  linkedinUrl: string;
}

export const getCachedContactSettings = async (): Promise<PublicContactSettings> => {
  const { contact } = await getCachedLayoutSettings();
  return contact;
};

export async function getPublicContactSettingsAction(): Promise<PublicContactSettings> {
  return getCachedContactSettings();
}


