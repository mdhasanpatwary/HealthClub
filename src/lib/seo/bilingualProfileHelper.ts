import type { Doctor, Partner } from "@/services/db";

const HAS_BENGALI_REGEX = /[\u0980-\u09FF]/;

/**
 * Resolves a locale-appropriate `alt` attribute for blog cover images so English-only
 * `coverImageAlt` values never appear on Bengali pages (and vice versa).
 */
export function resolveBlogCoverAlt(
  post: {
    titleBn: string;
    titleEn?: string | null;
    coverImageAlt?: string | null;
  },
  locale: "bn" | "en" = "bn"
): string {
  const rawAlt = post.coverImageAlt?.trim() || "";
  const hasBengaliAlt = rawAlt ? HAS_BENGALI_REGEX.test(rawAlt) : false;

  if (locale === "en") {
    if (rawAlt && !hasBengaliAlt) return rawAlt;
    const cleanTitleEn = post.titleEn?.trim();
    return cleanTitleEn && !HAS_BENGALI_REGEX.test(cleanTitleEn)
      ? cleanTitleEn
      : "Health Club Feni Medical Guide";
  }

  if (rawAlt && hasBengaliAlt) return rawAlt;
  return post.titleBn?.trim() || "হেলথ ক্লাব ফেনী স্বাস্থ্য গাইড";
}
import { CLINICAL_FOCUS_MAP } from "@/components/consultants/consultantData";
import { SCHEMA_SPECIALTY_MAP } from "./medicalEntityGraph";
import { FENI_CHAMBER_BRANDS_MAP } from "./doctorPhoneticTokens";
import { resolveDoctorEnglishName } from "./doctorTransliteration";

const BENGALI_DIGITS = "০১২৩৪৫৬৭৮৯";

/**
 * Converts Bengali digits (০-৯) in a string to ASCII digits (0-9).
 */
export function toAsciiDigits(input?: string | null): string {
  if (!input) return "";
  return input.replace(/[০-৯]/g, (ch) => {
    const idx = BENGALI_DIGITS.indexOf(ch);
    return idx >= 0 ? String(idx) : ch;
  });
}

