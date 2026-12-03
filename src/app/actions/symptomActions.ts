"use server";

import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/logger";
import { updateTag, revalidatePath } from "next/cache";
import { withMemoryCache, invalidateMemoryCacheByTag } from "@/lib/memoryCache";
import { SymptomItem, SYMPTOMS_DATA, getSymptomBySlug } from "@/data/symptomsData";
import { SYMPTOMS_EN_MAP } from "@/data/symptoms/symptomsEnMap";
import { hasAdminPermission } from "@/lib/permissions";

const SYMPTOMS_CACHE_TAG = "symptoms-data";

/**
 * Format a raw database Symptom record into a strongly-typed SymptomItem.
 */
function formatSymptomFromDb(record: {
  id: string;
  slug: string;
  titleBn: string;
  titleEn: string;
  popularQueryBn: string;
  queryAliases: unknown;
  bodyPartBn: string;
  bodyPartCategory: string;
  blufAnswerBn: string;
  specialtySlug: string;
  specialtyNameBn: string;
  specialtyNameEn: string;
  alternativeSpecialtySlug: string | null;
  alternativeSpecialtyNameBn: string | null;
  possibleCausesBn: unknown;
  initialActionsBn: unknown;
  redFlagsBn: unknown;
  emergencyActionTextBn: string;
  relatedTests: unknown;
  faqs: unknown;
}): SymptomItem {
  const staticItem = getSymptomBySlug(record.slug);
  const enOverlay = SYMPTOMS_EN_MAP[record.slug] ?? staticItem;
  return {
    id: record.id,
    slug: record.slug,
    guideSlug: staticItem?.guideSlug,
    titleBn: record.titleBn,
    titleEn: record.titleEn,
    popularQueryBn: record.popularQueryBn,
    queryAliases: Array.isArray(record.queryAliases)
      ? (record.queryAliases as string[])
      : [],
    bodyPartBn: record.bodyPartBn,
    bodyPartCategory: record.bodyPartCategory as SymptomItem["bodyPartCategory"],
    blufAnswerBn: record.blufAnswerBn,
    specialtySlug: record.specialtySlug,
    specialtyNameBn: record.specialtyNameBn,
    specialtyNameEn: record.specialtyNameEn,
    alternativeSpecialtySlug: record.alternativeSpecialtySlug || undefined,
    alternativeSpecialtyNameBn: record.alternativeSpecialtyNameBn || undefined,
    possibleCausesBn: Array.isArray(record.possibleCausesBn)
      ? (record.possibleCausesBn as string[])
      : [],
    initialActionsBn: Array.isArray(record.initialActionsBn)
      ? (record.initialActionsBn as string[])
      : [],
    redFlagsBn: Array.isArray(record.redFlagsBn)
      ? (record.redFlagsBn as string[])
      : [],
    emergencyActionTextBn: record.emergencyActionTextBn,
    blufAnswerEn: enOverlay?.blufAnswerEn,
    possibleCausesEn: enOverlay?.possibleCausesEn,
    initialActionsEn: enOverlay?.initialActionsEn,
    redFlagsEn: enOverlay?.redFlagsEn,
    emergencyActionTextEn: enOverlay?.emergencyActionTextEn,
    relatedTests: Array.isArray(record.relatedTests)
      ? (record.relatedTests as SymptomItem["relatedTests"])
      : [],
    faqs: Array.isArray(record.faqs)
      ? (record.faqs as SymptomItem["faqs"])
      : [],
  };
}

const SYMPTOM_CARD_SELECT_FIELDS = {
  id: true,
  slug: true,
  titleBn: true,
  titleEn: true,
  popularQueryBn: true,
  queryAliases: true,
  bodyPartBn: true,
  bodyPartCategory: true,
  blufAnswerBn: true,
  specialtySlug: true,
  specialtyNameBn: true,
  specialtyNameEn: true,
  alternativeSpecialtySlug: true,
  alternativeSpecialtyNameBn: true,
  possibleCausesBn: true,
} as const;

const SYMPTOM_FULL_SELECT_FIELDS = {
  id: true,
  slug: true,
  titleBn: true,
  titleEn: true,
  popularQueryBn: true,
  queryAliases: true,
  bodyPartBn: true,
  bodyPartCategory: true,
  blufAnswerBn: true,
  specialtySlug: true,
  specialtyNameBn: true,
  specialtyNameEn: true,
  alternativeSpecialtySlug: true,
  alternativeSpecialtyNameBn: true,
  possibleCausesBn: true,
  initialActionsBn: true,
  redFlagsBn: true,
  emergencyActionTextBn: true,
  relatedTests: true,
  faqs: true,
} as const;

