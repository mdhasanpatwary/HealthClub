"use server";

import { withMemoryCache } from "@/lib/memoryCache";
import { prisma } from "@/lib/prisma";
import { BlogPostCardItem } from "@/types/blog";
import { getAllBlogPostCardsAction } from "@/app/actions/blogAdminActions";
import {
  BLOG_SLUG_TO_DEPARTMENT_MAP,
  getDepartmentPillarPost,
} from "@/data/blog/departmentBlogMapping";
import { logger } from "@/lib/logger";

const DOCTORS_TAG = "doctors";
const BLOG_POSTS_TAG = "blog_posts";

/**
 * Fetch top related clinical and diagnostic articles for a doctor profile page.
 * Uses in-memory caching for sub-millisecond RSC lookup.
 */
export async function getRelatedArticlesForDoctorAction(
  department?: string,
  specialty?: string,
  limit = 3
): Promise<BlogPostCardItem[]> {
  const normalizedDept = (department || "medicine").trim().toLowerCase();
  const normalizedSpec = (specialty || "").trim().toLowerCase();
  const cacheKey = `doctor-related-articles-${normalizedDept}-${normalizedSpec}-${limit}`;

  return withMemoryCache(
    cacheKey,
    async (): Promise<BlogPostCardItem[]> => {
      try {
        const allCards = await getAllBlogPostCardsAction();
        if (!allCards || allCards.length === 0) return [];

        const selected: BlogPostCardItem[] = [];
        const seenSlugs = new Set<string>();

        // 1. Direct pillar guide for this department (Pillar Post)
        const pillarGuide = getDepartmentPillarPost(normalizedDept);
        if (pillarGuide?.slug) {
          const pillarCard = allCards.find((c) => c.slug === pillarGuide.slug);
          if (pillarCard) {
            selected.push(pillarCard);
            seenSlugs.add(pillarCard.slug);
          }
        }

        // 2. High-relevance department mapped articles (clinical disease + diagnostic guides)
        for (const card of allCards) {
          if (selected.length >= limit) break;
          if (seenSlugs.has(card.slug)) continue;

          const mappedDept = BLOG_SLUG_TO_DEPARTMENT_MAP[card.slug];
          if (mappedDept === normalizedDept) {
            selected.push(card);
            seenSlugs.add(card.slug);
          }
        }

        // 3. Category match (e.g. cardiology-guide, orthopedic-guide, etc.)
        if (selected.length < limit) {
          const deptCategoryPrefix = normalizedDept.replace(/-guide$/, "");
          for (const card of allCards) {
            if (selected.length >= limit) break;
            if (seenSlugs.has(card.slug)) continue;

            const cardCategory = card.category.toLowerCase();
            const matchesSpecialty = Boolean(
              normalizedSpec &&
                (card.titleBn.toLowerCase().includes(normalizedSpec) ||
                  card.titleEn?.toLowerCase().includes(normalizedSpec))
            );
            if (
              cardCategory.includes(deptCategoryPrefix) ||
              card.titleBn.toLowerCase().includes(deptCategoryPrefix) ||
              matchesSpecialty
            ) {
              selected.push(card);
              seenSlugs.add(card.slug);
            }
          }
        }

        // 4. Fallback: High authority general medicine/doctor guides if not enough found
        if (selected.length < limit) {
          for (const card of allCards) {
            if (selected.length >= limit) break;
            if (seenSlugs.has(card.slug)) continue;

            selected.push(card);
            seenSlugs.add(card.slug);
          }
        }

        return selected.slice(0, limit);
      } catch (err) {
        logger.error("Error fetching related articles for doctor:", err);
        return [];
      }
    },
    { ttlMs: 15 * 60 * 1000, tags: [BLOG_POSTS_TAG, DOCTORS_TAG] }
  );
}

/**
 * Returns total count of active doctors in a department for category callouts.
 */
export async function getDepartmentDoctorCountAction(department?: string): Promise<number> {
  if (!department || department === "all" || department === "other") return 0;
  const normalizedDept = department.trim().toLowerCase();
  const cacheKey = `dept-doc-count-${normalizedDept}`;

  return withMemoryCache(
    cacheKey,
    async (): Promise<number> => {
      try {
        if (!prisma?.doctor) return 0;
        const count = await prisma.doctor.count({
          where: {
            department: normalizedDept,
            isActive: true,
          },
        });
        return count;
      } catch (err) {
        logger.error("Error counting doctors in department:", err);
        return 0;
      }
    },
    { ttlMs: 15 * 60 * 1000, tags: [DOCTORS_TAG] }
  );
}
