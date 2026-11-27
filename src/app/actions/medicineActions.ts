"use server";

import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/logger";
import { withMemoryCache } from "@/lib/memoryCache";
import { MedicineGuideItem, MedicineCardItem } from "@/types/medicineGuide";
import { resolveCanonicalMedicineSlug } from "@/data/medicineSlugAliases";

const MEDICINES_CACHE_TAG = "medicines-data";

/**
 * Maps a database Medicine record to a strongly-typed MedicineGuideItem.
 */
function formatMedicineFromDb(record: {
  slug: string;
  genericNameBn: string;
  genericNameEn: string;
  brandNamesBn: unknown;
  brandNamesEn: unknown;
  category: string;
  categoryNameBn: string;
  foodTimingBn?: string | null;
  therapeuticClassBn: string;
  therapeuticClassEn: string;
  availableFormsBn: unknown;
  prescriptionRequired: boolean;
  otcStatusBn: string;
  pregnancyCategory: string;
  pregnancyLactationSafetyBn: string;
  readTimeBn: string;
  publishedDate: string;
  lastUpdatedDate: string;
  blufAnswerBn: string;
  indicationsBn: unknown;
  dosageGuidelines: unknown;
  administrationRulesBn: unknown;
  missedDoseGuidanceBn: string;
  overdoseWarningBn: string;
  sideEffects: unknown;
  safetyWarningsBn: unknown;
  mandatoryMedicalWarningBn: string;
  contraindicationsBn: unknown;
  drugInteractionsBn: unknown;
  storageInstructionsBn: string;
  faqs: unknown;
  reviewerBn: string;
  reviewerRoleBn: string;
}): MedicineGuideItem {
  return {
    slug: record.slug,
    genericNameBn: record.genericNameBn,
    genericNameEn: record.genericNameEn,
    brandNamesBn: Array.isArray(record.brandNamesBn) ? (record.brandNamesBn as string[]) : [],
    brandNamesEn: Array.isArray(record.brandNamesEn) ? (record.brandNamesEn as string[]) : [],
    category: record.category as MedicineGuideItem["category"],
    categoryNameBn: record.categoryNameBn,
    foodTimingBn: record.foodTimingBn ?? undefined,
    therapeuticClassBn: record.therapeuticClassBn,
    therapeuticClassEn: record.therapeuticClassEn,
    availableFormsBn: Array.isArray(record.availableFormsBn)
      ? (record.availableFormsBn as string[])
      : [],
    prescriptionRequired: record.prescriptionRequired,
    otcStatusBn: record.otcStatusBn,
    pregnancyCategory: record.pregnancyCategory as MedicineGuideItem["pregnancyCategory"],
    pregnancyLactationSafetyBn: record.pregnancyLactationSafetyBn,
    readTimeBn: record.readTimeBn,
    publishedDate: record.publishedDate,
    lastUpdatedDate: record.lastUpdatedDate,
    blufAnswerBn: record.blufAnswerBn,
    indicationsBn: Array.isArray(record.indicationsBn) ? (record.indicationsBn as string[]) : [],
    dosageGuidelines: Array.isArray(record.dosageGuidelines)
      ? (record.dosageGuidelines as MedicineGuideItem["dosageGuidelines"])
      : [],
    administrationRulesBn: Array.isArray(record.administrationRulesBn)
      ? (record.administrationRulesBn as string[])
      : [],
    missedDoseGuidanceBn: record.missedDoseGuidanceBn,
    overdoseWarningBn: record.overdoseWarningBn,
    sideEffects: (record.sideEffects as MedicineGuideItem["sideEffects"]) || {
      commonBn: [],
      rareOrSevereBn: [],
    },
    safetyWarningsBn: Array.isArray(record.safetyWarningsBn)
      ? (record.safetyWarningsBn as string[])
      : [],
    mandatoryMedicalWarningBn: record.mandatoryMedicalWarningBn,
    contraindicationsBn: Array.isArray(record.contraindicationsBn)
      ? (record.contraindicationsBn as string[])
      : [],
    drugInteractionsBn: Array.isArray(record.drugInteractionsBn)
      ? (record.drugInteractionsBn as string[])
      : [],
    storageInstructionsBn: record.storageInstructionsBn,
    faqs: Array.isArray(record.faqs) ? (record.faqs as MedicineGuideItem["faqs"]) : [],
    reviewerBn: record.reviewerBn,
    reviewerRoleBn: record.reviewerRoleBn,
  };
}

