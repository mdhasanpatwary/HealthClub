"use server";

import { prisma, withDbRetry } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { assertAdminPermission } from "@/lib/session";
import { logger } from "@/lib/logger";
import { withMemoryCache, surgicallyRevalidateCache } from "@/lib/memoryCache";
import { cache } from "react";
import { BlogPost, BlogPostCardItem } from "@/types/blog";
import { BLOG_POSTS, BLOG_SLUG_ALIASES, getRelatedBlogPosts } from "@/data/blog/blogPosts";
import { PaginatedResult } from "@/types/pagination";
import { blogPostSchema } from "@/lib/validations/blog";
import { getPostFacilityMeta } from "@/app/(bn)/blog/utils/blogPagination";
import {
  mapStaticPostsToCards, mapSingleStaticPostToCard, mapDbRowToBlogPost,
  mapDbCardRowToItem, getBackupBlogPostBySlug, getAllBackupBlogSlugs, mergeDbAndBackupPost,
  BLOG_CARD_SELECT_FIELDS, BLOG_CARD_SEARCH_SELECT_FIELDS, BLOG_FULL_SELECT_FIELDS, BLOG_ADMIN_LIST_SELECT_FIELDS,
} from "./blogAdminMappers";
import { sortBlogPostsByFamousOrder } from "@/data/blog/famousBlogRanking";
import { notifyBlogUpdatedToIndexNow, submitUrlsToIndexNow, notifyBatchUrlsToIndexNow } from "@/lib/seo/indexNowHelper";
import { SITE_URL } from "@/lib/siteConfig";

const BLOG_POSTS_TAG = "blog-posts-data";
const BLOG_CARDS_TAG = "blog-cards-data";
const BLOG_CACHE_TTL_MS = process.env.NODE_ENV === "development" ? 0 : 10 * 60 * 1000;

async function verifyAdmin(): Promise<boolean> {
  return Boolean(await assertAdminPermission("manage_blogs"));
}

/**
 * Lightweight Card Querying for `/blog` Listing & Home Page.
 * Loads ONLY essential card projection columns via Prisma select.
 * Cached in-memory with TTL to eliminate Vercel Data Cache writes.
 */
export async function getAllBlogPostCardsAction(): Promise<BlogPostCardItem[]> {
  return withMemoryCache(
    "all-blog-post-cards-v5",
    async (): Promise<BlogPostCardItem[]> => {
      try {
        const posts = await withDbRetry(() =>
          prisma.blogPost.findMany({
            select: BLOG_CARD_SELECT_FIELDS,
            orderBy: { publishedDate: "desc" },
          })
        );

        if (posts && posts.length > 0) {
          const dbSlugs = new Set(posts.map((p) => p.slug));
          const staticMissing = mapStaticPostsToCards().filter((c) => !dbSlugs.has(c.slug));
          const cards: BlogPostCardItem[] = [...posts.map(mapDbCardRowToItem), ...staticMissing];
          return sortBlogPostsByFamousOrder(cards);
        }

        return sortBlogPostsByFamousOrder(mapStaticPostsToCards());
      } catch (err) {
        logger.error("Error in getAllBlogPostCardsAction:", err);
        return sortBlogPostsByFamousOrder(mapStaticPostsToCards());
      }
    },
    { ttlMs: BLOG_CACHE_TTL_MS, tags: [BLOG_POSTS_TAG, BLOG_CARDS_TAG] }
  );
}

/**
 * Edge manifest query for `/api/blog-cards` including lightweight `tags` & `metaKeywords`
 * so client-side blog search can index English, Bengali, Banglish, and derived search tokens
 * without embedding large rich-text bodies or increasing `/blog` RSC payload.
 */
export async function getBlogCardsSearchManifestAction(): Promise<BlogPostCardItem[]> {
  return withMemoryCache(
    "blog-cards-search-manifest-v1",
    async (): Promise<BlogPostCardItem[]> => {
      try {
        const posts = await withDbRetry(() =>
          prisma.blogPost.findMany({
            select: BLOG_CARD_SEARCH_SELECT_FIELDS,
            orderBy: { publishedDate: "desc" },
          })
        );

        if (posts && posts.length > 0) {
          const dbSlugs = new Set(posts.map((p) => p.slug));
          const staticMissing = mapStaticPostsToCards().filter((c) => !dbSlugs.has(c.slug));
          const cards: BlogPostCardItem[] = [...posts.map(mapDbCardRowToItem), ...staticMissing];
          return sortBlogPostsByFamousOrder(cards);
        }

        return sortBlogPostsByFamousOrder(mapStaticPostsToCards());
      } catch (err) {
        logger.error("Error in getBlogCardsSearchManifestAction:", err);
        return sortBlogPostsByFamousOrder(mapStaticPostsToCards());
      }
    },
    { ttlMs: BLOG_CACHE_TTL_MS, tags: [BLOG_POSTS_TAG, BLOG_CARDS_TAG] }
  );
}

