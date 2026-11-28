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
