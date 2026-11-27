"use server";

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { updateTag, revalidatePath } from "next/cache";
import { withMemoryCache, invalidateMemoryCacheByTag } from "@/lib/memoryCache";
import { HealthTipArticle, HEALTH_TIPS_ARTICLES } from "@/data/healthTipsData";
import { PaginatedResult } from "@/types/pagination";
import { hasAdminPermission } from "@/lib/permissions";

const HEALTH_TIPS_TAG = "health-tips-data";
const ARTICLES_SETTING_KEY = "health_tips_articles";
const DELETED_SLUGS_SETTING_KEY = "health_tips_deleted_slugs";

const isBuild =
  process.env.NEXT_PHASE === "phase-production-build" ||
  process.env.npm_lifecycle_event === "build" ||
  Boolean(process.env.NEXT_IS_BUILD) ||
  (typeof process !== "undefined" &&
    process.argv?.some((arg) => typeof arg === "string" && arg.includes("build")));
const DB_TIMEOUT_MS = isBuild ? 25_000 : 3_000;

async function verifyAdmin(): Promise<boolean> {
  const session = await getSessionUser();
  return Boolean(
    session &&
      session.role === "admin" &&
      hasAdminPermission(session.adminRole || "super_admin", "manage_health_tips")
  );
}

async function getDeletedSlugs(): Promise<string[]> {
  return withMemoryCache(
    "health-tips-deleted-slugs-cache",
    async () => {
      try {
        const timeout = new Promise<null>((_, rej) => setTimeout(() => rej(new Error("Timeout")), DB_TIMEOUT_MS));
        const query = prisma.systemSetting.findUnique({ where: { key: DELETED_SLUGS_SETTING_KEY }, select: { value: true } });
        const setting = await Promise.race([query, timeout]).catch(() => null);
        if (!setting?.value) return [];
        const parsed = JSON.parse(setting.value);
        return Array.isArray(parsed) ? parsed : [];
      } catch (err) {
        logger.error("Failed to parse health tips deleted slugs:", err);
        return [];
      }
    },
    { ttlMs: 10 * 60 * 1000, tags: [HEALTH_TIPS_TAG] }
  );
}

async function markSlugAsDeleted(slug: string): Promise<void> {
  try {
    const current = await getDeletedSlugs();
    if (!current.includes(slug)) {
      const updated = [...current, slug];
      await prisma.systemSetting.upsert({
        where: { key: DELETED_SLUGS_SETTING_KEY },
        create: { key: DELETED_SLUGS_SETTING_KEY, value: JSON.stringify(updated) },
        update: { value: JSON.stringify(updated) },
      });
      invalidateMemoryCacheByTag(HEALTH_TIPS_TAG);
    }
  } catch (err) {
    logger.error(`Failed to mark slug as deleted: ${slug}`, err);
  }
}

async function unmarkSlugAsDeleted(slug: string): Promise<void> {
  try {
    const current = await getDeletedSlugs();
    if (current.includes(slug)) {
      const updated = current.filter((s) => s !== slug);
      await prisma.systemSetting.upsert({
        where: { key: DELETED_SLUGS_SETTING_KEY },
        create: { key: DELETED_SLUGS_SETTING_KEY, value: JSON.stringify(updated) },
        update: { value: JSON.stringify(updated) },
      });
      invalidateMemoryCacheByTag(HEALTH_TIPS_TAG);
    }
  } catch (err) {
    logger.error(`Failed to unmark slug as deleted: ${slug}`, err);
  }
}

export interface GetPaginatedHealthTipsAdminParams {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: string;
}