/**
 * Fetch all slugs for SSG generateStaticParams.
 */
export async function getAllBlogSlugsAction(): Promise<string[]> {
  return withMemoryCache(
    "all-blog-slugs-v3",
    async (): Promise<string[]> => {
      try {
        const posts = await withDbRetry(() =>
          prisma.blogPost.findMany({
            select: { slug: true },
            orderBy: { publishedDate: "desc" },
          })
        );
        if (posts && posts.length > 0) {
          const dbSlugs = new Set(posts.map((p) => p.slug));
          const staticMissingSlugs = BLOG_POSTS.map((p) => p.slug).filter((s) => !dbSlugs.has(s));
          const backupMissingSlugs = getAllBackupBlogSlugs().filter((s) => !dbSlugs.has(s));
          return [...posts.map((p) => p.slug), ...staticMissingSlugs, ...backupMissingSlugs];
        }
        return Array.from(new Set([...BLOG_POSTS.map((p) => p.slug), ...getAllBackupBlogSlugs()]));
      } catch (err) {
        logger.error("Error in getAllBlogSlugsAction:", err);
        return Array.from(new Set([...BLOG_POSTS.map((p) => p.slug), ...getAllBackupBlogSlugs()]));
      }
    },
    { ttlMs: BLOG_CACHE_TTL_MS, tags: [BLOG_POSTS_TAG] }
  );
}

const fetchDbBlogPostBySlug = (normalizedSlug: string) =>
  withMemoryCache(
    `single-blog-post-by-slug-v4-${normalizedSlug}`,
    async (): Promise<BlogPost | null> => {
      try {
        const dbPost = await withDbRetry(() =>
          prisma.blogPost.findUnique({
            where: { slug: normalizedSlug },
            select: BLOG_FULL_SELECT_FIELDS,
          })
        );

        if (dbPost) {
          return mapDbRowToBlogPost(dbPost);
        }
      } catch (err) {
        logger.error(`Error fetching blog post by slug from DB: ${normalizedSlug}`, err);
      }

      return null;
    },
    { ttlMs: BLOG_CACHE_TTL_MS, tags: [BLOG_POSTS_TAG, `blog-post-${normalizedSlug}`] }
  );

/**
 * Fetch full blog post by slug from database (with static fallback).
 * Memoized with React cache to eliminate duplicate queries between
 * generateMetadata and the page component during the same render pass.
 */
const getCachedBlogPostBySlug = cache(
  async (slug: string): Promise<BlogPost | null> => {
    const raw = decodeURIComponent(slug).toLowerCase().trim();
    const normalized = raw.replace(/^[—–\s-]+|[—–\s-]+$/g, "");

    const targetSlug =
      BLOG_SLUG_ALIASES[normalized] || BLOG_SLUG_ALIASES[raw] || normalized;

    const dbPost = await fetchDbBlogPostBySlug(targetSlug);
    const backupPost =
      getBackupBlogPostBySlug(targetSlug) ||
      getBackupBlogPostBySlug(normalized) ||
      getBackupBlogPostBySlug(raw);

    if (dbPost) {
      return backupPost ? mergeDbAndBackupPost(dbPost, backupPost) : dbPost;
    }

    if (backupPost) return backupPost;

    return (
      BLOG_POSTS.find(
        (a) =>
          a.slug.toLowerCase().trim() === targetSlug ||
          a.slug.toLowerCase().trim() === normalized ||
          a.slug.toLowerCase().trim() === raw
      ) || null
    );
  }
);

export async function getBlogPostBySlugAction(slug: string): Promise<BlogPost | null> {
  return getCachedBlogPostBySlug(slug);
}

/**
 * Direct reader for all full blog posts for admin panel.
 * Pure async function without unstable_cache to avoid storing 7.6+ MB in Vercel Data Cache (saves ~950 Read Units per invocation).
 */
