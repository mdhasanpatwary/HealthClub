import { toBanglaNums } from "@/lib/utils";

/**
 * Utility functions for parsing and formatting dates across English and Bengali locales.
 */

export const STATIC_FALLBACK_DATE = new Date("2026-08-20T00:00:00.000Z");

export const BN_TO_EN_DIGITS: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

export const BN_MONTHS_MAP: Record<string, string> = {
  "জানুয়ারি": "01",
  "জানুয়ারি": "01",
  "ফেব্রুয়ারি": "02",
  "ফেব্রুয়ারি": "02",
  "মার্চ": "03",
  "এপ্রিল": "04",
  "মে": "05",
  "জুন": "06",
  "জুলাই": "07",
  "আগস্ট": "08",
  "আগষ্ট": "08",
  "সেপ্টেম্বর": "09",
  "অক্টোবর": "10",
  "নভেম্বর": "11",
  "ডিসেম্বর": "12",
};

export const BN_MONTH_NAMES = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
];

export const BN_SHORT_MONTH_NAMES = [
  "জানু",
  "ফেব্রু",
  "মার্চ",
  "এপ্রি",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টে",
  "অক্টো",
  "নভে",
  "ডিসে",
];

export const EN_MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * Standard aliases for analytics & reporting.
 */
export const BN_MONTHS = BN_MONTH_NAMES;
export const EN_MONTHS = EN_MONTH_NAMES;
export const BN_SHORT_MONTHS = BN_SHORT_MONTH_NAMES;

/**
 * Parses an article publishedDate string (Bengali, ISO, or English) into a valid Date object.
 */
export function parseArticleDate(
  dateStr?: string,
  fallbackDate: Date = STATIC_FALLBACK_DATE
): Date {
  if (!dateStr || typeof dateStr !== "string") {
    return fallbackDate;
  }

  const trimmed = dateStr.trim();
  if (!trimmed) {
    return fallbackDate;
  }

  // Normalize Bengali digits to English digits first
  let normalized = trimmed;
  for (const [bnDigit, enDigit] of Object.entries(BN_TO_EN_DIGITS)) {
    normalized = normalized.replaceAll(bnDigit, enDigit);
  }

  // 1. Direct parsing if standard format (e.g. YYYY-MM-DD or ISO 8601 or RFC2822)
  const ymdMatch = normalized.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (ymdMatch) {
    const year = parseInt(ymdMatch[1], 10);
    const month = parseInt(ymdMatch[2], 10) - 1;
    const day = parseInt(ymdMatch[3], 10);
    return new Date(Date.UTC(year, month, day, 12, 0, 0));
  }

  const parsedDirect = new Date(normalized);
  if (!isNaN(parsedDirect.getTime())) {
    return parsedDirect;
  }

  // 2. Parse Bengali localized dates like "১৪ আগস্ট, ২০২৬" or "14 August 2026"
  try {
    for (const [bnMonth, monthNum] of Object.entries(BN_MONTHS_MAP)) {
      if (normalized.includes(bnMonth)) {
        const cleanParts = normalized.replace(/,/g, "").split(/\s+/);
        const day = cleanParts[0]?.padStart(2, "0");
        const year = cleanParts[2] || cleanParts[1];
        if (day && year && !isNaN(Number(day)) && !isNaN(Number(year))) {
          const parsed = new Date(`${year}-${monthNum}-${day}T12:00:00.000Z`);
          if (!isNaN(parsed.getTime())) {
            return parsed;
          }
        }
      }
    }
  } catch {
    // Fallback on unexpected parsing error
  }

  return fallbackDate;
}

/**
 * Derives an ISO 8601 YYYY-MM-DD formatted date string from an article's publishedDate string.
 */
export function getArticleIsoDate(
  dateStr?: string,
  fallbackDate: Date = STATIC_FALLBACK_DATE
): string {
  const parsed = parseArticleDate(dateStr, fallbackDate);
  return parsed.toISOString().split("T")[0];
}