const BN_TO_EN_PHRASE_PAIRS: ReadonlyArray<readonly [RegExp, string]> = [
  [/শনিবার/g, "Saturday"],
  [/রবিবার/g, "Sunday"],
  [/সোমবার/g, "Monday"],
  [/মঙ্গলবার/g, "Tuesday"],
  [/বুধবার/g, "Wednesday"],
  [/বৃহস্পতিবার/g, "Thursday"],
  [/শুক্রবার/g, "Friday"],
  [/শনি/g, "Sat"],
  [/রবি/g, "Sun"],
  [/সোম/g, "Mon"],
  [/মঙ্গল/g, "Tue"],
  [/বুধ/g, "Wed"],
  [/বৃহঃ|বৃহ/g, "Thu"],
  [/শুক্র/g, "Fri"],
  [/সপ্তাহের প্রতিদিন|প্রতিদিন|সাত দিন/g, "Daily"],
  [/২৪ ঘণ্টা খোলা|২৪ ঘন্টা খোলা|২৪\/৭/g, "24/7 Open"],
  [/বন্ধ থাকে|বন্ধ/g, "Closed"],
  [/সকাল/g, "Morning"],
  [/দুপুর/g, "Noon"],
  [/বিকাল|বিকেল/g, "Afternoon"],
  [/সন্ধ্যা/g, "Evening"],
  [/রাত/g, "Night"],
  [/থেকে|হতে/g, "to"],
  [/পর্যন্ত/g, ""],
  [/টাকা|৳/g, "BDT "],
  [/নতুন রোগী|নতুন/g, "New"],
  [/ফলোআপ|পুরাতন/g, "Follow-up"],
  [/শহীদ শহ(?:ী|ি)দুল্লাহ কা(?:য়|য়)সার (?:রোড|স(?:ড়|ড়)ক)|এস\.?\s*এস\.?\s*কে (?:রোড|স(?:ড়|ড়)ক)/g, "SSK Road"],
  [/গ্র্যান্ড ট্রা(?:ঙ্ক|ংক) রোড/g, "Grand Trunk Road"],
  [/ট্রা(?:ঙ্ক|ংক) রোড/g, "Trunk Road"],
  [/মিজান রোড/g, "Mizan Road"],
  [/স্টেশন রোড/g, "Station Road"],
  [/কলেজ রোড/g, "College Road"],
  [/জিরো প(?:য়|য়)েন্ট/g, "Zero Point"],
  [/খেজুর চত্বর/g, "Khejur Chattar"],
  [/কুমিল্লা বাস\s*স্ট্যান্ড/g, "Cumilla Bus Stand"],
  [/স্টার লাইন বাস টার্মিনালের সামনে|স্টার লাইন টার্মিনালের সামনে/g, "Opposite Star Line Bus Terminal"],
  [/কেন্দ্রী(?:য়|য়) বোরো জামে মসজিদের পূর্ব পাশে|কেন্দ্রী(?:য়|য়) ব(?:ড়|ড়) জামে মসজিদের পূর্ব পাশে|কেন্দ্রিয় ব(?:ড়|ড়) জামে মসজিদের পূর্ব পাশে/g, "East of Central Boro Jame Mosque"],
  [/ফেনী কেন্দ্রী(?:য়|য়) বোরো জামে মসজিদ মার্কেট/g, "Feni Central Boro Jame Mosque Market"],
  [/কেন্দ্রী(?:য়|য়) বোরো জামে মসজিদ|ব(?:ড়|ড়) জামে মসজিদ/g, "Central Boro Jame Mosque"],
  [/ব(?:ড়|ড়) মসজিদের পূর্ব পাশে/g, "East of Boro Mosque"],
  [/ব(?:ড়|ড়) মসজিদের পাশে/g, "Beside Boro Mosque"],
  [/ব(?:ড়|ড়) মসজিদ/g, "Boro Mosque"],
  [/জহিরি(?:য়|য়)া মসজিদের পশ্চিম পার্শে|জহিরি(?:য়|য়)া মসজিদের পশ্চিম পার্শ্বে|জহিরি(?:য়|য়)া মসজিদের পশ্চিম পাশে/g, "West of Jahiriya Mosque"],
  [/জাহিরি(?:য়|য়)া টা(?:ও|ো)(?:য়|য়)ার/g, "Jahiriya Tower"],
  [/আল কেমী হাসপাতালের দক্ষিণ পার্শ্বে|আল কেমী হাসপাতালের দক্ষিণ পাশে/g, "South of Al-Kemy Hospital"],
  [/হাজী আব্দুল লতিফ টা(?:ও|ো)(?:য়|য়)ার/g, "Haji Abdul Latif Tower"],
  [/সাইকা প্লাস এর বিপরীতে|সাইকা প্লাসের বিপরীতে/g, "Opposite Saika Plus"],
  [/দিদার টাইলস্? এর পাশের গলি/g, "Lane beside Didar Tiles"],
  [/সুজাত ম্যানশন/g, "Sujat Mansion"],
  [/জসিম ম্যানশন/g, "Jashim Mansion"],
  [/খাজুরি(?:য়|য়)া কো(?:র্ট|ট) বিল্ডিং/g, "Khajuria Court Building"],
  [/জুহানা শপিং সেন্টার/g, "Juhana Shopping Center"],
  [/জব্বার মার্কেট/g, "Jabbar Market"],
  [/লাজ ফার্মার উপরে/g, "Above Lazz Pharma"],
  [/গ্রী(?:ণ|ন) টা(?:ও|ো)(?:য়|য়)ারে? সামনে/g, "Opposite Green Tower"],
  [/লাক(?:ী|ি) হোটেলের উপরে/g, "Above Lucky Hotel"],
  [/নবী হোটেল\s*এর উত্তর পাশে|নবী হোটেলের উত্তর পাশে/g, "North of Nabi Hotel"],
  [/ডাক্তারপা(?:ড়|ড়)া/g, "Doctorpara"],
  [/মাস্টারপা(?:ড়|ড়)া/g, "Masterpara"],
  [/মহিপাল/g, "Mohipal"],
  [/সদর হাসপাতাল মো(?:ড়|ড়)/g, "Sadar Hospital Mor"],
  [/ফেনী সদর/g, "Feni Sadar"],
  [/ফেনী/g, "Feni"],
  [/1ম তলা/g, "1st Floor"],
  [/2(?:য়|য়) তলা/g, "2nd Floor"],
  [/3(?:য়|য়) তলা/g, "3rd Floor"],
  [/(\d+)(?:র্থ|ম|ষ্ঠ|শ)?\s*তলা/g, "Floor $1"],
  [/রুম নং[:\s]*/g, "Room "],
  [/ডায়াগনস্টিক সেন্টার|ডায়াগনস্টিক সেন্টার/g, "Diagnostic Center"],
  [/জেনারেল হাসপাতাল/g, "General Hospital"],
  [/মেডিকেল হল/g, "Medical Hall"],
  [/মেডিকেল সেন্টার/g, "Medical Center"],
  [/কনসালটেশন সেন্টার|কনসাল্টেশন সেন্টার/g, "Consultation Center"],
  [/হাসপাতাল|হসপিটাল/g, "Hospital"],
  [/ক্লিনিক/g, "Clinic"],
  [/ডায়াগনস্টিক|ডায়াগনস্টিক/g, "Diagnostic"],
  [/প্যাথলজি/g, "Pathology"],
  [/ফার্মেসি/g, "Pharmacy"],
  [/মার্কেট/g, "Market"],
  [/সেন্টার/g, "Center"],
  [/টা(?:ও|ো)(?:য়|য়)ার/g, "Tower"],
  [/ম্যানশন/g, "Mansion"],
  [/বিল্ডিং/g, "Building"],
  [/প্লাজা/g, "Plaza"],
  [/স(?:ড়|ড়)ক|রোড/g, "Road"],
];