export async function getAllBlogPostsAction(): Promise<BlogPost[]> {
  try {
    const dbPosts = await withDbRetry(() =>
      prisma.blogPost.findMany({
        select: BLOG_FULL_SELECT_FIELDS,
        orderBy: { publishedDate: "desc" },
      })
    );
    if (dbPosts && dbPosts.length > 0) {
      return sortBlogPostsByFamousOrder(dbPosts.map(mapDbRowToBlogPost));
    }
    return sortBlogPostsByFamousOrder(BLOG_POSTS);
  } catch (err) {
    logger.error("Error in getAllBlogPostsAction:", err);
    return sortBlogPostsByFamousOrder(BLOG_POSTS);
  }
}

/**
 * Lightweight helper to fetch 3 related blog post cards for an individual blog page.
 * Avoids pulling the entire 190+ card array (~380 KB) on every single blog post view,
 * reducing Vercel Data Cache reads from ~48 Read Units down to ~1 Unit per post.
 */
export async function getRelatedBlogPostCardsAction(
  currentSlug: string,
  category: string,
  relatedSlugs?: string[],
  limit = 3
): Promise<BlogPostCardItem[]> {
  try {
    const allCards = await getAllBlogPostCardsAction();
    if (allCards && allCards.length > 0) {
      const candidates: BlogPostCardItem[] = [];
      const seen = new Set<string>([currentSlug]);

      // 1. Curated relatedSlugs (DB + static unified in cached cards, resolving aliases)
      if (relatedSlugs && relatedSlugs.length > 0) {
        for (const rawSlug of relatedSlugs) {
          const normSlug = rawSlug.toLowerCase().trim();
          const resolvedSlug = BLOG_SLUG_ALIASES[normSlug] || normSlug;
          if (!seen.has(resolvedSlug)) {
            const match =
              allCards.find((c) => c.slug === resolvedSlug) ||
              allCards.find((c) => c.slug === normSlug);
            if (match) {
              candidates.push(match);
              seen.add(match.slug);
              seen.add(resolvedSlug);
              if (candidates.length >= limit) return candidates;
            }
          }
        }
      }

      // 2. Same category posts
      for (const card of allCards) {
        if (!seen.has(card.slug) && card.category === category) {
          candidates.push(card);
          seen.add(card.slug);
          if (candidates.length >= limit) return candidates;
        }
      }

      // 3. Fallback to other high-ranking cards if needed
      for (const card of allCards) {
        if (!seen.has(card.slug)) {
          candidates.push(card);
          seen.add(card.slug);
          if (candidates.length >= limit) return candidates;
        }
      }

      if (candidates.length > 0) return candidates;
    }
  } catch (err) {
    logger.warn("Error resolving related cards from cached cards action:", err);
  }

  // 4. Static fallback
  const staticRelated = getRelatedBlogPosts(currentSlug, limit);
  return staticRelated.map(mapSingleStaticPostToCard);
}

export interface GetPaginatedBlogsAdminParams {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: string;
}

/**
 * Admin paginated, searched, and filtered list of blog posts.
 */