const BN_ARTICLE_DATE_FORMATTER = new Intl.DateTimeFormat("bn-BD", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

/**
 * Formats a date string (ISO, timestamp, or localized string) into a clean, human-readable date.
 * E.g. "2026-03-16T13:00:00+06:00" -> "১৬ মার্চ, ২০২৬" (bn) or "March 16, 2026" (en).
 */
export function formatArticleDate(
  dateStr?: string,
  fallbackDate: Date = STATIC_FALLBACK_DATE
): string {
  if (!dateStr || typeof dateStr !== "string" || !dateStr.trim()) {
    dateStr = fallbackDate.toISOString();
  }

  const trimmed = dateStr.trim();

  // Check if string already contains a Bengali month name
  const hasBnMonth = Object.keys(BN_MONTHS_MAP).some((m) => trimmed.includes(m));
  if (hasBnMonth) {
    return toBanglaNums(trimmed);
  }

  const parsed = parseArticleDate(trimmed, fallbackDate);
  if (isNaN(parsed.getTime())) {
    return trimmed;
  }

  try {
    return BN_ARTICLE_DATE_FORMATTER.format(parsed);
  } catch {
    const day = parsed.getUTCDate();
    const monthIdx = parsed.getUTCMonth();
    const year = parsed.getUTCFullYear();
    return `${toBanglaNums(day)} ${BN_MONTH_NAMES[monthIdx]}, ${toBanglaNums(year)}`;
  }
}

export type DoctorDayFilter = "all" | "today" | 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface DayOption {
  index: number; // 0=Sunday ... 6=Saturday
  nameBn: string;
  shortBn: string;
  slug: string;
  aliases: string[];
}

/**
 * Bangladesh weekly calendar sequence starting from Saturday (Work week start) to Friday (Weekend).
 */
export const BD_WEEK_DAYS: DayOption[] = [
  { index: 6, nameBn: "শনিবার", shortBn: "শনি", slug: "saturday", aliases: ["শনিবার", "শনি", "saturday", "sat"] },
  { index: 0, nameBn: "রবিবার", shortBn: "রবি", slug: "sunday", aliases: ["রবিবার", "রবি", "sunday", "sun"] },
  { index: 1, nameBn: "সোমবার", shortBn: "সোম", slug: "monday", aliases: ["সোমবার", "সোম", "monday", "mon"] },
  { index: 2, nameBn: "মঙ্গলবার", shortBn: "মঙ্গল", slug: "tuesday", aliases: ["মঙ্গলবার", "মঙ্গল", "tuesday", "tue"] },
  { index: 3, nameBn: "বুধবার", shortBn: "বুধ", slug: "wednesday", aliases: ["বুধবার", "বুধ", "wednesday", "wed"] },
  { index: 4, nameBn: "বৃহস্পতিবার", shortBn: "বৃহস্পতি", slug: "thursday", aliases: ["বৃহস্পতিবার", "বৃহস্পতি", "thursday", "thu"] },
  { index: 5, nameBn: "শুক্রবার", shortBn: "শুক্র", slug: "friday", aliases: ["শুক্রবার", "শুক্র", "friday", "fri"] },
];

/**
 * Parses query param string (e.g. "today", "friday", "fri", "5", "saturday") into a DoctorDayFilter
 */
export function parseDoctorDayFilterParam(param?: string | null): DoctorDayFilter {
  if (!param) return "all";
  const trimmed = param.trim().toLowerCase();
  if (trimmed === "today") return "today";
  if (trimmed === "all") return "all";

  // Check if numeric index 0-6
  const num = parseInt(trimmed, 10);
  if (!isNaN(num) && num >= 0 && num <= 6) {
    return num as 0 | 1 | 2 | 3 | 4 | 5 | 6;
  }

  // Check slug / aliases
  for (const day of BD_WEEK_DAYS) {
    if (day.slug === trimmed || day.aliases.includes(trimmed)) {
      return day.index as 0 | 1 | 2 | 3 | 4 | 5 | 6;
    }
  }

  return "all";
}

/**
 * Returns human-readable Bengali label for an active DoctorDayFilter
 */
export function getDoctorDayFilterLabel(filter: DoctorDayFilter, todayNameBn?: string): string {
  if (filter === "all") return "সকল দিন";
  if (filter === "today") return todayNameBn ? `আজ (${todayNameBn})` : "আজকের চেম্বার";
  const found = BD_WEEK_DAYS.find((d) => d.index === filter);
  return found ? found.nameBn : "সকল দিন";
}

const CONVERSATIONAL_DAY_STOPWORDS_REGEX =
  /(?:^|\s)(?:কোন|কে|কারা|কোনো|ডাক্তার(?:গণ|দের|রা)?|doctor[s]?|বিশেষজ্ঞ(?:গণ)?|স্পেশালিস্ট|specialist[s]?|তালিকা|list|বসেন|বসবেন|বসে|বসা|আছেন|থাকেন|পাব|পাওয়া\s*যাবে|খোলা|খোলা\s*আছে|চেম্বার|chamber[s]?|ফেনী(?:তে)?|feni)(?:\s|$)/gi;

function cleanConversationalDayQuery(raw: string): string {
  let cleaned = raw;
  let prev = "";
  while (cleaned !== prev) {
    prev = cleaned;
    cleaned = cleaned.replace(CONVERSATIONAL_DAY_STOPWORDS_REGEX, " ").replace(/\s+/g, " ").trim();
  }
  return cleaned;
}

/**
 * Detects if a search query contains day-of-week or today intent (e.g. "শুক্রবার ডাক্তার", "আজকের মেডিসিন")
 * and extracts the detected DoctorDayFilter along with the stripped query string.
 */
export function extractDoctorDayIntent(query: string): {
  detectedDay: DoctorDayFilter | null;
  cleanedQuery: string;
} {
  const trimmed = query.trim();
  if (!trimmed) {
    return { detectedDay: null, cleanedQuery: "" };
  }

  // 1. Check today intent
  const todayRegex = /(?:^|\s)(আজকের|আজকে|আজ|today)(?:\s|$)/gi;
  if (todayRegex.test(trimmed)) {
    const rawCleaned = trimmed.replace(todayRegex, " ").replace(/\s+/g, " ").trim();
    const cleaned = cleanConversationalDayQuery(rawCleaned);
    return { detectedDay: "today", cleanedQuery: cleaned };
  }

  // 2. Check Friday intent (high local search volume: "শুক্রবার", "শুক্রবারের", "শুক্রবার বসা", "friday")
  const fridayRegex = /(?:^|\s)(শুক্রবার(?:ের)?|শুক্র|friday|fri)(?:\s|$)/gi;
  if (fridayRegex.test(trimmed)) {
    const rawCleaned = trimmed.replace(fridayRegex, " ").replace(/\s+/g, " ").trim();
    const cleaned = cleanConversationalDayQuery(rawCleaned);
    return { detectedDay: 5, cleanedQuery: cleaned };
  }

  // 3. Check other days of week
  for (const day of BD_WEEK_DAYS) {
    if (day.index === 5) continue; // Already checked Friday
    for (const alias of day.aliases) {
      const dayRegex = new RegExp(`(?:^|\\s)(${alias}(?:ের)?)(?:\\s|$)`, "gi");
      if (dayRegex.test(trimmed)) {
        const rawCleaned = trimmed.replace(dayRegex, " ").replace(/\s+/g, " ").trim();
        const cleaned = cleanConversationalDayQuery(rawCleaned);
        return { detectedDay: day.index as 0 | 1 | 2 | 3 | 4 | 5 | 6, cleanedQuery: cleaned };
      }
    }
  }

  return { detectedDay: null, cleanedQuery: trimmed };
}
