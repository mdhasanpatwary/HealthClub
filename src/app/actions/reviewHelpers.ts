import { z } from "zod";
import { Review, ReviewStatus, PartnerReviewStats, AdminRole } from "@/services/db";
import { hasAdminPermission } from "@/lib/permissions";
import { updateTag, revalidateTag, revalidatePath } from "next/cache";
import { withMemoryCache } from "@/lib/memoryCache";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/logger";

export const PARTNERS_TAG = "partners";

export function revalidatePartnerReviewCache(partnerId?: string | null) {
  try {
    updateTag(PARTNERS_TAG);
    updateTag("homepage-partners");
    updateTag("admin-stats");
    revalidateTag(PARTNERS_TAG, "max");
    revalidatePath("/partner-hospitals");
    if (partnerId) revalidatePath(`/partner-hospitals/${partnerId}`);
    revalidatePath("/admin/reviews");
    revalidatePath("/admin/partners");
  } catch (err) {
    logger.warn("Cache revalidation failed in reviewActions:", err);
  }
}

export const submitReviewSchema = z.object({
  partnerId: z.string().min(1, "Partner ID is required"),
  rating: z.number().int().min(1, "Rating must be between 1 and 5").max(5, "Rating must be between 1 and 5"),
  comment: z.string().max(1000, "Review comment cannot exceed 1000 characters").optional().nullable(),
});

export interface ReviewWithRelations {
  id: string;
  memberId: string;
  partnerId?: string | null;
  doctorId?: string | null;
  rating: number;
  comment: string | null;
  status: string;
  adminFeedback: string | null;
  createdAt: Date;
  updatedAt: Date;
  member?: { id: string; name: string; tier: string; phone?: string; profilePictureUrl: string | null } | null;
  partner?: { id: string; name: string; category: string } | null;
  doctor?: { id: string; name: string; specialty: string } | null;
}

export function serializeReview(r: ReviewWithRelations): Review {
  return {
    id: r.id,
    memberId: r.memberId,
    partnerId: r.partnerId,
    doctorId: r.doctorId,
    rating: r.rating,
    comment: r.comment,
    status: r.status as ReviewStatus,
    adminFeedback: r.adminFeedback,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
    member: r.member
      ? { id: r.member.id, name: r.member.name, tier: r.member.tier, phone: r.member.phone, profilePictureUrl: r.member.profilePictureUrl }
      : undefined,
    partner: r.partner ? { id: r.partner.id, name: r.partner.name, category: r.partner.category } : undefined,
    doctor: r.doctor ? { id: r.doctor.id, name: r.doctor.name, specialty: r.doctor.specialty } : undefined,
  };
}

export type ReviewEligibilityReason =
  | "NOT_LOGGED_IN"
  | "LOGGED_IN_AS_ADMIN"
  | "INACTIVE_MEMBERSHIP"
  | "NO_TRANSACTION"
  | "ELIGIBLE";

export interface ReviewEligibilityResult {
  canReview: boolean;
  reason: ReviewEligibilityReason;
  hasReviewed: boolean;
  existingReview?: Review | null;
  member?: {
    id: string;
    name: string;
    tier: string;
  };
}

export interface GetPartnerReviewsOptions {
  page?: number;
  pageSize?: number;
  rating?: number | null;
}

export interface GetPartnerReviewsResult {
  success: boolean;
  reviews: Review[];
  stats: PartnerReviewStats;
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  hasMore: boolean;
}

export function canAdminManageReviews(role: AdminRole | undefined): boolean {
  const r = role || "super_admin";
  return hasAdminPermission(r, "manage_reviews") || hasAdminPermission(r, "manage_partners");
}

/**
 * Cached initial partner reviews query at Edge / Next.js Data Cache.
 * Prevents 3 un-cached PostgreSQL queries on every single partner profile render.
 */
export const fetchCachedInitialPartnerReviews = async (
  partnerId: string
): Promise<GetPartnerReviewsResult> =>
  withMemoryCache(
    `initial-partner-reviews-v2-${partnerId}`,
    async (): Promise<GetPartnerReviewsResult> => {
    try {
      if (!prisma?.review) {
        return {
          success: true,
          reviews: [],
          stats: { averageRating: 0, totalReviews: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } },
          totalItems: 0,
          totalPages: 1,
          currentPage: 1,
          pageSize: 5,
          hasMore: false,
        };
      }

      const where = {
        partnerId,
        status: "approved",
      };

      const [rawReviews, ratingGroups] = await Promise.all([
        prisma.review.findMany({
          where,
          include: {
            member: { select: { id: true, name: true, tier: true, profilePictureUrl: true } },
          },
          orderBy: { createdAt: "desc" },
          take: 5,
        }),
        prisma.review.groupBy({
          by: ["rating"],
          where,
          _count: { rating: true },
        }),
      ]);

      const distribution: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      let totalApproved = 0;
      let ratingSum = 0;

      for (const g of ratingGroups) {
        const star = Math.min(Math.max(g.rating, 1), 5) as 1 | 2 | 3 | 4 | 5;
        const count = g._count.rating;
        distribution[star] = (distribution[star] || 0) + count;
        totalApproved += count;
        ratingSum += star * count;
      }

      const averageRating = totalApproved > 0 ? Number((ratingSum / totalApproved).toFixed(1)) : 0;
      const totalPages = Math.ceil(totalApproved / 5) || 1;

      return {
        success: true,
        reviews: rawReviews.map(serializeReview),
        stats: { averageRating, totalReviews: totalApproved, distribution },
        totalItems: totalApproved,
        totalPages,
        currentPage: 1,
        pageSize: 5,
        hasMore: 1 < totalPages,
      };
    } catch (error) {
      logger.error("Error fetching cached partner reviews:", error);
      return {
        success: false,
        reviews: [],
        stats: { averageRating: 0, totalReviews: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } },
        totalItems: 0,
        totalPages: 1,
        currentPage: 1,
        pageSize: 5,
        hasMore: false,
      };
    }
  },
  { ttlMs: 10 * 60 * 1000, tags: ["partners"] }
);
