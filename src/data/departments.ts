/**
 * Unified Department and Clinical Specialty Options (Single Source of Truth)
 * Used across Doctor Registration, Admin Doctor Dialog, Partner Doctor Management, and Filtering.
 */

export interface DepartmentOption {
  value: string;
  label: string;
}

export const DEPARTMENT_OPTIONS: readonly DepartmentOption[] = [
  { value: "medicine", label: "মেডিসিন ও গ্যাস্ট্রো (Medicine)" },
  { value: "cardiology", label: "হৃদরোগ (Cardiology)" },
  { value: "gynecology", label: "গাইনী ও প্রসূতিরোগ (Gynecology & Obs)" },
  { value: "orthopedics", label: "অর্থোপেডিক ও হাড়-জোড় (Orthopedics)" },
  { value: "pediatrics", label: "শিশু ও নবজাতক (Pediatrics)" },
  { value: "psychiatry", label: "মানসিক ও ব্রেইন রোগ (Psychiatry)" },
  { value: "nephrology", label: "কিডনি রোগ (Nephrology)" },
  { value: "hepatology", label: "লিভার রোগ (Hepatology)" },
  { value: "surgery", label: "জেনারেল ও ল্যাপারোস্কপিক সার্জারি (Surgery)" },
  { value: "dermatology", label: "চর্ম ও যৌন রোগ (Dermatology)" },
  { value: "ent", label: "নাক, কান ও গলা (ENT)" },
  { value: "eye", label: "চক্ষুরোগ (Eye / Ophthalmology)" },
  { value: "dental", label: "ডেন্টাল ও দন্তচিকিৎসা (Dental)" },
  { value: "diabetes", label: "ডায়াবেটিস ও হরমোন (Endocrinology)" },
  { value: "neurology", label: "নিউরোলজি ও স্নায়ুরোগ (Neurology)" },
  { value: "rheumatology", label: "বাত-ব্যথা ও রিউমাটোলজি (Rheumatology)" },
  { value: "physical-medicine", label: "ফিজিক্যাল মেডিসিন ও রিহ্যাব (Physical Medicine)" },
  { value: "nutrition", label: "পুষ্টি ও ডায়েট (Nutrition)" },
  { value: "other", label: "অন্যান্য বিশেষজ্ঞ (Other)" },
] as const;

/** Alias for backward compatibility */
export const DEPT_OPTIONS = DEPARTMENT_OPTIONS;

export const UPAZILA_OPTIONS = [
  { value: "feni-sadar", label: "ফেনী সদর (Feni Sadar)" },
  { value: "chhagalnaiya", label: "ছাগলনাইয়া (Chhagalnaiya)" },
  { value: "daganbhuiyan", label: "দাগনভূঞা (Daganbhuiyan)" },
  { value: "sonagazi", label: "সোনাগাজী (Sonagazi)" },
  { value: "parshuram", label: "পরশুরাম (Parshuram)" },
  { value: "fulgazi", label: "ফুলগাজী (Fulgazi)" },
] as const;

export const DAY_PRESETS = [
  "শনি - বৃহস্পতি",
  "প্রতিদিন",
  "রবি - বৃহস্পতি",
  "শুক্র ও শনি",
  "সোম - বৃহস্পতি",
  "রবি, মঙ্গল, বৃহস্পতি",
] as const;

export const DEPARTMENT_ENGLISH_LABELS: Record<string, string> = {
  medicine: "Internal Medicine & Gastro",
  cardiology: "Cardiology & Heart Care",
  gynecology: "Gynecology & Obstetrics",
  orthopedics: "Orthopedics & Bone Care",
  pediatrics: "Pediatrics & Child Care",
  psychiatry: "Psychiatry & Mental Health",
  nephrology: "Nephrology & Kidney Care",
  hepatology: "Hepatology & Liver Care",
  surgery: "General & Laparoscopic Surgery",
  dermatology: "Dermatology, Skin & Allergy",
  ent: "Ear, Nose & Throat (ENT)",
  eye: "Eye & Ophthalmology",
  dental: "Dental & Oral Surgery",
  diabetes: "Diabetes & Endocrinology",
  neurology: "Neurology & Brain Care",
  rheumatology: "Rheumatology & Arthritis",
  "physical-medicine": "Physical Medicine & Rehab",
  nutrition: "Clinical Nutrition & Diet",
  "chest-tb": "Respiratory & Chest Medicine",
  pulmonology: "Pulmonology & Respiratory Medicine",
  gastroenterology: "Gastroenterology & Liver",
  urology: "Urology & Kidney Surgery",
  oncology: "Oncology & Cancer Care",
  hematology: "Hematology & Blood Disorders",
  "internal-medicine": "Internal Medicine",
  endocrinology: "Endocrinology & Hormone Care",
  ophthalmology: "Ophthalmology & Eye Care",
  obgyn: "Gynecology & Obstetrics",
  other: "Specialist Physician",
};

const DEPARTMENT_STEM_LABELS: ReadonlyArray<readonly [RegExp, string]> = [
  [/cardio|echo|hypertension/i, "Cardiology & Heart Care"],
  [/gynae|gyne|maternal|infertility|high-risk-cesarean|high-risk-pregnancy|obgyn/i, "Gynecology & Obstetrics"],
  [/neuro|headache/i, "Neurology & Neurosurgery"],
  [/ortho|arthritis|rheum|spine|foot-physio/i, "Orthopedics & Joint Care"],
  [/pediatric|child|shishu/i, "Pediatrics & Child Care"],
  [/chest|pulmon|respiratory/i, "Pulmonology & Respiratory Medicine"],
  [/gastro|hepat|liver|colorectal|proctology/i, "Gastroenterology & Hepatology"],
  [/urolog|nephro|kidney|stone/i, "Nephrology & Urology"],
  [/ent|ear/i, "Ear, Nose & Throat (ENT)"],
  [/eye|ophthalm|cataract|glaucoma|retina/i, "Ophthalmology & Eye Care"],
  [/dental|endodontic/i, "Dental & Oral Care"],
  [/derma|skin|trichology|cosmet/i, "Dermatology & Skin Care"],
  [/diabet|endocrin|thyroid|metabolic/i, "Endocrinology & Diabetes"],
  [/psychiatr|addiction|mental/i, "Psychiatry & Mental Health"],
  [/oncolog|cancer/i, "Oncology & Cancer Care"],
  [/surg|hernia|appendix|laparoscop/i, "General & Laparoscopic Surgery"],
  [/medicine|opd/i, "Internal Medicine"],
];

/**
 * Resolves any doctor department slug (including extended/group slugs like `chest-tb` or `evening_medicine`)
 * into a clean, human-readable English clinical specialty label.
 */
export function resolveDepartmentEnglishLabel(
  departmentSlug?: string | null,
  fallbackEn?: string | null
): string {
  const cleanFallback = fallbackEn && !/[\u0980-\u09FF]/.test(fallbackEn) ? fallbackEn.trim() : "";
  if (!departmentSlug) return cleanFallback || "Specialist Physician";

  const normalized = departmentSlug.toLowerCase().trim();
  if (DEPARTMENT_ENGLISH_LABELS[normalized]) {
    return DEPARTMENT_ENGLISH_LABELS[normalized];
  }

  for (const [pattern, label] of DEPARTMENT_STEM_LABELS) {
    if (pattern.test(normalized)) {
      return label;
    }
  }

  if (cleanFallback) return cleanFallback;

  // Avoid leaking numbered placeholder slugs like dept-1 or raw dashed slugs
  if (/^dept-\d+$/i.test(normalized)) return "Specialist Department";
  return normalized
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}
