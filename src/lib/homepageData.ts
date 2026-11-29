import "server-only";
import { withMemoryCache } from "@/lib/memoryCache";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/logger";
import type { Partner } from "@/services/db";
import type { BlogPostCardItem } from "@/types/blog";
import { PARTNER_CARD_SELECT_FIELDS, formatPartner } from "@/lib/partnerFormat";
import {
  BLOG_CARD_SELECT_FIELDS,
  mapDbCardRowToItem,
  mapStaticPostsToCards,
} from "@/app/actions/blogAdminMappers";
import { FAMOUS_BLOG_SLUGS_ORDER, sortBlogPostsByFamousOrder } from "@/data/blog/famousBlogRanking";

/**
 * Fetches all 4 homepage stat counts in a single raw SQL query.
 * Cached in-memory with TTL to eliminate Vercel Data Cache writes (0 ISR writes).
 */
export const getHomepageStats = async () =>
  withMemoryCache(
    "homepage-stats",
    async () => {
      try {
        const result = await prisma.$queryRaw<
          Array<{
            member_count: bigint;
            founding_count: bigint;
            hospital_count: bigint;
            diagnostic_count: bigint;
            pharmacy_count: bigint;
            doctor_count: bigint;
            blood_donor_count: bigint;
            ambulance_count: bigint;
          }>
        >`
          SELECT
            (SELECT COUNT(*) FROM members WHERE status = 'active') AS member_count,
            (SELECT COUNT(*) FROM members WHERE tier IN ('founding', 'free')) AS founding_count,
            (SELECT COUNT(*) FROM partners WHERE category = 'hospital') AS hospital_count,
            (SELECT COUNT(*) FROM partners WHERE category = 'diagnostic') AS diagnostic_count,
            (SELECT COUNT(*) FROM partners WHERE category = 'pharmacy') AS pharmacy_count,
            (SELECT COUNT(*) FROM doctors WHERE is_active = true) AS doctor_count,
            (SELECT COUNT(*) FROM blood_donors WHERE status = 'approved') AS blood_donor_count,
            (SELECT COUNT(*) FROM ambulance_services WHERE status = 'approved') AS ambulance_count
        `;

        const row = result[0];
        return {
          memberCount: Number(row?.member_count ?? 0),
          foundingCount: Number(row?.founding_count ?? 0),
          hospitalCount: Number(row?.hospital_count ?? 0),
          diagnosticCount: Number(row?.diagnostic_count ?? 0),
          pharmacyCount: Number(row?.pharmacy_count ?? 0),
          doctorCount: Number(row?.doctor_count ?? 0),
          bloodDonorCount: Number(row?.blood_donor_count ?? 0),
          ambulanceCount: Number(row?.ambulance_count ?? 0),
        };
      } catch (error) {
        logger.error("Error fetching homepage stats:", error);
        return {
          memberCount: 0,
          foundingCount: 0,
          hospitalCount: 0,
          diagnosticCount: 0,
          pharmacyCount: 0,
          doctorCount: 0,
          bloodDonorCount: 0,
          ambulanceCount: 0,
        };
      }
    },
    { ttlMs: 5 * 60 * 1000, tags: ["homepage-stats", "partners", "emergency-data", "doctors"] }
  );

/**
 * Fetches partners for the homepage preview section.
 * Cached in-memory with TTL (0 ISR writes).
 */
export const getHomepagePartners = async (limit: number = 6): Promise<Partner[]> =>
  withMemoryCache(
    `homepage-partners-${limit}`,
    async () => {
      try {
        const data = await prisma.partner.findMany({
          orderBy: { createdAt: "desc" },
          take: limit,
          select: PARTNER_CARD_SELECT_FIELDS,
        });

        return data.map(formatPartner);
      } catch (error) {
        logger.error("Error fetching homepage partners:", error);
        return [];
      }
    },
    { ttlMs: 5 * 60 * 1000, tags: ["homepage-partners", "partners"] }
  );

/**
 * Fetches top blog cards for the homepage showcase.
 * Curated to highlight Feni-related featured / famous blogs matching the homepage section context.
 * Cached in-memory with TTL (0 ISR writes).
 */
export const getHomepageBlogPosts = async (limit: number = 3): Promise<BlogPostCardItem[]> =>
  withMemoryCache(
    `homepage-blog-cards-${limit}`,
    async () => {
      try {
        // Query candidate slugs prioritized from curated Feni famous blogs
        const candidateSlugs = Array.from(
          FAMOUS_BLOG_SLUGS_ORDER.slice(0, Math.max(limit * 4, 16))
        );

        const posts = await prisma.blogPost.findMany({
          where: {
            slug: { in: candidateSlugs },
          },
          select: BLOG_CARD_SELECT_FIELDS,
        });

        if (posts && posts.length > 0) {
          const mapped = posts.map(mapDbCardRowToItem);
          const sorted = sortBlogPostsByFamousOrder(mapped);
          if (sorted.length >= limit) {
            return sorted.slice(0, limit);
          }

          // If fewer than limit found from candidate slugs, supplement with other Feni posts
          const remainingLimit = limit - sorted.length;
          const additional = await prisma.blogPost.findMany({
            where: {
              OR: [
                { slug: { contains: "feni" } },
                { titleBn: { contains: "ফেনী" } },
              ],
              slug: { notIn: sorted.map((p) => p.slug) },
            },
            take: remainingLimit,
            select: BLOG_CARD_SELECT_FIELDS,
            orderBy: { publishedDate: "desc" },
          });

          return [...sorted, ...additional.map(mapDbCardRowToItem)];
        }

        // Fallback to static cards if DB query returned nothing
        const staticCards = mapStaticPostsToCards().filter(
          (c) => c.slug.includes("feni") || c.titleBn?.includes("ফেনী")
        );
        return sortBlogPostsByFamousOrder(staticCards).slice(0, limit);
      } catch (err) {
        logger.error("Error fetching homepage blog posts:", err);
        const staticCards = mapStaticPostsToCards().filter(
          (c) => c.slug.includes("feni") || c.titleBn?.includes("ফেনী")
        );
        return sortBlogPostsByFamousOrder(staticCards).slice(0, limit);
      }
    },
    { ttlMs: 5 * 60 * 1000, tags: ["homepage-blog-cards", "blog-cards"] }
  );
