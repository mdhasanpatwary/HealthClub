"use server";

import { prisma } from "@/lib/prisma";
import { Member } from "@/services/db";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { hasAdminPermission } from "@/lib/permissions";
import { MEMBER_SELECT_FIELDS, mapPrismaMember } from "@/lib/memberFormat";
import { withMemoryCache } from "@/lib/memoryCache";

export interface MemberActivityInsights {
  totalMembers: number;
  onlineNowCount: number;
  activeTodayCount: number;
  active7dCount: number;
  active30dCount: number;
  inactive30dCount: number;
  vanishedCount: number;
  mostActiveMembers: Member[];
  mostInactiveMembers: Member[];
}

const fetchMemberActivityInsightsInternal = async (): Promise<MemberActivityInsights> => {
  const now = new Date();
  const fifteenMinAgo = new Date(now.getTime() - 15 * 60 * 1000);
  const twentyFourHoursAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const [
    totalMembers,
    onlineNowCount,
    activeTodayCount,
    active7dCount,
    active30dCount,
    inactive30dCount,
    vanishedCount,
    mostActiveRaw,
    vanishedRaw,
  ] = await Promise.all([
    prisma.member.count(),
    prisma.member.count({ where: { lastActiveAt: { gte: fifteenMinAgo } } }),
    prisma.member.count({ where: { lastActiveAt: { gte: twentyFourHoursAgo } } }),
    prisma.member.count({ where: { lastActiveAt: { gte: sevenDaysAgo } } }),
    prisma.member.count({ where: { lastActiveAt: { gte: thirtyDaysAgo } } }),
    prisma.member.count({
      where: {
        lastLoginAt: { not: null },
        OR: [{ lastActiveAt: { lt: thirtyDaysAgo } }, { lastActiveAt: null }],
      },
    }),
    prisma.member.count({
      where: {
        OR: [{ lastLoginAt: null }, { loginCount: 0 }],
      },
    }),
    prisma.member.findMany({
      where: { loginCount: { gt: 0 } },
      orderBy: [{ loginCount: "desc" }, { lastActiveAt: "desc" }],
      take: 5,
      select: MEMBER_SELECT_FIELDS,
    }),
    prisma.member.findMany({
      where: {
        OR: [{ lastLoginAt: null }, { loginCount: 0 }],
      },
      orderBy: { createdAt: "asc" },
      take: 5,
      select: MEMBER_SELECT_FIELDS,
    }),
  ]);

  // If fewer than 5 vanished members, complement with the oldest dormant members
  let mostInactiveRaw = vanishedRaw;
  if (mostInactiveRaw.length < 5) {
    const remainingNeeded = 5 - mostInactiveRaw.length;
    const existingIds = mostInactiveRaw.map((m) => m.id);
    const dormantMembers = await prisma.member.findMany({
      where: {
        id: { notIn: existingIds },
        lastLoginAt: { not: null },
      },
      orderBy: { lastActiveAt: "asc" },
      take: remainingNeeded,
      select: MEMBER_SELECT_FIELDS,
    });
    mostInactiveRaw = [...mostInactiveRaw, ...dormantMembers];
  }

  return {
    totalMembers,
    onlineNowCount,
    activeTodayCount,
    active7dCount,
    active30dCount,
    inactive30dCount,
    vanishedCount,
    mostActiveMembers: mostActiveRaw.map(mapPrismaMember),
    mostInactiveMembers: mostInactiveRaw.map(mapPrismaMember),
  };
};

/**
 * Aggregates member engagement, online presence, and activity metrics for Admin.
 * Cached in active container memory (60s TTL) to prevent repeated multi-query spikes.
 */
export async function getMemberActivityInsightsAction(): Promise<MemberActivityInsights | null> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") return null;
  const role = session.adminRole || "super_admin";
  if (!hasAdminPermission(role, "manage_members")) return null;

  try {
    return await withMemoryCache(
      "admin-member-activity-insights",
      fetchMemberActivityInsightsInternal,
      { ttlMs: 60 * 1000, tags: ["admin-stats", "members"] }
    );
  } catch (error) {
    logger.error("Error in getMemberActivityInsightsAction:", error);
    return null;
  }
}
