import "server-only";
import { unstable_cache } from "next/cache";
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

/**
 * Fetches all 4 homepage stat counts in a single raw SQL query.
 * Cached for 60 seconds to avoid hitting the DB on every homepage render.
 */
export const getHomepageStats = unstable_cache(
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
  ["homepage-stats"],
  { revalidate: false, tags: ["homepage-stats", "partners", "emergency-data", "doctors"] }
);

/**
 * Fetches partners for the homepage preview section.
 * Cached for 60 seconds. Returns a limited set ordered by newest first.
 */
export const getHomepagePartners = unstable_cache(
  async (limit: number = 6): Promise<Partner[]> => {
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
  ["homepage-partners"],
  { revalidate: false, tags: ["homepage-partners", "partners"] }
);

/**
 * Fetches top blog cards for the homepage showcase.
 * Loads strictly the requested slice instead of all 207 posts, saving ~45 ISR read units per homepage render.
 */
export const getHomepageBlogPosts = unstable_cache(
  async (limit: number = 3): Promise<BlogPostCardItem[]> => {
    try {
      const posts = await prisma.blogPost.findMany({
        take: limit,
        select: BLOG_CARD_SELECT_FIELDS,
        orderBy: { publishedDate: "desc" },
      });
      if (posts && posts.length > 0) {
        return posts.map(mapDbCardRowToItem);
      }
      return mapStaticPostsToCards().slice(0, limit);
    } catch (err) {
      logger.error("Error fetching homepage blog posts:", err);
      return mapStaticPostsToCards().slice(0, limit);
    }
  },
  ["homepage-blog-cards-v1"],
  { revalidate: false, tags: ["homepage-blog-cards", "blog-cards"] }
);