function formatSymptomCardFromDb(record: {
  id: string;
  slug: string;
  titleBn: string;
  titleEn: string;
  popularQueryBn: string;
  queryAliases: unknown;
  bodyPartBn: string;
  bodyPartCategory: string;
  blufAnswerBn: string;
  specialtySlug: string;
  specialtyNameBn: string;
  specialtyNameEn: string;
  alternativeSpecialtySlug: string | null;
  alternativeSpecialtyNameBn: string | null;
  possibleCausesBn: unknown;
}): SymptomItem {
  const staticItem = getSymptomBySlug(record.slug);
  return {
    id: record.id,
    slug: record.slug,
    guideSlug: staticItem?.guideSlug,
    titleBn: record.titleBn,
    titleEn: record.titleEn,
    popularQueryBn: record.popularQueryBn,
    queryAliases: Array.isArray(record.queryAliases) ? (record.queryAliases as string[]) : [],
    bodyPartBn: record.bodyPartBn,
    bodyPartCategory: record.bodyPartCategory as SymptomItem["bodyPartCategory"],
    blufAnswerBn: record.blufAnswerBn,
    specialtySlug: record.specialtySlug,
    specialtyNameBn: record.specialtyNameBn,
    specialtyNameEn: record.specialtyNameEn,
    alternativeSpecialtySlug: record.alternativeSpecialtySlug || undefined,
    alternativeSpecialtyNameBn: record.alternativeSpecialtyNameBn || undefined,
    possibleCausesBn: Array.isArray(record.possibleCausesBn) ? (record.possibleCausesBn as string[]) : [],
    initialActionsBn: staticItem?.initialActionsBn || [],
    redFlagsBn: staticItem?.redFlagsBn || [],
    emergencyActionTextBn: staticItem?.emergencyActionTextBn || "",
    relatedTests: staticItem?.relatedTests || [],
    faqs: staticItem?.faqs || [],
  };
}

/**
 * Cached getter: loads all active symptoms from database with fallback to seed data.
 * Uses in-memory cache to eliminate Vercel Data Cache writes (0 ISR writes).
 */
const getCachedAllSymptoms = async (): Promise<SymptomItem[]> =>
  withMemoryCache(
    "all-symptoms-data",
    async (): Promise<SymptomItem[]> => {
      try {
        const records = await prisma.symptom.findMany({
          where: { isActive: true },
          select: SYMPTOM_CARD_SELECT_FIELDS,
          orderBy: { order: "asc" },
        });

        if (records && records.length > 0) {
          const dbMap = new Map(records.map((r) => [r.slug, formatSymptomCardFromDb(r)]));
          // Keep canonical order from SYMPTOMS_DATA, overridden by DB if present
          const merged = SYMPTOMS_DATA.map((staticItem) => dbMap.get(staticItem.slug) || staticItem);
          // Include any additional DB items not in static
          for (const [slug, item] of dbMap.entries()) {
            if (!SYMPTOMS_DATA.some((s) => s.slug === slug)) {
              merged.push(item);
            }
          }
          return merged;
        }

        logger.warn("[symptomActions] No symptoms found in database. Using seed fallback.");
        return SYMPTOMS_DATA;
      } catch (error) {
        logger.error("[symptomActions] Database error fetching symptoms, using seed fallback:", error);
        return SYMPTOMS_DATA;
      }
    },
    { tags: [SYMPTOMS_CACHE_TAG], ttlMs: 10 * 60 * 1000 }
  );

/**
 * Public action: get all active symptoms.
 */
export async function getAllSymptomsAction(): Promise<SymptomItem[]> {
  return getCachedAllSymptoms();
}

/**
 * Public action: get symptoms matching a given department / specialty slug.
 */
export async function getSymptomsByDepartmentAction(
  departmentSlug: string
): Promise<SymptomItem[]> {
  const all = await getCachedAllSymptoms();
  const normalized = departmentSlug.toLowerCase().trim();
  return all.filter(
    (s) =>
      s.specialtySlug.toLowerCase() === normalized ||
      s.alternativeSpecialtySlug?.toLowerCase() === normalized
  );
}

/**
 * Public action: get single symptom by slug.
 */
export async function getSymptomBySlugAction(slug: string): Promise<SymptomItem | null> {
  const normalizedSlug = slug.toLowerCase().trim();

  return withMemoryCache(
    `symptom-slug-${normalizedSlug}`,
    async (): Promise<SymptomItem | null> => {
      try {
        const record = await prisma.symptom.findUnique({
          where: { slug: normalizedSlug },
          select: SYMPTOM_FULL_SELECT_FIELDS,
        });

        if (record) {
          return formatSymptomFromDb(record);
        }

        const fallback = getSymptomBySlug(normalizedSlug);
        return fallback || null;
      } catch (error) {
        logger.error(`[symptomActions] Error fetching symptom by slug: ${normalizedSlug}`, error);
        const fallback = getSymptomBySlug(normalizedSlug);
        return fallback || null;
      }
    },
    { tags: [SYMPTOMS_CACHE_TAG], ttlMs: 10 * 60 * 1000 }
  );
}

