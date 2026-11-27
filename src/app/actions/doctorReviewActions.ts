"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { withMemoryCache, invalidateMemoryCacheByTag } from "@/lib/memoryCache";
import { broadcastAdminAlert } from "@/lib/realtimeEmitter";
import { serializeReview } from "./reviewHelpers";
import { Review, ReviewStatus } from "@/services/db";
import { formatDoctorReviewStats, DoctorRatingStats } from "@/lib/seo/doctorRatingUtils";

const submitDoctorReviewSchema = z.object({
  doctorId: z.string().min(1, "ডাক্তারের আইডি আবশ্যক"),
  rating: z.number().int().min(1, "অনুগ্রহ করে কমপক্ষে ১টি স্টার রেটিং নির্বাচন করুন").max(5),
  comment: z
    .string()
    .max(1000, "মন্তব্য সর্বোচ্চ ১০০০ অক্ষরের মধ্যে হতে হবে")
    .optional(),
});

export async function canMemberReviewDoctorAction(
  doctorId: string
): Promise<{
  canReview: boolean;
  reason: string;
  hasReviewed: boolean;
  existingReview?: Review | null;
  member?: { id: string; name: string; tier: string } | null;
}> {
  try {
    const session = await getSessionUser();
    if (!session?.userId) {
      return { canReview: false, reason: "NOT_LOGGED_IN", hasReviewed: false };
    }

    if (session.role === "admin") {
      const adminEmail = session.adminEmail || process.env.ADMIN_EMAIL || "healthclubfeni@gmail.com";
      const adminMember = await prisma.member.findFirst({
        where: { OR: [{ id: session.userId }, { email: adminEmail }] },
        select: { id: true, name: true, tier: true },
      });

      const memberId = adminMember?.id || session.userId;
      const existingReview = await prisma.review.findFirst({
        where: { memberId, doctorId },
        include: {
          member: { select: { id: true, name: true, tier: true, profilePictureUrl: true } },
          doctor: { select: { id: true, name: true, specialty: true } },
        },
      });

      return {
        canReview: true,
        reason: "LOGGED_IN_AS_ADMIN",
        hasReviewed: !!existingReview,
        existingReview: existingReview ? serializeReview(existingReview) : null,
        member: {
          id: memberId,
          name: adminMember?.name || session.adminName || "Super Admin",
          tier: adminMember?.tier || "founding",
        },
      };
    }

    if (session.role !== "user") {
      return { canReview: false, reason: "NOT_LOGGED_IN", hasReviewed: false };
    }

    const member = await prisma.member.findUnique({
      where: { id: session.userId },
      select: { id: true, name: true, tier: true, status: true },
    });

    if (!member || member.status !== "active") {
      return { canReview: false, reason: "INACTIVE_MEMBER", hasReviewed: false };
    }

    const existingReview = await prisma.review.findFirst({
      where: { memberId: member.id, doctorId },
      include: {
        member: { select: { id: true, name: true, tier: true, profilePictureUrl: true } },
        doctor: { select: { id: true, name: true, specialty: true } },
      },
    });

    return {
      canReview: true,
      reason: "ELIGIBLE",
      hasReviewed: !!existingReview,
      existingReview: existingReview ? serializeReview(existingReview) : null,
      member: { id: member.id, name: member.name, tier: member.tier },
    };
  } catch (error) {
    logger.error("Error checking doctor review eligibility:", error);
    return { canReview: false, reason: "ERROR", hasReviewed: false };
  }
}