/**
 * Helper to load local fallback medicines seed data if DB is temporarily unreachable.
 */
async function getFallbackSeedData(): Promise<MedicineGuideItem[]> {
  try {
    const json = await import("@/data/medicinesSeedData.json");
    return ((json.default || json) as MedicineGuideItem[]) || [];
  } catch {
    return [];
  }
}

/**
 * Internal cached helper for all active medicine slugs.
 * Uses in-memory cache to eliminate Vercel Data Cache writes (0 ISR writes).
 */
const fetchCachedMedicineSlugs = async (): Promise<string[]> =>
  withMemoryCache(
    "all-medicine-slugs-v2",
    async (): Promise<string[]> => {
      try {
        const records = await prisma.medicine.findMany({
          where: { isActive: true },
          select: { slug: true },
          orderBy: [{ order: "asc" }, { genericNameEn: "asc" }],
        });
        if (records.length > 0) {
          return records.map((r) => r.slug);
        }
      } catch (error) {
        logger.error("[MedicineActions] Failed to fetch medicine slugs from DB, using fallback:", error);
      }
      const fallback = await getFallbackSeedData();
      return fallback.map((m) => m.slug);
    },
    { tags: [MEDICINES_CACHE_TAG], ttlMs: 10 * 60 * 1000 }
  );

/**
 * Returns all active medicine slugs for SSG generateStaticParams().
 */
export async function getAllMedicineSlugsAction(): Promise<string[]> {
  return fetchCachedMedicineSlugs();
}

/**
 * Internal cached helper for sitemap entries.
 */
const fetchCachedMedicineSitemapEntries = async (): Promise<{ slug: string; lastUpdatedDate: string }[]> =>
  withMemoryCache(
    "all-medicine-sitemap-entries-v2",
    async (): Promise<{ slug: string; lastUpdatedDate: string }[]> => {
      try {
        const records = await prisma.medicine.findMany({
          where: { isActive: true },
          select: { slug: true, lastUpdatedDate: true },
          orderBy: [{ order: "asc" }, { genericNameEn: "asc" }],
        });
        if (records.length > 0) {
          return records;
        }
      } catch (error) {
        logger.error("[MedicineActions] Failed to fetch medicine sitemap entries from DB, using fallback:", error);
      }
      const fallback = await getFallbackSeedData();
      return fallback.map((m) => ({
        slug: m.slug,
        lastUpdatedDate: m.lastUpdatedDate,
      }));
    },
    { tags: [MEDICINES_CACHE_TAG], ttlMs: 10 * 60 * 1000 }
  );

/**
 * Returns lean sitemap entries for sitemap.xml.
 */
export async function getMedicineSitemapEntriesAction(): Promise<
  { slug: string; lastUpdatedDate: string }[]
> {
  return fetchCachedMedicineSitemapEntries();
}

const MEDICINE_FULL_SELECT_FIELDS = {
  slug: true,
  genericNameBn: true,
  genericNameEn: true,
  brandNamesBn: true,
  brandNamesEn: true,
  category: true,
  categoryNameBn: true,
  foodTimingBn: true,
  therapeuticClassBn: true,
  therapeuticClassEn: true,
  availableFormsBn: true,
  prescriptionRequired: true,
  otcStatusBn: true,
  pregnancyCategory: true,
  pregnancyLactationSafetyBn: true,
  readTimeBn: true,
  publishedDate: true,
  lastUpdatedDate: true,
  blufAnswerBn: true,
  indicationsBn: true,
  dosageGuidelines: true,
  administrationRulesBn: true,
  missedDoseGuidanceBn: true,
  overdoseWarningBn: true,
  sideEffects: true,
  safetyWarningsBn: true,
  mandatoryMedicalWarningBn: true,
  contraindicationsBn: true,
  drugInteractionsBn: true,
  storageInstructionsBn: true,
  faqs: true,
  reviewerBn: true,
  reviewerRoleBn: true,
} as const;

