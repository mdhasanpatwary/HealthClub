"use server";

import { prisma, withDbRetry } from "@/lib/prisma";
import { Prisma } from "@/generated/client/client";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { unstable_cache, updateTag, revalidatePath } from "next/cache";
import { cache } from "react";
import { BlogPost, BlogPostCardItem } from "@/types/blog";
import { BLOG_POSTS, BLOG_SLUG_ALIASES, getRelatedBlogPosts } from "@/data/blog/blogPosts";
import { PaginatedResult } from "@/types/pagination";
import { hasAdminPermission } from "@/lib/permissions";
import { blogPostSchema } from "@/lib/validations/blog";
import { getPostFacilityMeta } from "@/app/blog/utils/blogPagination";

const BLOG_POSTS_TAG = "blog-posts-data";
const BLOG_CARDS_TAG = "blog-cards-data";

async function verifyAdmin(): Promise<boolean> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") return false;
  const role = session.adminRole || "super_admin";
  return hasAdminPermission(role, "manage_blogs");
}

import {
  mapStaticPostsToCards,
  mapSingleStaticPostToCard,
  mapDbRowToBlogPost,
  mapDbCardRowToItem,
  BLOG_CARD_SELECT_FIELDS,
} from "./blogAdminMappers";
import { sortBlogPostsByFamousOrder } from "@/data/blog/famousBlogRanking";
import {
  notifyBlogUpdatedToIndexNow,
  submitUrlsToIndexNow,
  notifyBatchUrlsToIndexNow,
} from "@/lib/seo/indexNowHelper";
import { SITE_URL } from "@/lib/siteConfig";

/**
 * Lightweight Card Querying for `/blog` Listing & Home Page.
 * Loads ONLY essential card projection columns via Prisma select.
 */
export const getAllBlogPostCardsAction = unstable_cache(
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
  ["all-blog-post-cards-v4"],
  { revalidate: false, tags: [BLOG_POSTS_TAG, BLOG_CARDS_TAG] }
);

/**
 * Fetch all slugs for SSG generateStaticParams.
 */
export const getAllBlogSlugsAction = unstable_cache(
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
        return [...posts.map((p) => p.slug), ...staticMissingSlugs];
      }
      return BLOG_POSTS.map((p) => p.slug);
    } catch (err) {
      logger.error("Error in getAllBlogSlugsAction:", err);
      return BLOG_POSTS.map((p) => p.slug);
    }
  },
  ["all-blog-slugs-v2"],
  { revalidate: false, tags: [BLOG_POSTS_TAG] }
);

const fetchDbBlogPostBySlug = unstable_cache(
  async (normalizedSlug: string): Promise<BlogPost | null> => {
    try {
      const dbPost = await withDbRetry(() =>
        prisma.blogPost.findUnique({
          where: { slug: normalizedSlug },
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
  ["single-blog-post-by-slug-v2"],
  { revalidate: false, tags: [BLOG_POSTS_TAG] }
);

/**
 * Fetch full blog post by slug from database (with static fallback).
 * Memoized with React cache to eliminate duplicate queries between
 * generateMetadata and the page component during the same render pass.
 */
export const getBlogPostBySlugAction = cache(
  async (slug: string): Promise<BlogPost | null> => {
    const raw = decodeURIComponent(slug).toLowerCase().trim();
    const normalized = raw.replace(/^[—–\s-]+|[—–\s-]+$/g, "");

    const targetSlug =
      BLOG_SLUG_ALIASES[normalized] || BLOG_SLUG_ALIASES[raw] || normalized;

    const dbPost = await fetchDbBlogPostBySlug(targetSlug);
    if (dbPost) {
      return dbPost;
    }

    if (raw !== normalized && targetSlug === normalized) {
      const rawDbPost = await fetchDbBlogPostBySlug(raw);
      if (rawDbPost) {
        return rawDbPost;
      }
    }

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

/**
 * Direct reader for all full blog posts for admin panel.
 * Pure async function without unstable_cache to avoid storing 7.6+ MB in Vercel Data Cache (saves ~950 Read Units per invocation).
 */
export async function getAllBlogPostsAction(): Promise<BlogPost[]> {
  try {
    const dbPosts = await withDbRetry(() =>
      prisma.blogPost.findMany({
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
    // 1. If curated relatedSlugs provided, query strictly those slugs
    if (relatedSlugs && relatedSlugs.length > 0) {
      const dbCurated = await withDbRetry(() =>
        prisma.blogPost.findMany({
          where: {
            slug: { in: relatedSlugs },
            NOT: { slug: currentSlug },
          },
          select: BLOG_CARD_SELECT_FIELDS,
          take: limit,
        })
      );
      if (dbCurated && dbCurated.length > 0) {
        return dbCurated.map(mapDbCardRowToItem);
      }
    }

    // 2. Query same category posts
    const sameCategory = await withDbRetry(() =>
      prisma.blogPost.findMany({
        where: {
          category,
          NOT: { slug: currentSlug },
        },
        select: BLOG_CARD_SELECT_FIELDS,
        take: limit,
        orderBy: { publishedDate: "desc" },
      })
    );
    if (sameCategory && sameCategory.length > 0) {
      return sameCategory.map(mapDbCardRowToItem);
    }
  } catch (err) {
    logger.warn("Error fetching related blog post cards from DB, falling back to static:", err);
  }

  // 3. Static fallback: map static related posts to cards without reading DB or Data Cache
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
      contentPayload: JSON.parse(JSON.stringify(post)),
    };

    await prisma.blogPost.upsert({
      where: { slug: slugKey },
      update: rowData,
      create: rowData,
    });

    updateTag(BLOG_POSTS_TAG);
    updateTag(BLOG_CARDS_TAG);
    updateTag("admin-stats");
    revalidatePath("/blog");
    revalidatePath(`/blog/${post.slug}`);
    revalidatePath("/admin/blogs");
    // Removed: revalidatePath("/") and revalidatePath("/sitemap.xml") — homepage is force-static
    // and sitemap uses tag-based cache; these were causing unnecessary ISR reads.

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

    updateTag(BLOG_POSTS_TAG);
    updateTag(BLOG_CARDS_TAG);
    updateTag("admin-stats");
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/admin/blogs");
    // Removed: revalidatePath("/") and revalidatePath("/sitemap.xml") — unnecessary ISR reads.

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
      const result = await notifyBlogUpdatedToIndexNow(slug);
      return {
        success: result.success,
        submittedCount: result.submittedCount,
        results: result.results,
        error: result.error,
      };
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
    return {
      success: result.success,
      submittedCount: result.submittedCount,
      results: result.results,
      error: result.error,
    };
  } catch (err: unknown) {
    logger.error("Error running IndexNow ping action:", err);
    return { success: false, error: "IndexNow সিঙ্ক ব্যর্থ হয়েছে।" };
  }
}