/**
 * Translates Bengali chamber/hospital schedule, address, and fee text into clean readable English.
 */
export function translateBengaliProfileTextToEn(raw?: string | null): string {
  if (!raw || !raw.trim()) return "";
  let text = toAsciiDigits(raw.trim()).normalize("NFC");

  for (const [pattern, replacement] of BN_TO_EN_PHRASE_PAIRS) {
    text = text.replace(pattern, replacement);
  }

  // Map remaining known Feni diagnostic/hospital brands (longest keys first, boundary-safe)
  const sortedBrands = Object.entries(FENI_CHAMBER_BRANDS_MAP).sort(
    (a, b) => b[0].length - a[0].length
  );
  for (const [bnKey, aliases] of sortedBrands) {
    if (text.includes(bnKey)) {
      const englishAlias = aliases.find((a) => !/[\u0980-\u09FF]/.test(a));
      if (englishAlias) {
        const escapedKey = bnKey.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        text = text.replace(
          new RegExp(`(?<![\\u0980-\\u09FF.])${escapedKey}(?![\\u0980-\\u09FF.])`, "g"),
          englishAlias
        );
      }
    }
  }
  text = text.replace(/(\d+)\s*টা(?:\s*(\d+)\s*মিনিট)?/g, (_m, h: string, min?: string) =>
    min ? `${h}:${min}` : `${h}:00`
  );

  // Strip leftover untranslated Bengali words and normalize orphaned punctuation
  text = text
    .replace(/।/g, ", ")
    .replace(/[\u0980-\u09FF]+/g, " ")
    .replace(/\(\s*\)/g, "")
    .replace(/\(\s*([^)]+?)\s*\)/g, "($1)")
    .replace(/([A-Za-z0-9])\s*-\s*(Feni(?:\s+Sadar)?)\b/g, "$1, $2")
    .replace(/,\s*-+/g, ", ")
    .replace(/(?:\s*,\s*){2,}/g, ", ")
    .replace(/\s+/g, " ")
    .replace(/\s+([,.:;)])/g, "$1")
    .replace(/^[\s,.\-:;]+|[\s,\-:;]+$/g, "")
    .replace(/,\s*/g, ", ")
    .trim();

  return text;
}

