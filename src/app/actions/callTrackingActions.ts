"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/client/client";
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
  callerIp: string | null;
  userAgent: string | null;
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

export interface CallTrackingStats {
  totalCalls: number;
  doctorCalls: number;
  diagnosticCalls: number;
  hospitalCalls: number;
  todayCalls: number;
  weekCalls: number;
  monthCalls: number;
}

export interface GetCallLogsParams {
  entityType?: string; // 'all' | 'doctor' | 'diagnostic' | 'hospital'
  period?: string; // 'today' | 'week' | 'month' | 'all'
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
    const d = new Date(now);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday or 7 days
    return new Date(d.setDate(diff - 6));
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
    const log = await prisma.callLog.create({
      data: {
        entityType: data.entityType,
        entityId: data.entityId || null,
        entityName: data.entityName,
        entitySlug: data.entitySlug || null,
        phoneNumber: data.phoneNumber,
        phoneType: data.phoneType || "serial",
        sourcePage: data.sourcePage || null,
        sourceComponent: data.sourceComponent || null,
      },
    });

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
      totalCalls,
      doctorCalls,
      diagnosticCalls,
      hospitalCalls,
      todayCalls,
      weekCalls,
      monthCalls,
    ] = await Promise.all([
      prisma.callLog.count(),
      prisma.callLog.count({ where: { entityType: "doctor" } }),
      prisma.callLog.count({ where: { entityType: "diagnostic" } }),
      prisma.callLog.count({ where: { entityType: "hospital" } }),
      prisma.callLog.count({ where: { createdAt: { gte: todayStart } } }),
      prisma.callLog.count({ where: { createdAt: { gte: weekStart } } }),
      prisma.callLog.count({ where: { createdAt: { gte: monthStart } } }),
    ]);

    return {
      success: true,
      data: {
        totalCalls,
        doctorCalls,
        diagnosticCalls,
        hospitalCalls,
        todayCalls,
        weekCalls,
        monthCalls,
      },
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
export async function getCallLeaderboardAction(params?: {
  entityType?: string;
  period?: string;
  limit?: number;
}): Promise<{
  success: boolean;
  data: CallLeaderboardItem[];
  error?: string;
}> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return { success: false, data: [], error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    const where: Prisma.CallLogWhereInput = {};
    if (params?.entityType && params.entityType !== "all") {
      where.entityType = params.entityType;
    }

    const startDate = getPeriodStartDate(params?.period);
    if (startDate) {
      where.createdAt = { gte: startDate };
    }

    // Group by entityName, entityType, entityId
    const grouped = await prisma.callLog.groupBy({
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
      take: params?.limit || 50,
    });

    // Fetch latest phone number for top entities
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
          key: `${g.entityType}-${g.entityId || g.entityName}-${idx}`,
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

    return { success: true, data: items };
  } catch (error) {
    if ((error as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") throw error;
    logger.warn("[CALL_TRACKING] Failed to fetch leaderboard:", error);
    return { success: false, data: [], error: "লিডারবোর্ড লোড করা যায়নি।" };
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
      pageSize: 20,
      error: "অননুমোদিত অ্যাক্সেস।",
    };
  }

  try {
    const page = Math.max(1, params?.page || 1);
    const pageSize = Math.max(1, Math.min(100, params?.pageSize || 25));
    const skip = (page - 1) * pageSize;

    const where: Prisma.CallLogWhereInput = {};

    if (params?.entityType && params.entityType !== "all") {
      where.entityType = params.entityType;
    }

    const startDate = getPeriodStartDate(params?.period);
    if (startDate) {
      where.createdAt = { gte: startDate };
    }

    if (params?.search && params.search.trim()) {
      const q = params.search.trim();
      where.OR = [
        { entityName: { contains: q, mode: "insensitive" } },
        { phoneNumber: { contains: q, mode: "insensitive" } },
        { sourcePage: { contains: q, mode: "insensitive" } },
      ];
    }

    const [logs, totalItems] = await Promise.all([
      prisma.callLog.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: pageSize,
      }),
      prisma.callLog.count({ where }),
    ]);

    const totalPages = Math.ceil(totalItems / pageSize) || 1;

    return {
      success: true,
      data: logs.map((l) => ({
        ...l,
        createdAt: l.createdAt.toISOString(),
      })),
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
      pageSize: 20,
      error: "কল লগ লোড করা যায়নি।",
    };
  }
}
