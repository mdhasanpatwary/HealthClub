/**
 * Centralized Call & WhatsApp Concierge Routing Utility
 * Handles dynamic routing of doctor, hospital, and diagnostic phone numbers
 * to Health Club's official concierge service when enabled by Admin.
 */

import { CallRoutingSettings } from "@/app/actions/systemSettingsActions";

export const DEFAULT_OFFICIAL_HOTLINE = "01886763849";
export const DEFAULT_OFFICIAL_WHATSAPP = "01886763849";

/**
 * Standardizes raw phone string into a clean digit dialable format for `tel:` URLs.
 */
export function formatDialableDigits(phone: string): string {
  if (!phone) return "";
  const cleaned = phone.replace(/[^0-9]/g, "");
  if (!cleaned) return "";
  // Ensure valid Bangladeshi mobile format
  if (cleaned.startsWith("880") && cleaned.length >= 13) {
    return `+${cleaned}`;
  }
  if (cleaned.startsWith("0") && cleaned.length === 11) {
    return `+88${cleaned}`;
  }
  return cleaned;
}

interface ResolvePhoneOptions {
  originalPhone?: string | null;
  routing?: CallRoutingSettings | null;
  isEmergency?: boolean;
}

/**
 * Resolves the phone number to be dialed via `tel:` link.
 * If centralized call routing is enabled (and not an emergency number),
 * it returns the official Health Club hotline.
 */
export function resolveDialablePhone({
  originalPhone,
  routing,
  isEmergency = false,
}: ResolvePhoneOptions): string {
  if (isEmergency) {
    return formatDialableDigits(originalPhone || "");
  }

  if (routing?.enabled) {
    const targetHotline = routing.hotline || DEFAULT_OFFICIAL_HOTLINE;
    return formatDialableDigits(targetHotline);
  }

  return formatDialableDigits(originalPhone || "");
}

/**
 * Resolves the phone number or label to be displayed publicly.
 * When centralized routing is active, actual provider numbers are masked
 * and replaced by the official concierge hotline.
 */
export function resolveDisplayPhone({
  originalPhone,
  routing,
  isEmergency = false,
}: ResolvePhoneOptions): string {
  if (isEmergency) {
    return originalPhone || "";
  }

  if (routing?.enabled) {
    return routing.hotline || DEFAULT_OFFICIAL_HOTLINE;
  }

  return originalPhone || "";
}

/**
 * Resolves the number to be copied to clipboard.
 */
export function resolveCopyPhone({
  originalPhone,
  routing,
  isEmergency = false,
}: ResolvePhoneOptions): string {
  if (isEmergency) {
    return originalPhone || "";
  }

  if (routing?.enabled) {
    return routing.hotline || DEFAULT_OFFICIAL_HOTLINE;
  }

  return originalPhone || "";
}

/**
 * Returns whether centralized routing is currently masking provider numbers.
 */
export function isRoutingActive(routing?: CallRoutingSettings | null): boolean {
  return Boolean(routing?.enabled);
}

/**
 * Generates appropriate copy notification message based on routing mode.
 */
export function getCopySuccessMessage(
  entityName: string,
  routing?: CallRoutingSettings | null,
  isEmergency = false
): string {
  if (!isEmergency && routing?.enabled) {
    return `হেলথ ক্লাব সিরিয়াল হটলাইন কপি করা হয়েছে (${routing.hotline || DEFAULT_OFFICIAL_HOTLINE})`;
  }
  return `${entityName}-এর নম্বর কপি করা হয়েছে।`;
}