export async function getPaginatedBlogPostsAdminAction(
  params: GetPaginatedBlogsAdminParams
): Promise<PaginatedResult<BlogPost>> {
  const page = Math.max(1, params.page || 1);
  const pageSize = Math.max(1, Math.min(100, params.pageSize || 10));
  const search = params.search?.trim() || "";
  const category = params.category?.trim() || "all";

  try {
    const where: Prisma.BlogPostWhereInput = {};
    if (category !== "all") {
      where.category = category;
    }
    if (search) {
      where.OR = [
        { titleBn: { contains: search, mode: "insensitive" } },
        { titleEn: { contains: search, mode: "insensitive" } },
        { excerptBn: { contains: search, mode: "insensitive" } },
        { excerptEn: { contains: search, mode: "insensitive" } },
        { slug: { contains: search, mode: "insensitive" } },
      ];
    }

    const [totalItems, dbPosts] = await withDbRetry(() =>
      Promise.all([
        prisma.blogPost.count({ where }),
        prisma.blogPost.findMany({
          where,
          select: BLOG_ADMIN_LIST_SELECT_FIELDS,
          orderBy: { publishedDate: "desc" },
          skip: (page - 1) * pageSize,
          take: pageSize,
        }),
      ])
    );

    if (totalItems > 0) {
      return {
        data: dbPosts.map(mapDbRowToBlogPost),
        totalItems,
        totalPages: Math.ceil(totalItems / pageSize) || 1,
        currentPage: page,
        pageSize,
      };
    }
  } catch (err) {
    logger.warn("DB error in getPaginatedBlogPostsAdminAction, falling back to static:", err);
  }

  // Fallback to static articles if DB is empty or fails
  const lowerSearch = search.toLowerCase();
  let filtered = BLOG_POSTS;
  if (category !== "all") {
    filtered = filtered.filter((a) => a.category === category);
  }
  if (lowerSearch) {
    filtered = filtered.filter(
      (a) =>
        a.titleBn.toLowerCase().includes(lowerSearch) ||
        a.titleEn.toLowerCase().includes(lowerSearch) ||
        a.excerptBn.toLowerCase().includes(lowerSearch) ||
        a.excerptEn.toLowerCase().includes(lowerSearch) ||
        a.slug.toLowerCase().includes(lowerSearch) ||
        a.tags?.some((t) => t.toLowerCase().includes(lowerSearch))
    );
  }
  const totalItems = filtered.length;
  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  const start = (page - 1) * pageSize;
  const paginatedData = filtered.slice(start, start + pageSize);

  return {
    data: paginatedData,
    totalItems,
    totalPages,
    currentPage: page,
    pageSize,
  };
}

function bustBlogCaches(slug?: string) {
  surgicallyRevalidateCache({
    tags: [
      BLOG_POSTS_TAG,
      BLOG_CARDS_TAG,
      "admin-stats",
      ...(slug && slug !== "all" ? [`blog-post-${slug}`] : []),
    ],
    paths: [
      "/blog",
      "/api/blog-cards",
      ...(slug && slug !== "all" ? [`/blog/${slug}`] : []),
    ],
  });
}

/**
 * Create or update a blog post directly in PostgreSQL database.
 */
