import { Doctor } from "@/services/db";
import { getDoctorChambers } from "@/lib/doctorChamberUtils";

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
 * Normalizes Bangladeshi phone numbers into Google & schema standard +880 E.164 format.
 * Handles Bengali numerals, hyphens/spaces, multi-number strings, mobile (`01...`),
 * and landline numbers (`0331-...`, `02-...`).
 */
export function formatBangladeshiPhoneIntl(phone: string): string {
  const firstSegment = (phone || "").split(/[,/|]+/)[0] || "";
  const ascii = convertBnDigitsToEn(firstSegment);
  const digits = ascii.replace(/[^\d+]/g, "");
  if (!digits) return "";
  if (digits.startsWith("+880")) return digits;
  if (digits.startsWith("880")) return `+${digits}`;
  if (/^0\d{7,10}$/.test(digits)) return `+88${digits}`;
  return firstSegment.trim();
}

const VERIFIED_MEDICAL_INSTITUTION_RULES: ReadonlyArray<{
  pattern: RegExp;
  name: string;
}> = [
  {
    pattern: /(?:ঢাকা\s*মেডিক[্যাে]ল\s*কলেজ|dhaka\s*medical\s*college|\bDMC\b)/i,
    name: "Dhaka Medical College (ঢাকা মেডিকেল কলেজ)",
  },
  {
    pattern: /(?:চট্?ট?গ্রাম\s*মেডিক[্যাে]ল\s*কলেজ|chit+agong\s*medical\s*college|chattogram\s*medical\s*college|\bCMC\b|সিএমসি)/i,
    name: "Chittagong Medical College (চট্টগ্রাম মেডিকেল কলেজ)",
  },
  {
    pattern: /(?:কুমিল্লা\s*মেডিক[্যাে]ল\s*কলেজ|comilla\s*medical\s*college|cumilla\s*medical\s*college|\bCoMC\b)/i,
    name: "Cumilla Medical College (কুমিল্লা মেডিকেল কলেজ)",
  },
  {
    pattern: /(?:স্যার\s*সলিমুল্লাহ\s*মেডিক[্যাে]ল\s*কলেজ|sir\s*salimullah\s*medical\s*college|\bSSMC\b)/i,
    name: "Sir Salimullah Medical College (স্যার সলিমুল্লাহ মেডিকেল কলেজ)",
  },
  {
    pattern: /(?:শহীদ\s*সোহরাওয়ার্দী\s*মেডিক[্যাে]ল\s*কলেজ|shaheed\s*suhrawardy\s*medical\s*college|\bShSMC\b)/i,
    name: "Shaheed Suhrawardy Medical College (শহীদ সোহরাওয়ার্দী মেডিকেল কলেজ)",
  },
  {
    pattern: /(?:ময়মনসিংহ\s*মেডিক[্যাে]ল\s*কলেজ|ময়মনসিংহ\s*মেডিক[্যাে]ল\s*কলেজ|mymensingh\s*medical\s*college|\bMMC\b)/i,
    name: "Mymensingh Medical College (ময়মনসিংহ মেডিকেল কলেজ)",
  },
  {
    pattern: /(?:রাজশাহী\s*মেডিক[্যাে]ল\s*কলেজ|rajshahi\s*medical\s*college|\bRMC\b)/i,
    name: "Rajshahi Medical College (রাজশাহী মেডিকেল কলেজ)",
  },
  {
    pattern: /(?:ওসমানী\s*মেডিক[্যাে]ল\s*কলেজ|osmani\s*medical\s*college|\bSOMC\b)/i,
    name: "Sylhet M.A.G. Osmani Medical College (সিলেট ওসমানী মেডিকেল কলেজ)",
  },
  {
    pattern: /(?:শেরে\s*বাংলা\s*মেডিক[্যাে]ল\s*কলেজ|শের-ই-বাংলা\s*মেডিক[্যাে]ল\s*কলেজ|sher-?e-?bangla\s*medical\s*college|\bSBMC\b)/i,
    name: "Sher-e-Bangla Medical College (শেরেবাংলা মেডিকেল কলেজ)",
  },
  {
    pattern: /(?:রংপুর\s*মেডিক[্যাে]ল\s*কলেজ|rangpur\s*medical\s*college|\bRpMC\b)/i,
    name: "Rangpur Medical College (রংপুর মেডিকেল কলেজ)",
  },
  {
    pattern: /(?:মুগদা\s*মেডিক[্যাে]ল\s*কলেজ|mugda\s*medical\s*college)/i,
    name: "Mugda Medical College (মুগদা মেডিকেল কলেজ)",
  },
  {
    pattern: /(?:নোয়াখালী\s*মেডিক[্যাে]ল\s*কলেজ|আব্দুল\s*মালেক\s*উকিল\s*মেডিক[্যাে]ল\s*কলেজ|abdul\s*malek\s*ukil\s*medical\s*college|noakhali\s*medical\s*college)/i,
    name: "Abdul Malek Ukil Medical College (নোয়াখালী মেডিকেল কলেজ)",
  },
  {
    pattern: /(?:বঙ্গবন্ধু\s*শেখ\s*মুজিব\s*মেডিক[্যাে]ল\s*বিশ্ববিদ্যাল[য়য]|বাংলাদেশ\s*মেডিক[্যাে]ল\s*বিশ্ববিদ্যাল[য়য]|bangabandhu\s*sheikh\s*mujib\s*medical\s*university|\bBSMMU\b|বিএসএম\s*এম[,\s]*ইউ|বিএমইউ|\bBMU\b|\bIPGMR\b|পিজি\s*হাসপাতাল)/i,
    name: "Bangabandhu Sheikh Mujib Medical University (BSMMU)",
  },
  {
    pattern: /(?:বারডেম|BIRDEM)/i,
    name: "BIRDEM Academy (বারডেম একাডেমি)",
  },
];

