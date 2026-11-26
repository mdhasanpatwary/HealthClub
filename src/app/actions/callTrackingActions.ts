"use server";

import { prisma, withDbRetry } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { callLogSchema, CallLogInput } from "@/lib/validations/callTracking";

export interface CallLogItem {
  id: string;
  entityType: string;
  entityId: string | null;
  entityName: string;
  entitySlug: string | null;
  phoneNumber: string;
  phoneType: string | null;
  sourcePage: string | null;
  sourceComponent: string | null;
  callerIp?: string | null;
  userAgent: string | null;
  isMember: boolean;
  memberId: string | null;
  memberName: string | null;
  memberPhone: string | null;
  memberTier: string | null;
  createdAt: string;
}

export interface CallLeaderboardItem {
  key: string;
  entityId: string | null;
  entityName: string;
  entityType: string;
  entitySlug: string | null;
  callCount: number;
  lastCalledAt: string;
  latestPhone: string;
}

export interface GetCallLeaderboardParams {
  entityType?: string; // 'all' | 'doctor' | 'diagnostic' | 'hospital'
  period?: string; // 'today' | 'week' | 'month' | 'all'
  page?: number;
  pageSize?: number;
  limit?: number;
}

export interface GetCallLeaderboardResult {
  success: boolean;
  data: CallLeaderboardItem[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  maxCalls: number;
  error?: string;
}

export interface CallTrackingStats {
  totalCalls: number;
  doctorCalls: number;
  diagnosticCalls: number;
  hospitalCalls: number;
  todayCalls: number;
  weekCalls: number;
  monthCalls: number;
  memberCalls: number;
  guestCalls: number;
}

export interface GetCallLogsParams {
  entityType?: string; // 'all' | 'doctor' | 'diagnostic' | 'hospital'
  period?: string; // 'today' | 'week' | 'month' | 'all'
  memberFilter?: string; // 'all' | 'member' | 'guest'
  search?: string;
  page?: number;
  pageSize?: number;
}

function getPeriodStartDate(period?: string): Date | null {
  if (!period || period === "all") return null;

  const now = new Date();
  if (period === "today") {
    return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  }
  if (period === "week") {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday of current week
    d.setDate(diff);
    return d;
  }
  if (period === "month") {
    return new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
  }
  return null;
}

/**
 * Record a single call log directly from a server action.
 */
export async function recordCallLogAction(rawInput: CallLogInput) {
  try {
    const validation = callLogSchema.safeParse(rawInput);
    if (!validation.success) {
      return { success: false, error: "ভুল ইনপুট ফরম্যাট।" };
    }

    const data = validation.data;
    const session = await getSessionUser();
    let isMember = false;
    let memberId: string | null = null;
    let memberName: string | null = null;
    let memberPhone: string | null = null;
    let memberTier: string | null = null;

    if (session && session.userId && session.role === "user") {
      try {
        const member = await withDbRetry(() =>
          prisma.member.findUnique({
            where: { id: session.userId },
            select: { id: true, name: true, phone: true, tier: true },
          })
        );
        if (member) {
          isMember = true;
          memberId = member.id;
          memberName = member.name;
          memberPhone = member.phone;
          memberTier = member.tier || "free";
        }
      } catch {
        // silent
      }
    }

    const log = await withDbRetry(() =>
      prisma.callLog.create({
        data: {
          entityType: data.entityType,
          entityId: data.entityId || null,
          entityName: data.entityName,
          entitySlug: data.entitySlug || null,
          phoneNumber: data.phoneNumber,
          phoneType: data.phoneType || "serial",
          sourcePage: data.sourcePage || null,
          sourceComponent: data.sourceComponent || null,
          isMember,
          memberId,
          memberName,
          memberPhone,
          memberTier,
        },
      })
    );

    return { success: true, id: log.id };
  } catch (error) {
    logger.warn("[CALL_TRACKING] Error recording call log:", error);
    return { success: false, error: "কল রেকর্ড করা সম্ভব হয়নি।" };
  }
}

/**
 * Aggregate summary KPI metrics for the call tracking dashboard.
 */
export async function getCallTrackingStatsAction(): Promise<{
  success: boolean;
  data: CallTrackingStats | null;
  error?: string;
}> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return { success: false, data: null, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);