export async function submitDoctorReviewAction(
  rawInput: { doctorId: string; rating: number; comment?: string | null }
): Promise<{ success: boolean; review?: Review; message: string; error?: string }> {
  try {
    const validated = submitDoctorReviewSchema.safeParse(rawInput);
    if (!validated.success) {
      return {
        success: false,
        error: "VALIDATION_ERROR",
        message: validated.error.issues[0]?.message || "তথ্য সঠিক নয়।",
      };
    }

    const { doctorId, rating, comment } = validated.data;
    const session = await getSessionUser();
    if (!session?.userId) {
      return { success: false, error: "UNAUTHORIZED", message: "রিভিউ দিতে মেম্বার একাউন্টে লগইন করুন।" };
    }

    let memberIdToUse = session.userId;
    const isAdmin = session.role === "admin";

    if (isAdmin) {
      const adminEmail = session.adminEmail || process.env.ADMIN_EMAIL || "healthclubfeni@gmail.com";
      const adminMember = await prisma.member.findFirst({
        where: { OR: [{ id: session.userId }, { email: adminEmail }] },
        select: { id: true },
      });
      if (adminMember) {
        memberIdToUse = adminMember.id;
      }
    } else {
      const member = await prisma.member.findUnique({
        where: { id: session.userId },
        select: { id: true, status: true },
      });
      if (!member || member.status !== "active") {
        return { success: false, error: "INACTIVE_MEMBER", message: "শুধুমাত্র সক্রিয় হেলথ ক্লাব মেম্বারগণ রিভিউ দিতে পারবেন।" };
      }
      memberIdToUse = member.id;
    }

    const doctor = await prisma.doctor.findUnique({
      where: { id: doctorId },
      select: { id: true, name: true, slug: true, partnerId: true },
    });

    if (!doctor) {
      return { success: false, error: "DOCTOR_NOT_FOUND", message: "ডাক্তারের তথ্য খুঁজে পাওয়া যায়নি।" };
    }

    const existingReview = await prisma.review.findFirst({
      where: { memberId: memberIdToUse, doctorId },
      select: { id: true },
    });

    const status: ReviewStatus = isAdmin ? "approved" : "pending";

    let savedReview;
    if (existingReview) {
      savedReview = await prisma.review.update({
        where: { id: existingReview.id },
        data: {
          rating,
          comment: comment?.trim() || null,
          status,
          partnerId: doctor.partnerId || null,
          updatedAt: new Date(),
        },
        include: {
          member: { select: { id: true, name: true, tier: true, profilePictureUrl: true } },
          doctor: { select: { id: true, name: true, specialty: true } },
        },
      });
    } else {
      savedReview = await prisma.review.create({
        data: {
          memberId: memberIdToUse,
          doctorId,
          partnerId: doctor.partnerId || null,
          rating,
          comment: comment?.trim() || null,
          status,
        },
        include: {
          member: { select: { id: true, name: true, tier: true, profilePictureUrl: true } },
          doctor: { select: { id: true, name: true, specialty: true } },
        },
      });
    }

    // Broadcast real-time admin alert
    try {
      broadcastAdminAlert({
        category: "review",
        titleBn: `নতুন ডাক্তার রিভিউ: ডা. ${doctor.name} (${rating}★)`,
        titleEn: `New doctor review: Dr. ${doctor.name} (${rating}★)`,
        id: savedReview.id,
      });
    } catch {
      // Non-blocking
    }

    // Invalidate in-memory cached reviews for this doctor
    invalidateMemoryCacheByTag(`doctor-reviews-${doctorId}`);

    // Revalidate doctor page
    if (doctor.slug) {
      revalidatePath(`/consultants/${encodeURIComponent(doctor.slug)}`);
    }
    revalidatePath(`/consultants/${doctor.id}`);

    const successMessage = isAdmin
      ? "রিভিউ সফলভাবে সংরক্ষিত ও প্রকাশিত হয়েছে।"
      : "আপনার রিভিউ সফলভাবে জমা হয়েছে। এটি দ্রুত যাচাই করে প্রকাশ করা হবে।";

    return {
      success: true,
      review: serializeReview(savedReview),
      message: successMessage,
    };
  } catch (error) {
    logger.error("Error submitting doctor review:", error);
    return { success: false, error: "SERVER_ERROR", message: "রিভিউ জমা দিতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।" };
  }
}

export async function fetchCachedDoctorReviewsAction(
  doctorId: string
): Promise<{
  success: boolean;
  reviews: Review[];
  stats: {
    averageRating: number;
    totalReviews: number;
    distribution: Record<1 | 2 | 3 | 4 | 5, number>;
  };
  reviewStats: DoctorRatingStats | null;
}> {
  try {
    return await withMemoryCache(
      `doctor-reviews-v2-${doctorId}`,
      async () => {
        const [approvedReviews, ratingGroups] = await Promise.all([
          prisma.review.findMany({
            where: { doctorId, status: "approved" },
            orderBy: { createdAt: "desc" },
            take: 10,
            include: {
              member: { select: { id: true, name: true, tier: true, profilePictureUrl: true } },
              doctor: { select: { id: true, name: true, specialty: true } },
            },
          }),
          prisma.review.groupBy({
            by: ["rating"],
            where: { doctorId, status: "approved" },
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
        const serialized = approvedReviews.map(serializeReview);
        const reviewStats = formatDoctorReviewStats(
          { averageRating, totalReviews: totalApproved, distribution },
          serialized
        );

        return {
          success: true,
          reviews: serialized,
          stats: { averageRating, totalReviews: totalApproved, distribution },
          reviewStats,
        };
      },
      { ttlMs: 10 * 60 * 1000, tags: [`doctor-reviews-${doctorId}`] }
    );
  } catch (error) {
    logger.error("Error fetching cached doctor reviews:", error);
    return {
      success: false,
      reviews: [],
      stats: { averageRating: 0, totalReviews: 0, distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } },
      reviewStats: null,
    };
  }
}
