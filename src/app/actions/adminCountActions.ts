"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { withMemoryCache } from "@/lib/memoryCache";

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
 * Executes a single consolidated SQL aggregation query cached in process memory (30s TTL).
 * Prevents serverless connection pool contention and redundant database roundtrips.
 */
export async function getAdminCountsAction(): Promise<AdminBadgeCounts> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return DEFAULT_COUNTS;
  }

  try {
    return await withMemoryCache(
      "admin:badge_counts",
      async () => {
        const rows = await prisma.$queryRaw<
          {
            doctors_count: number;
            pending_doctors_count: number;
            pending_partner_requests: number;
            pending_renewals: number;
            contact_messages_count: number;
            pending_reviews_count: number;
          }[]
        >(Prisma.sql`
          SELECT
            (SELECT COUNT(*)::int FROM doctors) AS doctors_count,
            (SELECT COUNT(*)::int FROM doctors WHERE is_active = false) AS pending_doctors_count,
            (SELECT COUNT(*)::int FROM partner_requests WHERE status = 'pending') AS pending_partner_requests,
            (SELECT COUNT(*)::int FROM members WHERE renewal_status = 'pending') AS pending_renewals,
            (SELECT COUNT(*)::int FROM contact_messages) AS contact_messages_count,
            (SELECT COUNT(*)::int FROM reviews WHERE status = 'pending') AS pending_reviews_count
        `);

        const r = rows[0];
        if (!r) return DEFAULT_COUNTS;

        return {
          doctorsCount: Number(r.doctors_count) || 0,
          pendingDoctorsCount: Number(r.pending_doctors_count) || 0,
          pendingPartnerRequests: Number(r.pending_partner_requests) || 0,
          pendingRenewals: Number(r.pending_renewals) || 0,
          contactMessagesCount: Number(r.contact_messages_count) || 0,
          pendingReviewsCount: Number(r.pending_reviews_count) || 0,
        };
      },
      { ttlMs: 30 * 1000, tags: ["admin_counts"] }
    );
  } catch (error) {
    logger.error("Error in getAdminCountsAction:", error);
    return DEFAULT_COUNTS;
  }
}