    const [
      totalCalls, doctorCalls, diagnosticCalls, hospitalCalls,
      todayCalls, weekCalls, monthCalls, memberCalls,
    ] = await withDbRetry(() =>
      Promise.all([
        prisma.callLog.count(),
        prisma.callLog.count({ where: { entityType: "doctor" } }),
        prisma.callLog.count({ where: { entityType: "diagnostic" } }),
        prisma.callLog.count({ where: { entityType: "hospital" } }),
        prisma.callLog.count({ where: { createdAt: { gte: todayStart } } }),
        prisma.callLog.count({ where: { createdAt: { gte: weekStart } } }),
        prisma.callLog.count({ where: { createdAt: { gte: monthStart } } }),
        prisma.callLog.count({ where: { isMember: true } }),
      ])
    );

    const guestCalls = Math.max(0, totalCalls - memberCalls);

    return {
      success: true,
      data: { totalCalls, doctorCalls, diagnosticCalls, hospitalCalls, todayCalls, weekCalls, monthCalls, memberCalls, guestCalls },
    };
  } catch (error) {
    if ((error as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") throw error;
    logger.warn("[CALL_TRACKING] Failed to aggregate call stats:", error);
    return { success: false, data: null, error: "পরিসংখ্যান লোড করা যায়নি।" };
  }
}

/**
 * Get call leaderboards ranked by total call count for doctors, diagnostics, and hospitals.
 */
export async function getCallLeaderboardAction(
  params?: GetCallLeaderboardParams
): Promise<GetCallLeaderboardResult> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return {
      success: false,
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: 10,
      maxCalls: 1,
      error: "অননুমোদিত অ্যাক্সেস।",
    };
  }

  try {
    const page = Math.max(1, params?.page || 1);
    const pageSize = Math.max(1, Math.min(100, params?.pageSize || params?.limit || 10));
    const skip = (page - 1) * pageSize;

    const where: Prisma.CallLogWhereInput = {};
    if (params?.entityType && params.entityType !== "all") {
      where.entityType = params.entityType;
    }

    const startDate = getPeriodStartDate(params?.period);
    if (startDate) {
      where.createdAt = { gte: startDate };
    }

    // Query distinct entity groups count and paginated slice in parallel
    const [allGroups, grouped] = await withDbRetry(() =>
      Promise.all([
        prisma.callLog.groupBy({
          by: ["entityName", "entityType", "entityId", "entitySlug"],
          where,
        }),
        prisma.callLog.groupBy({
          by: ["entityName", "entityType", "entityId", "entitySlug"],
          where,
          _count: {
            id: true,
          },
          _max: {
            createdAt: true,
          },
          orderBy: {
            _count: {
              id: "desc",
            },
          },
          skip,
          take: pageSize,
        }),
      ])
    );

    const totalItems = allGroups.length;
    const totalPages = Math.ceil(totalItems / pageSize) || 1;

    // Determine maxCalls across the entire filtered dataset for accurate percentage bar calculations
    let maxCalls = 1;
    if (page === 1 && grouped.length > 0) {
      maxCalls = grouped[0]._count.id;
    } else if (page > 1 && totalItems > 0) {
      const topOne = await withDbRetry(() =>
        prisma.callLog.groupBy({
          by: ["entityName", "entityType", "entityId", "entitySlug"],
          where,
          _count: { id: true },
          orderBy: { _count: { id: "desc" } },
          take: 1,
        })
      );
      if (topOne.length > 0) {
        maxCalls = topOne[0]._count.id;
      }
    }

    // Fetch latest phone number for the paginated slice
    const items: CallLeaderboardItem[] = await Promise.all(
      grouped.map(async (g, idx) => {
        const latestLog = await prisma.callLog.findFirst({
          where: {
            entityName: g.entityName,
            entityType: g.entityType,
          },
          orderBy: { createdAt: "desc" },
          select: { phoneNumber: true },
        });

        return {
          key: `${g.entityType}-${g.entityId || g.entityName}-${skip + idx}`,
          entityId: g.entityId,
          entityName: g.entityName,
          entityType: g.entityType,
          entitySlug: g.entitySlug,
          callCount: g._count.id,
          lastCalledAt: g._max.createdAt?.toISOString() || new Date().toISOString(),
          latestPhone: latestLog?.phoneNumber || "-",
        };
      })
    );

    return {
      success: true,
      data: items,
      totalItems,
      totalPages,
      currentPage: page,
      pageSize,
      maxCalls,
    };
  } catch (error) {
    if ((error as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") throw error;
    logger.warn("[CALL_TRACKING] Failed to fetch leaderboard:", error);
    return {
      success: false,
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: 10,
      maxCalls: 1,
      error: "লিডারবোর্ড লোড করা যায়নি।",
    };
  }
}

/**
 * Fetch paginated call logs with filtering and search.
 */
export async function getCallLogsAction(params?: GetCallLogsParams): Promise<{
  success: boolean;
  data: CallLogItem[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  error?: string;
}> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return {
      success: false,
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: 10,
      error: "অননুমোদিত অ্যাক্সেস।",
    };
  }

  try {
    const page = Math.max(1, params?.page || 1);
    const pageSize = Math.max(1, Math.min(100, params?.pageSize || 10));
    const skip = (page - 1) * pageSize;

    const where: Prisma.CallLogWhereInput = {};

    if (params?.entityType && params.entityType !== "all") {
      where.entityType = params.entityType;
    }

    const startDate = getPeriodStartDate(params?.period);
    if (startDate) {
      where.createdAt = { gte: startDate };
    }

    if (params?.memberFilter === "member") {
      where.isMember = true;
    } else if (params?.memberFilter === "guest") {
      where.isMember = false;
    }

    if (params?.search && params.search.trim()) {
      const q = params.search.trim();
      where.OR = [
        { entityName: { contains: q, mode: "insensitive" } },
        { phoneNumber: { contains: q, mode: "insensitive" } },
        { sourcePage: { contains: q, mode: "insensitive" } },
        { memberName: { contains: q, mode: "insensitive" } },
        { memberPhone: { contains: q, mode: "insensitive" } },
        { memberId: { contains: q, mode: "insensitive" } },
      ];
    }

    const [logs, totalItems] = await withDbRetry(() =>
      Promise.all([
        prisma.callLog.findMany({
          where,
          orderBy: { createdAt: "desc" },
          skip,
          take: pageSize,
          select: {
            id: true,
            entityType: true,
            entityId: true,
            entityName: true,
            entitySlug: true,
            phoneNumber: true,
            phoneType: true,
            sourcePage: true,
            sourceComponent: true,
            userAgent: true,
            isMember: true,
            memberId: true,
            memberName: true,
            memberPhone: true,
            memberTier: true,
            createdAt: true,
          },
        }),
        prisma.callLog.count({ where }),
      ])
    );

    const totalPages = Math.ceil(totalItems / pageSize) || 1;

    // Collect distinct member IDs to ensure tier, name, and phone are accurate
    const memberIds = Array.from(
      new Set(logs.filter((l) => l.isMember && l.memberId).map((l) => l.memberId as string))
    );

    let memberMap = new Map<string, { tier: string; name: string; phone: string }>();
    if (memberIds.length > 0) {
      try {
        const members = await withDbRetry(() =>
          prisma.member.findMany({
            where: { id: { in: memberIds } },
            select: { id: true, tier: true, name: true, phone: true },
          })
        );
        memberMap = new Map(members.map((m) => [m.id, m]));
      } catch {
        // silent fallback to snapshot fields
      }
    }

    return {
      success: true,
      data: logs.map((l) => {
        const currentMember = l.memberId ? memberMap.get(l.memberId) : undefined;
        return {
          ...l,
          memberName: l.memberName || currentMember?.name || null,
          memberPhone: l.memberPhone || currentMember?.phone || null,
          memberTier: currentMember?.tier || l.memberTier || (l.isMember ? "free" : null),
          createdAt: l.createdAt.toISOString(),
        };
      }),
      totalItems,
      totalPages,
      currentPage: page,
      pageSize,
    };
  } catch (error) {
    if ((error as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") throw error;
    logger.warn("[CALL_TRACKING] Failed to fetch call logs:", error);
    return {
      success: false,
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: 10,
      error: "কল লগ লোড করা যায়নি।",
    };
  }
}
