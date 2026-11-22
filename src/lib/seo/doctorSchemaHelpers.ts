export type SchemaDayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

/**
 * Parses Bangladeshi visiting days into Schema.org DayOfWeek values
 */
export function parseDaysToSchemaDays(visitingDays?: string): SchemaDayOfWeek[] {
  if (!visitingDays) {
    return ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];
  }

  const lower = visitingDays.toLowerCase();

  // Everyday / প্রতিদিন
  if (lower.includes("প্রতিদিন") || lower.includes("দৈনিক") || lower.includes("daily") || lower.includes("everyday")) {
    return ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  }

  // Saturday to Thursday / শনি - বৃহস্পতি
  if (
    (lower.includes("শনি") && lower.includes("বৃহস্পতি")) ||
    (lower.includes("sat") && lower.includes("thu"))
  ) {
    return ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];
  }

  // Friday only / শুক্রবার
  if (
    (lower.includes("শুক্র") || lower.includes("fri")) &&
    !lower.includes("শনি") &&
    !lower.includes("সোম")
  ) {
    return ["Friday"];
  }

  const days: SchemaDayOfWeek[] = [];
  if (lower.includes("শনি") || lower.includes("sat")) days.push("Saturday");
  if (lower.includes("রবি") || lower.includes("sun")) days.push("Sunday");
  if (lower.includes("সোম") || lower.includes("mon")) days.push("Monday");
  if (lower.includes("মঙ্গল") || lower.includes("tue")) days.push("Tuesday");
  if (lower.includes("বুধ") || lower.includes("wed")) days.push("Wednesday");
  if (lower.includes("বৃহস্পতি") || lower.includes("thu")) days.push("Thursday");
  if (lower.includes("শুক্র") || lower.includes("fri")) days.push("Friday");

  return days.length > 0
    ? days
    : ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];
}

/**
 * Converts Bengali digits to English digits
 */
export function convertBnDigitsToEn(str: string): string {
  const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return str.replace(/[০-৯]/g, (d) => String(bnDigits.indexOf(d)));
}

/**
 * Normalizes Bangladeshi phone numbers into Google & schema standard +880 format
 */
export function formatBangladeshiPhoneIntl(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+880")) return digits;
  if (digits.startsWith("880")) return `+${digits}`;
  if (digits.startsWith("01")) return `+88${digits}`;
  return phone.trim();
}

/**
 * Extracts Bangladesh Medical & Dental Council (BMDC) registration number from degrees or designation.
 * Matches patterns like "BMDC Reg No-A 63047", "BMDC REG NO: A-24759", "BMDC-13513", "রেজিস্ট্রেশন নং A-55649"
 */
export function extractBmdcRegistrationNumber(text?: string | null): string | null {
  if (!text) return null;
  const match = text.match(/(?:bmdc\s*(?:reg(?:istration)?\.?\s*(?:no\.?)?|রেজিস্ট্রেশন\s*(?:নং)?)\s*[:\-]?\s*([a-zA-Z]?\s*[-]?\s*\d{3,6}))/i);
  if (match && match[1]) {
    return match[1].replace(/\s+/g, "").toUpperCase();
  }
  return null;
}

/**
 * Parses visiting hours string into opens/closes times for OpeningHoursSpecification
 */
export function parseVisitingHoursToTimes(visitingHours?: string): { opens: string; closes: string } {
  if (!visitingHours) {
    return { opens: "16:00", closes: "21:00" };
  }

  const normalized = convertBnDigitsToEn(visitingHours.toLowerCase());

  // Extract explicit time intervals like "4:00 - 8:00" or "4 - 8 PM" or "বিকাল ৪টা - রাত ৮টা"
  const timeRegex = /(?:(সকাল|দুপুর|বিকাল|সন্ধ্যা|রাত)\s*)?(\d{1,2})(?::(\d{2}))?\s*(am|pm|টা|টার)?\s*[-–toথেকে]+\s*(?:(সকাল|দুপুর|বিকাল|সন্ধ্যা|রাত)\s*)?(\d{1,2})(?::(\d{2}))?\s*(am|pm|টা|টার)?/i;
  const match = normalized.match(timeRegex);

  if (match) {
    const startPeriod = match[1] || match[4] || "";
    let startHour = parseInt(match[2], 10);
    const startMin = match[3] || "00";

    const endPeriod = match[5] || match[8] || "";
    let endHour = parseInt(match[6], 10);
    const endMin = match[7] || "00";

    const isEveningStart = /বিকাল|সন্ধ্যা|রাত|pm/i.test(startPeriod);
    const isEveningEnd = /বিকাল|সন্ধ্যা|রাত|pm/i.test(endPeriod);

    if (isEveningStart && startHour < 12) startHour += 12;
    if (isEveningEnd && endHour < 12) endHour += 12;

    if (!startPeriod && isEveningEnd && startHour < 12) {
      startHour += 12;
    }

    if (startHour >= 0 && startHour <= 23 && endHour >= 0 && endHour <= 23) {
      return {
        opens: `${String(startHour).padStart(2, "0")}:${startMin}`,
        closes: `${String(endHour).padStart(2, "0")}:${endMin}`,
      };
    }
  }

  if (normalized.includes("সকাল") || normalized.includes("am") || normalized.includes("morning")) {
    return { opens: "09:00", closes: "14:00" };
  }

  if (normalized.includes("বিকাল") || normalized.includes("রাত") || normalized.includes("pm") || normalized.includes("evening")) {
    return { opens: "16:00", closes: "21:00" };
  }

  return { opens: "16:00", closes: "20:00" };
}