export async function getPaginatedHealthTipsAdminAction(
  params?: GetPaginatedHealthTipsAdminParams
): Promise<PaginatedResult<HealthTipArticle>> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin" || !hasAdminPermission(session.adminRole || "super_admin", "manage_health_tips")) {
    return {
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: params?.pageSize || 10,
    };
  }

  const allArticles = await getAllHealthTipsAction();
  const page = Math.max(1, params?.page || 1);
  const pageSize = Math.max(1, params?.pageSize || 10);
  const search = params?.search?.trim().toLowerCase();
  const category = params?.category;

  let filtered = allArticles;
  if (category && category !== "all") {
    filtered = filtered.filter((a) => a.category === category);
  }
  if (search) {
    filtered = filtered.filter(
      (a) =>
        a.titleBn.toLowerCase().includes(search) ||
        a.titleEn.toLowerCase().includes(search) ||
        a.excerptBn.toLowerCase().includes(search) ||
        a.excerptEn.toLowerCase().includes(search) ||
        a.categoryNameBn.toLowerCase().includes(search) ||
        a.category.toLowerCase().includes(search)
    );
  }

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const startIndex = (page - 1) * pageSize;
  const data = filtered.slice(startIndex, startIndex + pageSize);

  return {
    data,
    totalItems,
    totalPages,
    currentPage: page,
    pageSize,
  };
}

/**
 * Fetch all health tips articles from system_settings.
 * Cached via Next.js ISR tags.
 */
export const getAllHealthTipsAction = async (): Promise<HealthTipArticle[]> =>
  withMemoryCache(
    "all-health-tips-articles-v4",
    async (): Promise<HealthTipArticle[]> => {
    try {
      if (!prisma?.systemSetting) {
        return HEALTH_TIPS_ARTICLES;
      }

      const setting = await Promise.race([
        prisma.systemSetting.findUnique({
          where: { key: ARTICLES_SETTING_KEY },
          select: { value: true },
        }),
        new Promise<null>((_, reject) =>
          setTimeout(() => reject(new Error("Health tips DB timeout")), DB_TIMEOUT_MS)
        ),
      ]).catch((err) => {
        logger.warn(
          "Health tips DB fetch timed out or failed, falling back to static:",
          err instanceof Error ? err.message : err
        );
        return null;
      });

      if (!setting?.value) {
        const deletedSlugs = await getDeletedSlugs();
        const initialArticles = deletedSlugs.length > 0
          ? HEALTH_TIPS_ARTICLES.filter((a) => !deletedSlugs.includes(a.slug))
          : HEALTH_TIPS_ARTICLES;

        await prisma.systemSetting
          .upsert({
            where: { key: ARTICLES_SETTING_KEY },
            create: {
              key: ARTICLES_SETTING_KEY,
              value: JSON.stringify(initialArticles),
            },
            update: { value: JSON.stringify(initialArticles) },
          })
          .catch(() => {});
        return initialArticles;
      }

      const dbArticles = JSON.parse(setting.value);
      if (Array.isArray(dbArticles)) {
        const deletedSlugs = await getDeletedSlugs();
        const dbSlugs = new Set(dbArticles.map((a: HealthTipArticle) => a.slug));
        const missingBaseArticles = HEALTH_TIPS_ARTICLES.filter(
          (base) => !dbSlugs.has(base.slug) && !deletedSlugs.includes(base.slug)
        );

        if (missingBaseArticles.length > 0) {
          const merged = [...dbArticles, ...missingBaseArticles];
          prisma.systemSetting
            .update({
              where: { key: ARTICLES_SETTING_KEY },
              data: { value: JSON.stringify(merged) },
            })
            .catch(() => {});
          return merged;
        }

        return dbArticles;
      }

      return HEALTH_TIPS_ARTICLES;
    } catch (err) {
      logger.error("Error in getAllHealthTipsAction:", err);
      return HEALTH_TIPS_ARTICLES;
    }
  },
  { ttlMs: 10 * 60 * 1000, tags: [HEALTH_TIPS_TAG] }
);

/**
 * Fetch a single article by slug.
 */
export async function getHealthTipBySlugAction(
  slug: string
): Promise<HealthTipArticle | null> {
  const articles = await getAllHealthTipsAction();
  const article = articles.find((a) => a.slug === slug);
  if (article) return article;

  // Fallback to static base articles if not explicitly marked deleted
  const deletedSlugs = await getDeletedSlugs();
  if (deletedSlugs.includes(slug)) return null;

  return HEALTH_TIPS_ARTICLES.find((a) => a.slug === slug) || null;
}

/**
 * Create or update a health tip article.
 */