const MEDICINE_CARD_SELECT_FIELDS = {
  slug: true,
  genericNameBn: true,
  genericNameEn: true,
  brandNamesBn: true,
  brandNamesEn: true,
  category: true,
  categoryNameBn: true,
  foodTimingBn: true,
  therapeuticClassBn: true,
  therapeuticClassEn: true,
  prescriptionRequired: true,
  pregnancyCategory: true,
  readTimeBn: true,
  blufAnswerBn: true,
  indicationsBn: true,
} as const;

// Lean formatter for /medicines directory to avoid storing massive 1 MB clinical guidance in Vercel Data Cache & RSC
function formatMedicineCardFromDb(record: {
  slug: string;
  genericNameBn: string;
  genericNameEn: string;
  brandNamesBn: unknown;
  brandNamesEn: unknown;
  category: string;
  categoryNameBn: string;
  foodTimingBn?: string | null;
  therapeuticClassBn: string;
  therapeuticClassEn: string;
  prescriptionRequired: boolean;
  pregnancyCategory: string;
  readTimeBn: string;
  blufAnswerBn: string;
  indicationsBn: unknown;
}): MedicineCardItem {
  const rawBluf = record.blufAnswerBn || "";
  const trimmedBluf =
    rawBluf.length > 180 ? `${rawBluf.slice(0, 177).trimEnd()}...` : rawBluf;
  const rawIndications = Array.isArray(record.indicationsBn)
    ? (record.indicationsBn as string[])
    : [];

  return {
    slug: record.slug,
    genericNameBn: record.genericNameBn,
    genericNameEn: record.genericNameEn,
    brandNamesBn: Array.isArray(record.brandNamesBn) ? (record.brandNamesBn as string[]) : [],
    brandNamesEn: Array.isArray(record.brandNamesEn) ? (record.brandNamesEn as string[]) : [],
    category: record.category as MedicineGuideItem["category"],
    categoryNameBn: record.categoryNameBn,
    foodTimingBn: record.foodTimingBn ?? undefined,
    therapeuticClassBn: record.therapeuticClassBn,
    therapeuticClassEn: record.therapeuticClassEn,
    prescriptionRequired: record.prescriptionRequired,
    pregnancyCategory: record.pregnancyCategory as MedicineGuideItem["pregnancyCategory"],
    readTimeBn: record.readTimeBn,
    blufAnswerBn: trimmedBluf,
    indicationsBn: rawIndications.slice(0, 5),
  };
}

/**
 * Internal cached helper for all medicine items (lean card projection).
 * Uses in-memory cache to eliminate Vercel Data Cache writes.
 */
const fetchCachedAllMedicines = async (): Promise<MedicineCardItem[]> =>
  withMemoryCache(
    "all-medicines-cards-v4",
    async (): Promise<MedicineCardItem[]> => {
      try {
        const records = await prisma.medicine.findMany({
          where: { isActive: true },
          select: MEDICINE_CARD_SELECT_FIELDS,
          orderBy: [{ order: "asc" }, { genericNameEn: "asc" }],
        });
        if (records.length > 0) {
          return records.map(formatMedicineCardFromDb);
        }
      } catch (error) {
        logger.error("[MedicineActions] Failed to fetch all medicines from DB, using fallback:", error);
      }
      const fallback = await getFallbackSeedData();
      return fallback.map(formatMedicineCardFromDb);
    },
    { tags: [MEDICINES_CACHE_TAG], ttlMs: 10 * 60 * 1000 }
  );

/**
 * Returns all active medicine items formatted as lightweight card DTOs for the /medicines directory.
 */
