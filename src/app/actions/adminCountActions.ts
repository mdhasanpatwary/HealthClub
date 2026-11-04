"use server";

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";

export interface AdminBadgeCounts {
  doctorsCount: number;
  pendingDoctorsCount: number;
  pendingPartnerRequests: number;
  pendingRenewals: number;
  contactMessagesCount: number;
  pendingReviewsCount: number;
}

const DEFAULT_COUNTS: AdminBadgeCounts = {
  doctorsCount: 0,
  pendingDoctorsCount: 0,
  pendingPartnerRequests: 0,
  pendingRenewals: 0,
  contactMessagesCount: 0,
  pendingReviewsCount: 0,
};

/**
 * Returns lightweight SQL count aggregates for administrative nav badges.
 * Executes parallel Prisma count() queries without loading full entity records or images into memory.
 */
export async function getAdminCountsAction(): Promise<AdminBadgeCounts> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return DEFAULT_COUNTS;
  }

  try {
    const [
      doctorsCount,
      pendingDoctorsCount,
      pendingPartnerRequests,
      pendingRenewals,
      contactMessagesCount,
      pendingReviewsCount,
    ] = await Promise.all([
      prisma.doctor.count(),
      prisma.doctor.count({ where: { isActive: false } }),
      prisma.partnerRequest.count({ where: { status: "pending" } }),
      prisma.member.count({ where: { renewalStatus: "pending" } }),
      prisma.contactMessage.count(),
      prisma.review.count({ where: { status: "pending" } }),
    ]);

    return {
      doctorsCount,
      pendingDoctorsCount,
      pendingPartnerRequests,
      pendingRenewals,
      contactMessagesCount,
      pendingReviewsCount,
    };
  } catch (error) {
    logger.error("Error in getAdminCountsAction:", error);
    return DEFAULT_COUNTS;
  }
}