/**
 * Extracts verified academic medical institution entities from degree/designation text.
 * Returns `undefined` when only raw degree acronyms (e.g. "MBBS, FCPS") exist without an
 * identifiable medical college or university, avoiding invalid EducationalOrganization nodes.
 */
export function extractVerifiedMedicalInstitutions(
  degrees?: string | null,
  designation?: string | null
): Array<{ "@type": "CollegeOrUniversity"; name: string }> | undefined {
  const combined = `${degrees || ""} ${designation || ""}`.trim();
  if (!combined) return undefined;

  const matchedNames = new Set<string>();
  for (const rule of VERIFIED_MEDICAL_INSTITUTION_RULES) {
    if (rule.pattern.test(combined)) {
      matchedNames.add(rule.name);
    }
  }

  if (matchedNames.size === 0) return undefined;
  return Array.from(matchedNames).map((name) => ({
    "@type": "CollegeOrUniversity" as const,
    name,
  }));
}

/**
 * Extracts Bangladesh Medical & Dental Council (BMDC) registration number from degrees or designation.
 * Matches patterns like "BMDC Reg No-A 63047", "BMDC REG NO: A-24759", "BMDC-13513", "রেজিস্ট্রেশন নং A-55649"
 */
export function extractBmdcRegistrationNumber(text?: string | null): string | null {
  if (!text) return null;
  const normalized = convertBnDigitsToEn(text);
  const match = normalized.match(/(?:bmdc\s*(?:reg(?:istration)?[:.]?\s*(?:no\.?|নং\.?)?|রেজিস্ট্রেশন\s*(?:নং)?)\s*[:\-]?\s*([a-zA-Z]?\s*[-]?\s*\d{3,7}))/i);
  if (match && match[1]) {
    return match[1].replace(/\s+/g, "").toUpperCase();
  }
  return null;
}

/**
 * Returns the extracted BMDC registration number for a doctor, checking both degrees and designation.
 */
export function getDoctorBmdcRegistrationNumber(doctor: {
  degrees?: string | null;
  designation?: string | null;
}): string | null {
  return (
    extractBmdcRegistrationNumber(doctor.degrees) ||
    extractBmdcRegistrationNumber(doctor.designation)
  );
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

export interface DoctorOpeningHoursNode {
  "@type": "OpeningHoursSpecification";
  dayOfWeek: SchemaDayOfWeek[];
  opens: string;
  closes: string;
  description: string;
}

/**
 * Builds synchronized Schema.org OpeningHoursSpecification nodes across ALL chambers of a doctor.
 * Accurately extracts Friday availability, everyday schedules, and multi-chamber visiting hours
 * for voice assistant and conversational AI engine citations.
 */
export function buildDoctorOpeningHoursSpecifications(
  doctor: Pick<Doctor, "chamberName" | "visitingDays" | "visitingHours" | "roomNo"> & {
    chambers?: unknown;
    notice?: string | null;
  }
): DoctorOpeningHoursNode[] {
  const chambers = getDoctorChambers(doctor);

  if (chambers.length === 0) {
    const schemaDays = parseDaysToSchemaDays(doctor.visitingDays);
    const { opens, closes } = parseVisitingHoursToTimes(doctor.visitingHours);
    return [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: schemaDays,
        opens,
        closes,
        description: `${doctor.chamberName || "চেম্বার"}: ${doctor.visitingDays || "শনিবার থেকে বৃহস্পতিবার"} (${doctor.visitingHours || "বিকাল ৪টা - রাত ৮টা"})`,
      },
    ];
  }

  return chambers.map((ch, idx) => {
    const schemaDays = parseDaysToSchemaDays(ch.visitingDays);
    const { opens, closes } = parseVisitingHoursToTimes(ch.visitingHours);
    const title = chambers.length > 1 ? `চেম্বার ${idx + 1} (${ch.chamberName})` : ch.chamberName;
    const roomStr = ch.roomNo ? ` - রুম: ${ch.roomNo}` : "";
    return {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: schemaDays,
      opens,
      closes,
      description: `${title}: ${ch.visitingDays || "যোগাযোগ সাপেক্ষে"} (${ch.visitingHours || "সিরিয়ালে জানানো হবে"})${roomStr}`,
    };
  });
}

/**
 * Builds Schema.org SpecialOpeningHoursSpecification if doctor is on leave.
 */
export function buildDoctorSpecialOpeningHours(
  doctor: Pick<Doctor, "onLeaveUntil">
): Record<string, unknown> | null {
  if (!doctor.onLeaveUntil) return null;
  const rawDate = typeof doctor.onLeaveUntil === "string"
    ? doctor.onLeaveUntil.slice(0, 10)
    : "";
  if (!rawDate) return null;

  return {
    "@type": "OpeningHoursSpecification",
    validThrough: rawDate,
    opens: "00:00",
    closes: "00:00",
    description: `ছুটিতে আছেন (${rawDate} পর্যন্ত চেম্বার বন্ধ)`,
  };
}

