import { toBanglaNums } from "@/lib/utils";
import { BN_MONTH_NAMES } from "@/lib/dateUtils";

/**
 * Checks if a member was active within the last 15 minutes.
 */
export function isMemberCurrentlyOnline(lastActiveAt?: string | null): boolean {
  if (!lastActiveAt) return false;
  const date = new Date(lastActiveAt);
  if (isNaN(date.getTime())) return false;
  const diffMs = Date.now() - date.getTime();
  return diffMs >= 0 && diffMs <= 15 * 60 * 1000;
}

/**
 * Checks if a member registered and vanished without ever logging in.
 */
export function isMemberVanished(
  lastLoginAt?: string | null,
  loginCount?: number | null
): boolean {
  return !lastLoginAt || (typeof loginCount === "number" && loginCount <= 0);
}

/**
 * Formats a timestamp into a natural, conversational Bengali relative time.
 */
export function formatRelativeActivityBn(dateInput?: Date | string | null): string {
  if (!dateInput) return "কখনো না";
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (isNaN(date.getTime())) return "কখনো না";

  const diffMs = Date.now() - date.getTime();
  if (diffMs < 0) return "এইমাত্র";

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) {
    return "এইমাত্র";
  }
  if (minutes < 15) {
    return `${toBanglaNums(minutes)} মিনিট আগে`;
  }
  if (minutes < 60) {
    return `${toBanglaNums(minutes)} মিনিট আগে`;
  }
  if (hours < 24) {
    return `${toBanglaNums(hours)} ঘণ্টা আগে`;
  }
  if (days === 1) {
    return "গতকাল";
  }
  if (days < 30) {
    return `${toBanglaNums(days)} দিন আগে`;
  }
  const months = Math.floor(days / 30);
  if (months < 12) {
    return `${toBanglaNums(months)} মাস আগে`;
  }
  const years = Math.floor(months / 12);
  return `${toBanglaNums(years)} বছর আগে`;
}

/**
 * Formats full timestamp with Bengali date and 12-hour clock.
 */
export function formatFullDateTimeBn(dateInput?: Date | string | null): string {
  if (!dateInput) return "তথ্য নেই";
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (isNaN(date.getTime())) return "তথ্য নেই";

  const day = toBanglaNums(date.getDate());
  const month = BN_MONTH_NAMES[date.getMonth()] || "";
  const year = toBanglaNums(date.getFullYear());

  let rawHours = date.getHours();
  const period = rawHours >= 12 ? "PM" : "AM";
  rawHours = rawHours % 12 || 12;
  const hours = toBanglaNums(String(rawHours).padStart(2, "0"));
  const minutes = toBanglaNums(String(date.getMinutes()).padStart(2, "0"));

  return `${day} ${month} ${year}, ${hours}:${minutes} ${period}`;
}
