/**
 * High-Search Top 50 Daily Medicine & Generic Catalog for Health Club Bangladesh.
 * Curated for high-intent queries (e.g., "napa extra keno khay", "sergel 20 khabar niyam",
 * "monas 10 side effects bangla", "filwel gold koto din khaben", "fexo 120 uses in bangla").
 */

import { HighSearchMedicineItem } from "@/types/medicineData";
import { TOP_50_MEDICINES_PART_1 } from "./medicines/top50CatalogPart1";
import { TOP_50_MEDICINES_PART_2 } from "./medicines/top50CatalogPart2";

export type { HighSearchMedicineItem };

export const POPULAR_SEARCH_PILLS = [
  { labelBn: "নাপা এক্সট্রা", query: "napa extra", slug: "paracetamol-caffeine" },
  { labelBn: "সারজেল ২০", query: "sergel 20", slug: "esomeprazole" },
  { labelBn: "মোনাস ১০", query: "monas 10", slug: "montelukast" },
  { labelBn: "ফিলওয়েল গোল্ড", query: "filwel gold", slug: "multivitamin-multimineral" },
  { labelBn: "ফেক্সো ১২০", query: "fexo 120", slug: "fexofenadine" },
  { labelBn: "আলাট্রল ১০", query: "alatrol", slug: "cetirizine" },
  { labelBn: "অ্যাজিথ্রোমাইসিন ৫০০", query: "azithromycin", slug: "azithromycin" },
  { labelBn: "সেক্লো ২০", query: "seclo 20", slug: "omeprazole" },
  { labelBn: "প্যান্টোনিক্স ২০", query: "pantonix", slug: "pantoprazole" },
  { labelBn: "ই-ক্যাপ ৪০০", query: "e-cap 400", slug: "vitamin-e" },
  { labelBn: "ক্যালবো ডি", query: "calbo d", slug: "calcium-vitamin-d3" },
  { labelBn: "টাস্কা কফ সিরাপ", query: "tusca", slug: "dextromethorphan" },
  { labelBn: "অ্যামব্রক্স সিরাপ", query: "ambrox", slug: "ambroxol" },
  { labelBn: "ওরস্যালাইন-এন", query: "ors", slug: "ors-saline" },
  { labelBn: "ফেফোল-সিআই", query: "fefol-ci", slug: "iron-polymaltose" },
] as const;

export const TOP_50_HIGH_SEARCH_MEDICINES: HighSearchMedicineItem[] = [
  ...TOP_50_MEDICINES_PART_1,
  ...TOP_50_MEDICINES_PART_2,
];

/**
 * Searches the Top 50 Daily High-Search medicines by generic name, brand name,
 * or user search query string.
 */
export function searchTop50Medicines(query: string): HighSearchMedicineItem[] {
  if (!query || query.trim() === "") return TOP_50_HIGH_SEARCH_MEDICINES;

  const normalized = query.toLowerCase().trim();
  return TOP_50_HIGH_SEARCH_MEDICINES.filter((item) => {
    return (
      item.slug.toLowerCase().includes(normalized) ||
      item.genericNameEn.toLowerCase().includes(normalized) ||
      item.genericNameBn.includes(normalized) ||
      item.brandNamesEn.some((b) => b.toLowerCase().includes(normalized)) ||
      item.brandNamesBn.some((b) => b.includes(normalized)) ||
      item.popularSearchQueries.some((q) => q.toLowerCase().includes(normalized)) ||
      item.primaryIndicationBn.includes(normalized)
    );
  });
}