export async function getAllMedicinesAction(): Promise<MedicineCardItem[]> {
  return fetchCachedAllMedicines();
}

/**
 * Internal cached helper for a single medicine guide by slug.
 */
const fetchCachedMedicineBySlug = async (targetSlug: string): Promise<MedicineGuideItem | null> =>
  withMemoryCache(
    `medicine-by-slug-v3-${targetSlug}`,
    async (): Promise<MedicineGuideItem | null> => {
      try {
        const record = await prisma.medicine.findUnique({
          where: { slug: targetSlug, isActive: true },
          select: MEDICINE_FULL_SELECT_FIELDS,
        });
        if (record) return formatMedicineFromDb(record);
      } catch (error) {
        logger.error(`[MedicineActions] Failed to fetch medicine by slug "${targetSlug}", checking fallback:`, error);
      }
      const fallback = await getFallbackSeedData();
      return fallback.find((m) => m.slug === targetSlug) ?? null;
    },
    { tags: [MEDICINES_CACHE_TAG], ttlMs: 10 * 60 * 1000 }
  );

/**
 * Returns a single medicine guide by its unique slug, resolving aliases if needed.
 */
export async function getMedicineBySlugAction(
  slug: string
): Promise<MedicineGuideItem | null> {
  const normalized = decodeURIComponent(slug).trim().toLowerCase();
  const direct = await fetchCachedMedicineBySlug(normalized);
  if (direct) return direct;

  const canonical = resolveCanonicalMedicineSlug(normalized);
  if (canonical && canonical !== normalized) {
    return fetchCachedMedicineBySlug(canonical);
  }
  return null;
}

/**
 * Internal cached helper for related medicine items (lean card projection).
 */
const fetchCachedRelatedMedicines = async (
  currentSlug: string,
  category?: string,
  count: number = 3
): Promise<MedicineCardItem[]> =>
  withMemoryCache(
    `related-medicines-v4-${currentSlug}-${category || "all"}-${count}`,
    async (): Promise<MedicineCardItem[]> => {
      try {
        const records = await prisma.medicine.findMany({
          where: {
            isActive: true,
            slug: { not: currentSlug },
            ...(category ? { category } : {}),
          },
          select: MEDICINE_CARD_SELECT_FIELDS,
          take: count,
          orderBy: [{ order: "asc" }, { genericNameEn: "asc" }],
        });

        if (records.length < count) {
          const needed = count - records.length;
          const existingSlugs = [currentSlug, ...records.map((r) => r.slug)];
          const fallbackRecords = await prisma.medicine.findMany({
            where: {
              isActive: true,
              slug: { notIn: existingSlugs },
            },
            select: MEDICINE_CARD_SELECT_FIELDS,
            take: needed,
            orderBy: [{ order: "asc" }, { genericNameEn: "asc" }],
          });
          records.push(...fallbackRecords);
        }

        if (records.length > 0) {
          return records.map(formatMedicineCardFromDb);
        }
      } catch (error) {
        logger.error("[MedicineActions] Failed to fetch related medicines:", error);
      }

      const fallback = await getFallbackSeedData();
      const related = fallback
        .filter((m) => m.slug !== currentSlug && (!category || m.category === category))
        .slice(0, count);
      if (related.length < count) {
        const needed = count - related.length;
        const existingSlugs = new Set([currentSlug, ...related.map((r) => r.slug)]);
        const remaining = fallback.filter((m) => !existingSlugs.has(m.slug)).slice(0, needed);
        related.push(...remaining);
      }
      return related.map(formatMedicineCardFromDb);
    },
    { tags: [MEDICINES_CACHE_TAG], ttlMs: 10 * 60 * 1000 }
  );

/**
 * Returns related medicine items, prioritizing the same category.
 */
export async function getRelatedMedicinesAction(
  currentSlug: string,
  category?: string,
  count: number = 3
): Promise<MedicineCardItem[]> {
  return fetchCachedRelatedMedicines(currentSlug, category, count);
}