/**
 * Resolves a human-readable English display name for a partner healthcare facility.
 */
export function resolvePartnerEnglishName(
  partner: Pick<Partner, "name" | "logoText" | "category">,
  directoryNameEn?: string | null
): string {
  if (directoryNameEn && directoryNameEn.trim()) {
    return directoryNameEn.trim();
  }
  const logoCandidate = (partner.logoText || "").trim();
  if (
    logoCandidate &&
    logoCandidate.includes(" ") &&
    /[A-Za-z]{3,}/.test(logoCandidate) &&
    !/[\u0980-\u09FF]/.test(logoCandidate)
  ) {
    return logoCandidate;
  }
  const translated = translateBengaliProfileTextToEn(partner.name);
  if (translated && /[A-Za-z]{3,}/.test(translated) && !/[\u0980-\u09FF]/.test(translated)) {
    return translated;
  }
  const catFallback =
    partner.category === "hospital"
      ? "Hospital"
      : partner.category === "diagnostic"
      ? "Diagnostic Center"
      : "Pharmacy";
  return `Health Club Partner ${catFallback} Feni Sadar`;
}

/**
 * Generates an English BLUF (Bottom Line Up Front) capsule for Doctor profiles.
 */
export function generateDoctorQuickSummaryEn(doctor: Doctor): string {
  const nameEn = resolveDoctorEnglishName(doctor.name, doctor.nameEn);
  const specialtyInfo = SCHEMA_SPECIALTY_MAP[doctor.department] || SCHEMA_SPECIALTY_MAP.other;
  const clinicalFocus = CLINICAL_FOCUS_MAP[doctor.department] || CLINICAL_FOCUS_MAP.other;
  const chamberEn = translateBengaliProfileTextToEn(doctor.chamberName) || "Feni Sadar Specialist Chamber";
  const addressEn = translateBengaliProfileTextToEn(doctor.chamberAddress) || "Feni Sadar, Feni";
  const daysEn = translateBengaliProfileTextToEn(doctor.visitingDays) || "Sat - Thu";
  const hoursEn = translateBengaliProfileTextToEn(doctor.visitingHours) || "Scheduled Hours";
  const feeEn = doctor.consultationFee
    ? ` Consultation fee: ${translateBengaliProfileTextToEn(doctor.consultationFee) || toAsciiDigits(doctor.consultationFee)}.`
    : "";
  const primaryPhone = toAsciiDigits(doctor.serialPhone.split(/[,/|]+/)[0]?.trim() || doctor.serialPhone);

  return `${nameEn} (${doctor.degrees || specialtyInfo.nameEn}) is a specialist in ${specialtyInfo.nameEn} practicing at ${chamberEn}, ${addressEn} (${clinicalFocus.en.split(".")[0]}). Chamber hours: ${daysEn}, ${hoursEn}.${feeEn} Appointment serial hotline: ${primaryPhone}. Health Club members get a 10-30% member discount on prescribed diagnostic tests at partner facilities in Feni Sadar.`;
}

/**
 * Generates an English BLUF summary for Partner Hospital / Diagnostic Center profiles.
 */
export function generateHospitalQuickSummaryEn(
  partner: Partner,
  nameEn: string,
  doctorCount: number
): string {
  const categoryEn =
    partner.category === "hospital"
      ? "Verified Partner Hospital"
      : partner.category === "diagnostic"
      ? "Verified Partner Diagnostic & Pathology Center"
      : "Verified Partner Model Pharmacy";
  const addressEn = translateBengaliProfileTextToEn(partner.address) || "Feni Sadar, Feni-3900";
  const hoursEn = translateBengaliProfileTextToEn(partner.workingHours) || "Daily Open";
  const hotline = toAsciiDigits(partner.phone);
  const doctorNote =
    doctorCount > 0
      ? ` Consultations are available from ${doctorCount} listed specialist doctors.`
      : "";

  return `${nameEn} is a ${categoryEn} in Feni Sadar located at ${addressEn} (Operating hours: ${hoursEn}).${doctorNote} Health Club members receive a verified 10-30% member discount on diagnostic tests and hospital services. Direct hotline: ${hotline}.`;
}
