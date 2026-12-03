import "server-only";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/logger";
import { withMemoryCache } from "@/lib/memoryCache";
import { MedicineGuideItem, MedicineCardItem } from "@/types/medicineGuide";
import { resolveCanonicalMedicineSlug } from "@/data/medicineSlugAliases";

const MEDICINES_CACHE_TAG = "medicines-data";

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
  blufAnswerEn?: string | null;
  indicationsBn: unknown;
  indicationsEn?: unknown;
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
    blufAnswerEn: record.blufAnswerEn ?? undefined,
    indicationsBn: Array.isArray(record.indicationsBn) ? (record.indicationsBn as string[]) : [],
    indicationsEn: Array.isArray(record.indicationsEn) ? (record.indicationsEn as string[]) : undefined,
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

let cachedSeedMap: Map<string, MedicineGuideItem> | null = null;

async function getFallbackSeedData(): Promise<MedicineGuideItem[]> {
  try {
    const json = await import("@/data/medicinesSeedData.json");
    return ((json.default || json) as MedicineGuideItem[]) || [];
  } catch {
    return [];
  }
}

async function getSeedMedicineBySlug(slug: string): Promise<MedicineGuideItem | undefined> {
  if (!cachedSeedMap) {
    const list = await getFallbackSeedData();
    cachedSeedMap = new Map(list.map((m) => [m.slug, m]));
  }
  return cachedSeedMap.get(slug);
}

/**
 * Enriches a DB medicine record with static English clinical fields when DB JSON/columns
 * have not yet been synced after a deploy (zero-downtime fallback).
 */
function mergeEnglishClinicalFields(
  dbItem: MedicineGuideItem,
  seedItem?: MedicineGuideItem
): MedicineGuideItem {
  if (!seedItem) return dbItem;

  const hasDosageEn = dbItem.dosageGuidelines.some((d) => Boolean(d.targetGroupEn));
  const hasSideEffectsEn = Boolean(dbItem.sideEffects?.commonEn?.length);
  const hasFaqsEn = dbItem.faqs.some((f) => Boolean(f.questionEn && f.answerEn));

  return {
    ...dbItem,
    blufAnswerEn: dbItem.blufAnswerEn || seedItem.blufAnswerEn,
    indicationsEn:
      dbItem.indicationsEn && dbItem.indicationsEn.length > 0
        ? dbItem.indicationsEn
        : seedItem.indicationsEn,
    dosageGuidelines: hasDosageEn ? dbItem.dosageGuidelines : seedItem.dosageGuidelines,
    sideEffects: hasSideEffectsEn ? dbItem.sideEffects : seedItem.sideEffects,
    faqs: hasFaqsEn ? dbItem.faqs : seedItem.faqs,
  };
}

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
        logger.error("[MedicineDAL] Failed to fetch medicine slugs from DB, using fallback:", error);
      }
      const fallback = await getFallbackSeedData();
      return fallback.map((m) => m.slug);
    },
    { tags: [MEDICINES_CACHE_TAG], ttlMs: 10 * 60 * 1000 }
  );

export async function getAllMedicineSlugs(): Promise<string[]> {
  return fetchCachedMedicineSlugs();
}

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
        logger.error("[MedicineDAL] Failed to fetch medicine sitemap entries from DB, using fallback:", error);
      }
      const fallback = await getFallbackSeedData();
      return fallback.map((m) => ({
        slug: m.slug,
        lastUpdatedDate: m.lastUpdatedDate,
      }));
    },
    { tags: [MEDICINES_CACHE_TAG], ttlMs: 10 * 60 * 1000 }
  );

export async function getMedicineSitemapEntries(): Promise<
  { slug: string; lastUpdatedDate: string }[]
> {
  return fetchCachedMedicineSitemapEntries();
}

const MEDICINE_SAFE_SELECT_FIELDS = {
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

const MEDICINE_FULL_SELECT_FIELDS = {
  ...MEDICINE_SAFE_SELECT_FIELDS,
  blufAnswerEn: true,
  indicationsEn: true,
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
  return {
    slug: record.slug,
    genericNameBn: record.genericNameBn,
    genericNameEn: record.genericNameEn,
    brandNamesBn: Array.isArray(record.brandNamesBn) ? (record.brandNamesBn as string[]) : [],
    brandNamesEn: Array.isArray(record.brandNamesEn) ? (record.brandNamesEn as string[]) : [],
    category: record.category as MedicineCardItem["category"],
    categoryNameBn: record.categoryNameBn,
    foodTimingBn: record.foodTimingBn ?? undefined,
    therapeuticClassBn: record.therapeuticClassBn,
    therapeuticClassEn: record.therapeuticClassEn,
    prescriptionRequired: record.prescriptionRequired,
    pregnancyCategory: record.pregnancyCategory as MedicineCardItem["pregnancyCategory"],
    readTimeBn: record.readTimeBn,
    blufAnswerBn: record.blufAnswerBn,
    indicationsBn: Array.isArray(record.indicationsBn) ? (record.indicationsBn as string[]) : [],
  };
}

const fetchCachedAllMedicines = async (): Promise<MedicineCardItem[]> =>
  withMemoryCache(
    "all-medicine-cards-v3",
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
        logger.error("[MedicineDAL] Failed to fetch medicine cards from DB, using fallback:", error);
      }
      const fallback = await getFallbackSeedData();
      return fallback.map(formatMedicineCardFromDb);
    },
    { tags: [MEDICINES_CACHE_TAG], ttlMs: 10 * 60 * 1000 }
  );

export async function getAllMedicines(): Promise<MedicineCardItem[]> {
  return fetchCachedAllMedicines();
}

const fetchCachedMedicineBySlug = async (targetSlug: string): Promise<MedicineGuideItem | null> =>
  withMemoryCache(
    `medicine-by-slug-v4-${targetSlug}`,
    async (): Promise<MedicineGuideItem | null> => {
      const seedItem = await getSeedMedicineBySlug(targetSlug);
      try {
        const record = await prisma.medicine.findUnique({
          where: { slug: targetSlug, isActive: true },
          select: MEDICINE_FULL_SELECT_FIELDS,
        });
        if (record) return mergeEnglishClinicalFields(formatMedicineFromDb(record), seedItem);
      } catch {
        // Fallback safely to legacy columns if remote DB schema has not run ALTER TABLE yet
        try {
          const legacyRecord = await prisma.medicine.findUnique({
            where: { slug: targetSlug, isActive: true },
            select: MEDICINE_SAFE_SELECT_FIELDS,
          });
          if (legacyRecord) {
            return mergeEnglishClinicalFields(formatMedicineFromDb(legacyRecord), seedItem);
          }
        } catch (innerErr) {
          logger.error(`[MedicineDAL] Failed to fetch medicine by slug "${targetSlug}", checking fallback:`, innerErr);
        }
      }
      return seedItem ?? null;
    },
    { tags: [MEDICINES_CACHE_TAG], ttlMs: 10 * 60 * 1000 }
  );

export async function getMedicineBySlug(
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
        logger.error("[MedicineDAL] Failed to fetch related medicines:", error);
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

export async function getRelatedMedicines(
  currentSlug: string,
  category?: string,
  count: number = 3
): Promise<MedicineCardItem[]> {
  return fetchCachedRelatedMedicines(currentSlug, category, count);
}
