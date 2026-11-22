import { isAvailableOnDay } from "./doctorAvailability";

export interface DoctorChamberItem {
  id?: string;
  chamberName: string;
  chamberAddress: string;
  roomNo?: string;
  visitingDays: string;
  visitingHours: string;
  serialPhone: string;
  consultationFee?: string;
  partnerId?: string;
  upazila?: string;
  notice?: string;
}

const CHAMBERS_MARKER_REGEX = /<!--CHAMBERS:([\s\S]*?)-->/;

export interface DoctorChamberSource {
  chamberName?: string | null;
  chamberAddress?: string | null;
  roomNo?: string | null;
  visitingDays?: string | null;
  visitingHours?: string | null;
  serialPhone?: string | null;
  consultationFee?: string | null;
  partnerId?: string | null;
  upazila?: string | null;
  notice?: string | null;
  chambers?: unknown;
}

/**
 * Strips internal review and application tags (e.g. [পার্টনার আবেদন: ...], [নতুন রেজিস্ট্রেশন আবেদন])
 * from notice text so that only legitimate human notices remain.
 */
export function stripInternalDoctorNotice(notice?: string | null): string | null {
  if (!notice) return null;
  let cleaned = notice.replace(/^\[পার্টনার আবেদন:[^\]]+\]\s*(\|\s*)?/, "").trim();
  if (cleaned.startsWith("[নতুন রেজিস্ট্রেশন আবেদন]")) {
    const noteMatch = cleaned.match(/\|\s*নোট:\s*(.+)$/);
    cleaned = noteMatch ? noteMatch[1].trim() : "";
  }
  return cleaned.length > 0 ? cleaned : null;
}

/**
 * Strips embedded multi-chamber JSON markers and internal review/submission
 * tags so end-users and directory visitors only see genuine public notices.
 */
export function cleanDoctorNotice(notice?: string | null): string | undefined {
  if (!notice) return undefined;
  const stripped = notice.replace(CHAMBERS_MARKER_REGEX, "");
  const cleaned = stripInternalDoctorNotice(stripped);
  return cleaned || undefined;
}

/**
 * Extracts and normalizes all chambers for a doctor.
 * Backward compatible:
 * 1. Checks `doctor.chambers` if already parsed array.
 * 2. Checks `doctor.notice` for embedded <!--CHAMBERS:[...]-->.
 * 3. Falls back to root doctor chamber fields if only a single chamber exists.
 */