export async function saveBlogPostAction(data: unknown) {
  try {
    const isAuthorized = await verifyAdmin();
    if (!isAuthorized) {
      return { success: false, error: "অননুমোদিত অ্যাক্সেস। আপনার ব্লগ সম্পাদনার অনুমতি নেই।" };
    }

    const validationResult = blogPostSchema.safeParse(data);
    if (!validationResult.success) {
      const firstIssue = validationResult.error.issues[0]?.message || "ইনপুট ডাটা সঠিক নয়";
      return { success: false, error: firstIssue };
    }

    const post = validationResult.data as BlogPost;
    const slugKey = post.slug.toLowerCase().trim();

    const facilityMeta = getPostFacilityMeta(post);
    const hospitalCount = post.hospitals?.length ?? 0;
    const facilityCount = facilityMeta.count;
    const facilityLabelBn = facilityMeta.labelBn;
    const facilityLabelEn = facilityMeta.labelEn;

    const rowData = {
      slug: slugKey,
      titleBn: post.titleBn,
      titleEn: post.titleEn,
      excerptBn: post.excerptBn,
      excerptEn: post.excerptEn,
      category: post.category,
      categoryNameBn: post.categoryNameBn || "",
      categoryNameEn: post.categoryNameEn || "",
      publishedDate: post.publishedDate || new Date().toISOString().split("T")[0],
      modifiedDate: new Date().toISOString().split("T")[0],
      readTimeBn: post.readTimeBn,
      readTimeEn: post.readTimeEn,
      coverImage: post.coverImage,
      coverImageAlt: post.coverImageAlt || post.titleBn,
      author: JSON.parse(JSON.stringify(post.author)),
      hospitalCount,
      facilityCount,
      facilityLabelBn,
      facilityLabelEn,
      keyHighlightsBn: post.keyHighlightsBn ? JSON.parse(JSON.stringify(post.keyHighlightsBn)) : null,
      introParagraphsBn: post.introParagraphsBn ? JSON.parse(JSON.stringify(post.introParagraphsBn)) : null,
      diagnosticComparisonTable: post.diagnosticComparisonTable
        ? JSON.parse(JSON.stringify(post.diagnosticComparisonTable))
        : null,
      diagnosticCenters: post.diagnosticCenters ? JSON.parse(JSON.stringify(post.diagnosticCenters)) : null,
      diagnosticTestPricingBn: post.diagnosticTestPricingBn
        ? JSON.parse(JSON.stringify(post.diagnosticTestPricingBn))
        : null,
      bookingGuideBn: post.bookingGuideBn ? JSON.parse(JSON.stringify(post.bookingGuideBn)) : null,
      selectionGuideBn: post.selectionGuideBn ? JSON.parse(JSON.stringify(post.selectionGuideBn)) : null,
      faqs: post.faqs ? JSON.parse(JSON.stringify(post.faqs)) : null,
      relatedSlugs: post.relatedSlugs ? JSON.parse(JSON.stringify(post.relatedSlugs)) : null,
      metaKeywords: post.metaKeywords ? JSON.parse(JSON.stringify(post.metaKeywords)) : null,
      tags: post.tags ? JSON.parse(JSON.stringify(post.tags)) : null,
    };

    await prisma.blogPost.upsert({
      where: { slug: slugKey },
      update: rowData,
      create: rowData,
    });

    bustBlogCaches(post.slug);

    // Immediately ping search engines (Bing, Yandex, IndexNow network)
    notifyBlogUpdatedToIndexNow(post.slug).catch((indexNowErr) => {
      logger.error(`IndexNow ping failed for blog ${post.slug}:`, indexNowErr);
    });

    return { success: true };
  } catch (err: unknown) {
    logger.error("Error saving blog post:", err);
    return { success: false, error: "ব্লগ পোস্ট সংরক্ষণ করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Delete a blog post by slug from database.
 */
export async function deleteBlogPostAction(slug: string) {
  try {
    const isAuthorized = await verifyAdmin();
    if (!isAuthorized) {
      return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
    }

    const normalizedSlug = decodeURIComponent(slug).toLowerCase().trim();

    try {
      await prisma.blogPost.delete({
        where: { slug: normalizedSlug },
      });
    } catch (dbErr) {
      logger.warn(`Could not delete from DB table blog_posts: ${normalizedSlug}`, dbErr);
    }

    bustBlogCaches(normalizedSlug);

    // Immediately notify search engines of removal and directory updates
    submitUrlsToIndexNow([
      `${SITE_URL}/blog/${normalizedSlug}`,
      `${SITE_URL}/blog`,
      `${SITE_URL}/sitemap.xml`,
    ]).catch((indexNowErr) => {
      logger.error(`IndexNow ping failed on blog delete for ${normalizedSlug}:`, indexNowErr);
    });

    return { success: true };
  } catch (err: unknown) {
    logger.error(`Error deleting blog post ${slug}:`, err);
    return { success: false, error: "ব্লগ পোস্ট মুছে ফেলতে সমস্যা হয়েছে।" };
  }
}

/**
 * Manually trigger IndexNow search engine ping for an individual blog post or all blogs.
 */
export async function pingIndexNowForBlogAction(slug?: string) {
  try {
    const isAuthorized = await verifyAdmin();
    if (!isAuthorized) {
      return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
    }

    if (slug) {
      const res = await notifyBlogUpdatedToIndexNow(slug);
      return { success: res.success, submittedCount: res.submittedCount, results: res.results, error: res.error };
    }

    // Ping all published articles
    const posts = await getAllBlogPostCardsAction();
    const urls = [
      `${SITE_URL}/`,
      `${SITE_URL}/blog`,
      `${SITE_URL}/sitemap.xml`,
      ...posts.map((p) => `${SITE_URL}/blog/${encodeURIComponent(p.slug)}`),
    ];

    const result = await notifyBatchUrlsToIndexNow(urls);
    return { success: result.success, submittedCount: result.submittedCount, results: result.results, error: result.error };
  } catch (err: unknown) {
    logger.error("Error running IndexNow ping action:", err);
    return { success: false, error: "IndexNow সিঙ্ক ব্যর্থ হয়েছে।" };
  }
}

/**
 * Surgically revalidate all public blog caches (/blog, /api/blog-cards, tags).
 */
export async function revalidateBlogCacheAction(): Promise<{ success: boolean; error?: string }> {
  try {
    const isAuthorized = await verifyAdmin();
    if (!isAuthorized) {
      return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
    }

    bustBlogCaches("all");
    return { success: true };
  } catch (err: unknown) {
    logger.error("Error revalidating blog cache:", err);
    return { success: false, error: "ব্লগ ক্যাশ রিভ্যালিডেট করতে সমস্যা হয়েছে।" };
  }
}