export async function saveHealthTipAction(article: HealthTipArticle) {
  try {
    if (!await verifyAdmin()) return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
    const articles = await getAllHealthTipsAction();
    const existingIndex = articles.findIndex((a) => a.slug === article.slug);
    let updatedList: HealthTipArticle[];

    if (existingIndex >= 0) {
      updatedList = [...articles];
      updatedList[existingIndex] = article;
    } else {
      updatedList = [article, ...articles];
    }

    await prisma.systemSetting.upsert({
      where: { key: ARTICLES_SETTING_KEY },
      create: {
        key: ARTICLES_SETTING_KEY,
        value: JSON.stringify(updatedList),
      },
      update: { value: JSON.stringify(updatedList) },
    });

    // If re-creating or editing an article that was previously recorded as deleted, unmark it
    await unmarkSlugAsDeleted(article.slug);

    invalidateMemoryCacheByTag(HEALTH_TIPS_TAG);
    invalidateMemoryCacheByTag("admin-stats");
    updateTag(HEALTH_TIPS_TAG);
    updateTag("admin-stats");
    revalidatePath("/health-tips");
    revalidatePath(`/health-tips/${article.slug}`);
    return { success: true };
  } catch (err: unknown) {
    logger.error("Error saving health tip article:", err);
    return { success: false, error: "স্বাস্থ্য টিপস সংরক্ষণ করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Delete a health tip article by slug.
 */
export async function deleteHealthTipAction(slug: string) {
  try {
    if (!await verifyAdmin()) return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
    const articles = await getAllHealthTipsAction();
    const updatedList = articles.filter((a) => a.slug !== slug);

    await prisma.systemSetting.upsert({
      where: { key: ARTICLES_SETTING_KEY },
      create: {
        key: ARTICLES_SETTING_KEY,
        value: JSON.stringify(updatedList),
      },
      update: { value: JSON.stringify(updatedList) },
    });

    // Permanently record deleted slug so it won't be resurrected
    await markSlugAsDeleted(slug);

    invalidateMemoryCacheByTag(HEALTH_TIPS_TAG);
    invalidateMemoryCacheByTag("admin-stats");
    updateTag(HEALTH_TIPS_TAG);
    updateTag("admin-stats");
    revalidatePath("/health-tips");
    revalidatePath(`/health-tips/${slug}`);
    return { success: true };
  } catch (err: unknown) {
    logger.error("Error deleting health tip article:", err);
    return { success: false, error: "স্বাস্থ্য টিপস মুছে ফেলতে সমস্যা হয়েছে।" };
  }
}

/**
 * Sync / Reset database articles to include all base health guides.
 * Retains custom articles and skips explicitly deleted base articles unless resetDeleted is true.
 */
export async function syncHealthTipsWithDatabaseAction(options?: { resetDeleted?: boolean }) {
  try {
    if (!await verifyAdmin()) return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };

    let deletedSlugs: string[] = [];
    if (!options?.resetDeleted) {
      deletedSlugs = await getDeletedSlugs();
    } else {
      await prisma.systemSetting.upsert({
        where: { key: DELETED_SLUGS_SETTING_KEY },
        create: { key: DELETED_SLUGS_SETTING_KEY, value: "[]" },
        update: { value: "[]" },
      }).catch(() => {});
    }

    const currentArticles = await getAllHealthTipsAction();
    const dbMap = new Map(currentArticles.map((a) => [a.slug, a]));

    // Include base articles that have not been explicitly deleted
    const updatedArticles: HealthTipArticle[] = [];
    for (const base of HEALTH_TIPS_ARTICLES) {
      if (!deletedSlugs.includes(base.slug)) {
        updatedArticles.push(dbMap.get(base.slug) || base);
      }
    }

    // Retain custom admin articles not in base
    for (const current of currentArticles) {
      if (
        !HEALTH_TIPS_ARTICLES.some((b) => b.slug === current.slug) &&
        !updatedArticles.some((u) => u.slug === current.slug)
      ) {
        updatedArticles.push(current);
      }
    }

    await prisma.systemSetting.upsert({
      where: { key: ARTICLES_SETTING_KEY },
      create: {
        key: ARTICLES_SETTING_KEY,
        value: JSON.stringify(updatedArticles),
      },
      update: { value: JSON.stringify(updatedArticles) },
    });

    invalidateMemoryCacheByTag(HEALTH_TIPS_TAG);
    invalidateMemoryCacheByTag("admin-stats");
    updateTag(HEALTH_TIPS_TAG);
    updateTag("admin-stats");
    revalidatePath("/health-tips");
    return { success: true, count: updatedArticles.length };
  } catch (err: unknown) {
    logger.error("Error syncing health tips with database:", err);
    return { success: false, error: "স্বাস্থ্য টিপস ডাটাবেজের সাথে সিঙ্ক করতে সমস্যা হয়েছে।" };
  }
}

export interface ArticleReactionStats {
  helpful: number;
  notHelpful: number;
}

const REACTIONS_SETTING_KEY = "health_tips_reactions";

/**
 * Fetch reader reaction counts for a health tip article.
 */
export async function getArticleReactionsAction(
  slug: string
): Promise<ArticleReactionStats> {
  try {
    if (!prisma?.systemSetting) {
      return { helpful: 0, notHelpful: 0 };
    }

    const setting = await prisma.systemSetting.findUnique({
      where: { key: REACTIONS_SETTING_KEY },
      select: { value: true },
    });

    if (!setting?.value) {
      return { helpful: 0, notHelpful: 0 };
    }

    const reactionsMap: Record<string, ArticleReactionStats> = JSON.parse(
      setting.value
    );
    const stats = reactionsMap[slug];

    return {
      helpful: Math.max(0, stats?.helpful || 0),
      notHelpful: Math.max(0, stats?.notHelpful || 0),
    };
  } catch (err) {
    logger.error("Error fetching article reactions:", err);
    return { helpful: 0, notHelpful: 0 };
  }
}

/**
 * Submit or update a reader feedback reaction for an article.
 */
export async function submitArticleReactionAction(
  slug: string,
  reaction: "helpful" | "not_helpful",
  previousReaction?: "helpful" | "not_helpful" | null
): Promise<{ success: boolean; stats?: ArticleReactionStats; error?: string }> {
  try {
    if (!prisma?.systemSetting) {
      return { success: false, error: "ডাটাবেজ সংযোগ পাওয়া যায়নি।" };
    }

    const updatedStats = await prisma.$transaction(async (tx) => {
      // Ensure row exists so FOR UPDATE row lock can be acquired
      await tx.$executeRaw`
        INSERT INTO "system_settings" ("key", "value", "updated_at")
        VALUES (${REACTIONS_SETTING_KEY}, '{}', NOW())
        ON CONFLICT ("key") DO NOTHING
      `;

      // Acquire exclusive row lock
      const rows = await tx.$queryRaw<Array<{ key: string; value: string }>>`
        SELECT "key", "value" FROM "system_settings" WHERE "key" = ${REACTIONS_SETTING_KEY} FOR UPDATE
      `;

      let reactionsMap: Record<string, ArticleReactionStats> = {};
      if (rows.length > 0 && rows[0].value) {
        try {
          reactionsMap = JSON.parse(rows[0].value);
        } catch {
          reactionsMap = {};
        }
      }

      const currentStats: ArticleReactionStats = reactionsMap[slug] || {
        helpful: 0,
        notHelpful: 0,
      };

      // Revert previous reaction if user is switching
      if (previousReaction === "helpful") {
        currentStats.helpful = Math.max(0, currentStats.helpful - 1);
      } else if (previousReaction === "not_helpful") {
        currentStats.notHelpful = Math.max(0, currentStats.notHelpful - 1);
      }

      // Apply new reaction
      if (reaction === "helpful") {
        currentStats.helpful += 1;
      } else if (reaction === "not_helpful") {
        currentStats.notHelpful += 1;
      }

      reactionsMap[slug] = currentStats;

      await tx.systemSetting.update({
        where: { key: REACTIONS_SETTING_KEY },
        data: {
          value: JSON.stringify(reactionsMap),
        },
      });

      return {
        helpful: currentStats.helpful,
        notHelpful: currentStats.notHelpful,
      };
    });

    return {
      success: true,
      stats: updatedStats,
    };
  } catch (err: unknown) {
    logger.error("Error saving article reaction:", err);
    return { success: false, error: "মতামত সংরক্ষণ করতে সমস্যা হয়েছে।" };
  }
}