/**
 * Public action: get symptoms by category.
 */
export async function getSymptomsByCategoryAction(category: string): Promise<SymptomItem[]> {
  if (category === "all") {
    return getAllSymptomsAction();
  }

  return withMemoryCache(
    `symptoms-category-${category}`,
    async (): Promise<SymptomItem[]> => {
      try {
        const records = await prisma.symptom.findMany({
          where: {
            isActive: true,
            bodyPartCategory: category,
          },
          select: SYMPTOM_CARD_SELECT_FIELDS,
          orderBy: { order: "asc" },
        });

        if (records && records.length > 0) {
          return records.map(formatSymptomCardFromDb);
        }

        return SYMPTOMS_DATA.filter((item) => item.bodyPartCategory === category);
      } catch (error) {
        logger.error(`[symptomActions] Error fetching symptoms by category: ${category}`, error);
        return SYMPTOMS_DATA.filter((item) => item.bodyPartCategory === category);
      }
    },
    { tags: [SYMPTOMS_CACHE_TAG], ttlMs: 10 * 60 * 1000 }
  );
}

/**
 * Admin action: create or update a symptom in the database.
 */
export async function upsertSymptomAction(symptom: SymptomItem): Promise<{
  success: boolean;
  message: string;
}> {
  try {
    const { getSessionUser } = await import("@/lib/session");
    const session = await getSessionUser();
    if (!session || session.role !== "admin") {
      return { success: false, message: "অননুমোদিত অ্যাক্সেস।" };
    }

    const role = session.adminRole || "super_admin";
    if (!hasAdminPermission(role, "manage_blogs")) {
      return { success: false, message: "আপনার এই পরিবর্তন করার অনুমতি নেই।" };
    }

    const slug = symptom.slug.toLowerCase().trim();

    await prisma.symptom.upsert({
      where: { slug },
      update: {
        titleBn: symptom.titleBn,
        titleEn: symptom.titleEn,
        popularQueryBn: symptom.popularQueryBn,
        queryAliases: symptom.queryAliases,
        bodyPartBn: symptom.bodyPartBn,
        bodyPartCategory: symptom.bodyPartCategory,
        blufAnswerBn: symptom.blufAnswerBn,
        specialtySlug: symptom.specialtySlug,
        specialtyNameBn: symptom.specialtyNameBn,
        specialtyNameEn: symptom.specialtyNameEn,
        alternativeSpecialtySlug: symptom.alternativeSpecialtySlug || null,
        alternativeSpecialtyNameBn: symptom.alternativeSpecialtyNameBn || null,
        possibleCausesBn: symptom.possibleCausesBn,
        initialActionsBn: symptom.initialActionsBn,
        redFlagsBn: symptom.redFlagsBn,
        emergencyActionTextBn: symptom.emergencyActionTextBn,
        relatedTests: symptom.relatedTests as never,
        faqs: symptom.faqs as never,
        isActive: true,
      },
      create: {
        id: symptom.id || undefined,
        slug,
        titleBn: symptom.titleBn,
        titleEn: symptom.titleEn,
        popularQueryBn: symptom.popularQueryBn,
        queryAliases: symptom.queryAliases,
        bodyPartBn: symptom.bodyPartBn,
        bodyPartCategory: symptom.bodyPartCategory,
        blufAnswerBn: symptom.blufAnswerBn,
        specialtySlug: symptom.specialtySlug,
        specialtyNameBn: symptom.specialtyNameBn,
        specialtyNameEn: symptom.specialtyNameEn,
        alternativeSpecialtySlug: symptom.alternativeSpecialtySlug || null,
        alternativeSpecialtyNameBn: symptom.alternativeSpecialtyNameBn || null,
        possibleCausesBn: symptom.possibleCausesBn,
        initialActionsBn: symptom.initialActionsBn,
        redFlagsBn: symptom.redFlagsBn,
        emergencyActionTextBn: symptom.emergencyActionTextBn,
        relatedTests: symptom.relatedTests as never,
        faqs: symptom.faqs as never,
        isActive: true,
      },
    });

    invalidateMemoryCacheByTag(SYMPTOMS_CACHE_TAG);
    updateTag(SYMPTOMS_CACHE_TAG);
    revalidatePath("/symptoms");

    return { success: true, message: "শারীরিক লক্ষণ ডাটা সফলভাবে সংরক্ষিত হয়েছে।" };
  } catch (error) {
    logger.error("[symptomActions] Failed to upsert symptom:", error);
    return { success: false, message: "ডাটাবেজে সংরক্ষণ করতে ব্যর্থ হয়েছে।" };
  }
}
