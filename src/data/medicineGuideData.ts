import { MedicineGuideItem } from "@/types/medicineGuide";
import { PARACETAMOL_DATA } from "./medicines/paracetamolData";
import { OMEPRAZOLE_DATA } from "./medicines/omeprazoleData";
import { MONTELUKAST_DATA } from "./medicines/montelukastData";
import { ORS_SALINE_DATA } from "./medicines/orsSalineData";
import { ANTIHISTAMINE_DATA } from "./medicines/antihistamineData";
import { AZITHROMYCIN_DATA } from "./medicines/azithromycinData";
import { METRONIDAZOLE_DATA } from "./medicines/metronidazoleData";
import { CIPROFLOXACIN_DATA } from "./medicines/ciprofloxacinData";
import { CEFIXIME_DATA } from "./medicines/cefiximeData";
import { METFORMIN_DATA } from "./medicines/metforminData";
import { AMLODIPINE_LOSARTAN_DATA } from "./medicines/amlodipineLosartanData";
import { SALBUTAMOL_INHALER_DATA } from "./medicines/salbutamolInhalerData";
import { ANTACID_DATA } from "./medicines/antacidData";
import { CALCIUM_VITD_DATA } from "./medicines/calciumVitDData";

export const ALL_MEDICINES: MedicineGuideItem[] = [
  PARACETAMOL_DATA,
  OMEPRAZOLE_DATA,
  MONTELUKAST_DATA,
  ORS_SALINE_DATA,
  ANTIHISTAMINE_DATA,
  AZITHROMYCIN_DATA,
  METRONIDAZOLE_DATA,
  CIPROFLOXACIN_DATA,
  CEFIXIME_DATA,
  METFORMIN_DATA,
  AMLODIPINE_LOSARTAN_DATA,
  SALBUTAMOL_INHALER_DATA,
  ANTACID_DATA,
  CALCIUM_VITD_DATA,
];

export const MEDICINE_CATEGORIES = [
  { id: "all", nameBn: "সব ওষুধ ও জেনেরিক", nameEn: "All Medicines" },
  { id: "fever-pain", nameBn: "জ্বর ও ব্যথানাশক", nameEn: "Fever & Pain" },
  { id: "gastric-acid", nameBn: "গ্যাস্ট্রিক ও এসিডিটি", nameEn: "Gastric & Acidity" },
  { id: "respiratory-allergy", nameBn: "শ্বাসকষ্ট ও অ্যালার্জি", nameEn: "Allergy & Inhalers" },
  { id: "hydration", nameBn: "স্যালাইন ও পানিশূন্যতা", nameEn: "ORS & Hydration" },
  { id: "antibiotic", nameBn: "অ্যান্টিবায়োটিক সতর্কতা", nameEn: "Antibiotic Safety" },
  { id: "diabetes", nameBn: "ডায়াবেটিস নিয়ন্ত্রণ", nameEn: "Diabetes Care" },
  { id: "hypertension", nameBn: "উচ্চ রক্তচাপ ও হার্ট", nameEn: "Hypertension & Heart" },
  { id: "vitamins-minerals", nameBn: "ভিটামিন ও হাড়ের পুষ্টি", nameEn: "Vitamins & Minerals" },
] as const;

export function getAllMedicineSlugs(): string[] {
  return ALL_MEDICINES.map((med) => med.slug);
}

export function getMedicineBySlug(slug: string): MedicineGuideItem | undefined {
  const normalized = decodeURIComponent(slug).trim().toLowerCase();
  return ALL_MEDICINES.find((med) => med.slug.toLowerCase() === normalized);
}

export function getMedicinesByCategory(category: string): MedicineGuideItem[] {
  if (!category || category === "all") return ALL_MEDICINES;
  return ALL_MEDICINES.filter((med) => med.category === category);
}

export function getRelatedMedicines(currentSlug: string, count: number = 3): MedicineGuideItem[] {
  const current = getMedicineBySlug(currentSlug);
  return ALL_MEDICINES
    .filter((med) => med.slug !== currentSlug)
    .sort((a, b) => {
      if (current && a.category === current.category && b.category !== current.category) return -1;
      if (current && b.category === current.category && a.category !== current.category) return 1;
      return 0;
    })
    .slice(0, count);
}

