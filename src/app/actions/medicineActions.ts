"use server";

import {
  getAllMedicineSlugs,
  getMedicineSitemapEntries,
  getAllMedicines,
  getMedicineBySlug,
  getRelatedMedicines,
} from "@/dal/medicineQueries";
import { MedicineGuideItem, MedicineCardItem } from "@/types/medicineGuide";

export async function getAllMedicineSlugsAction(): Promise<string[]> {
  return getAllMedicineSlugs();
}

export async function getMedicineSitemapEntriesAction(): Promise<
  { slug: string; lastUpdatedDate: string }[]
> {
  return getMedicineSitemapEntries();
}

export async function getAllMedicinesAction(): Promise<MedicineCardItem[]> {
  return getAllMedicines();
}

export async function getMedicineBySlugAction(
  slug: string
): Promise<MedicineGuideItem | null> {
  return getMedicineBySlug(slug);
}

export async function getRelatedMedicinesAction(
  currentSlug: string,
  category?: string,
  count: number = 3
): Promise<MedicineCardItem[]> {
  return getRelatedMedicines(currentSlug, category, count);
}