export function getDoctorChambers(
  doctor?: DoctorChamberSource | null
): DoctorChamberItem[] {
  if (!doctor) return [];

  // 1. Direct parsed chambers array on doctor object
  if (Array.isArray(doctor.chambers) && doctor.chambers.length > 0) {
    return doctor.chambers.filter(
      (c) => Boolean(c && typeof c === "object" && c.chamberName?.trim())
    );
  }

  // 2. Embedded JSON in doctor.notice
  if (doctor.notice && CHAMBERS_MARKER_REGEX.test(doctor.notice)) {
    try {
      const match = doctor.notice.match(CHAMBERS_MARKER_REGEX);
      if (match && match[1]) {
        const parsed = JSON.parse(match[1]);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Graceful fallback to root fields if JSON parse fails
    }
  }

  // 3. Fallback to primary root fields (supporting both camelCase and snake_case)
  const chamberName =
    doctor.chamberName || (doctor as Record<string, unknown>).chamber_name as string;
  const chamberAddress =
    doctor.chamberAddress || (doctor as Record<string, unknown>).chamber_address as string;
  const serialPhone =
    doctor.serialPhone || (doctor as Record<string, unknown>).serial_phone as string;

  if (chamberName || chamberAddress || serialPhone) {
    return [
      {
        chamberName: chamberName || "",
        chamberAddress: chamberAddress || "",
        roomNo: doctor.roomNo || (doctor as Record<string, unknown>).room_no as string || undefined,
        visitingDays: doctor.visitingDays || (doctor as Record<string, unknown>).visiting_days as string || "",
        visitingHours: doctor.visitingHours || (doctor as Record<string, unknown>).visiting_hours as string || "",
        serialPhone: serialPhone || "",
        consultationFee: doctor.consultationFee || (doctor as Record<string, unknown>).consultation_fee as string || undefined,
        partnerId: doctor.partnerId || (doctor as Record<string, unknown>).partner_id as string || undefined,
        upazila: doctor.upazila || undefined,
      },
    ];
  }

  return [];
}

/**
 * Serializes chambers with human notice text.
 * Embeds the chambers JSON marker inside notice so it persists
 * reliably across all database environments.
 */
export function serializeDoctorWithChambers(
  chambers: DoctorChamberItem[],
  humanNotice?: string | null
): {
  primaryChamber: DoctorChamberItem;
  noticeWithChambers?: string;
  chambers: DoctorChamberItem[];
} {
  const validChambers = (chambers || []).filter(
    (c) => Boolean(c.chamberName?.trim())
  );

  const cleanHuman = cleanDoctorNotice(humanNotice) || "";

  if (validChambers.length === 0) {
    return {
      primaryChamber: {
        chamberName: "",
        chamberAddress: "",
        visitingDays: "",
        visitingHours: "",
        serialPhone: "",
      },
      noticeWithChambers: cleanHuman || undefined,
      chambers: [],
    };
  }

  const primaryChamber = validChambers[0];

  // If there are multiple chambers, embed JSON in notice
  if (validChambers.length > 1) {
    const jsonMarker = `<!--CHAMBERS:${JSON.stringify(validChambers)}-->`;
    const noticeWithChambers = cleanHuman
      ? `${cleanHuman}\n\n${jsonMarker}`
      : jsonMarker;

    return {
      primaryChamber,
      noticeWithChambers,
      chambers: validChambers,
    };
  }

  return {
    primaryChamber,
    noticeWithChambers: cleanHuman || undefined,
    chambers: validChambers,
  };
}

const BANGLA_TO_ENG_DIGITS: Record<string, string> = {
  "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
  "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9",
};

/**
 * Converts Bengali digits (০-৯) to English ASCII digits (0-9).
 */
export function toEnglishDigits(str: string): string {
  return str.replace(/[০-৯]/g, (d) => BANGLA_TO_ENG_DIGITS[d] || d);
}

/**
 * Cleans and standardizes phone number for `tel:` URL protocol links.
 * Preserves leading '+' for international codes while converting Bengali digits.
 */
export function formatDialablePhone(phone: string): string {
  const eng = toEnglishDigits(phone.trim());
  const hasPlus = eng.startsWith("+");
  const digits = eng.replace(/[^0-9]/g, "");
  return hasPlus ? `+${digits}` : digits;
}

/**
 * Splits comma/slash separated phone numbers into a trimmed, deduplicated string array.
 * Deduplicates by both exact match and numeric digit sequences to eliminate
 * formatting variations of the same phone number. Handles Bengali numerals cleanly.
 */
export function parseChamberPhones(phoneStr?: string | null): string[] {
  if (!phoneStr) return [];
  const rawList = phoneStr
    .split(/[,/|]+/)
    .map((p) => p.trim().replace(/^[,;.\s]+|[,;.\s]+$/g, ""))
    .filter(Boolean);

  const seen = new Set<string>();
  const uniquePhones: string[] = [];

  for (const rawPhone of rawList) {
    const normalizedDigits = toEnglishDigits(rawPhone).replace(/[^0-9]/g, "");
    const key = normalizedDigits.length >= 7 ? normalizedDigits : rawPhone;
    if (!seen.has(key)) {
      seen.add(key);
      uniquePhones.push(rawPhone);
    }
  }

  return uniquePhones;
}

/**
 * Checks whether a single chamber item is open on a given Bangladesh day index (0=Sun, 6=Sat).
 */
export function isChamberOpenOnDay(
  chamber: DoctorChamberItem,
  dayIndex: number
): boolean {
  if (!chamber.visitingDays || !chamber.visitingDays.trim()) return true;
  // Dynamic import-free inline check using day matching logic
  return isAvailableOnDay(chamber.visitingDays, dayIndex);
}

/**
 * Checks whether a doctor has any chamber open on Friday (day index 5).
 * Inspects all chambers from getDoctorChambers(doctor) as well as root visitingDays.
 */
export function isDoctorFridaySpecialist(
  doctor?: DoctorChamberSource | null
): boolean {
  if (!doctor) return false;
  const chambers = getDoctorChambers(doctor);
  if (chambers.length > 0) {
    return chambers.some((c) => isAvailableOnDay(c.visitingDays, 5));
  }
  return isAvailableOnDay(doctor.visitingDays, 5);
}

/**
 * Returns all active chamber day-of-week indices (0-6) where the doctor has at least one scheduled chamber.
 */
export function getDoctorChamberDayIndices(
  doctor?: DoctorChamberSource | null
): number[] {
  if (!doctor) return [];
  const chambers = getDoctorChambers(doctor);
  const activeDays = new Set<number>();

  for (let d = 0; d < 7; d++) {
    if (chambers.length > 0) {
      if (chambers.some((c) => isAvailableOnDay(c.visitingDays, d))) {
        activeDays.add(d);
      }
    } else if (isAvailableOnDay(doctor.visitingDays, d)) {
      activeDays.add(d);
    }
  }

  return Array.from(activeDays).sort((a, b) => a - b);
}

/**
 * Returns all chambers of a doctor that are open on a specific day-of-week index.
 */
export function getDoctorOpenChambersOnDay(
  doctor: DoctorChamberSource | null | undefined,
  dayIndex: number
): DoctorChamberItem[] {
  if (!doctor) return [];
  const chambers = getDoctorChambers(doctor);
  return chambers.filter((c) => isAvailableOnDay(c.visitingDays, dayIndex));
}

