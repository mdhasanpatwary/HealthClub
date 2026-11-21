"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/client/client";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { revalidatePath, updateTag } from "next/cache";
import { invalidateMemoryCacheByTag } from "@/lib/memoryCache";
import { hospitalBillSchema, HospitalBillInput } from "@/lib/validations/hospitalBill";

function revalidateHospitalBillCaches() {
  try {
    invalidateMemoryCacheByTag("admin-stats");
    updateTag("admin-stats");
  } catch (err) {
    logger.warn("Failed to invalidate admin-stats cache tag:", err);
  }
}

export interface HospitalBillRecord {
  id: string;
  partnerId: string;
  partnerName: string;
  amount: number;
  receivedAt: Date | string;
  method: string | null;
  notes: string | null;
  createdAt: Date | string;
}

export interface GetHospitalBillsParams {
  partnerId?: string;
  yearMonth?: string; // e.g. "2026-11"
  page?: number;
  pageSize?: number;
}

export interface HospitalBillStats {
  totalAmount: number;
  totalEntries: number;
  thisMonthAmount: number;
  thisMonthEntries: number;
  partnerCount: number;
  partnerBreakdown: Array<{
    partnerId: string;
    partnerName: string;
    totalAmount: number;
    count: number;
  }>;
}

/**
 * Fetch paginated hospital bills with optional partner and month filters.
 */
export async function getHospitalBillsAction(params?: GetHospitalBillsParams) {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।", data: [], totalItems: 0, totalPages: 1 };
  }

  try {
    const page = Math.max(1, params?.page || 1);
    const pageSize = Math.max(1, Math.min(100, params?.pageSize || 20));
    const skip = (page - 1) * pageSize;

    const where: Prisma.HospitalBillWhereInput = {};

    if (params?.partnerId && params.partnerId !== "all") {
      where.partnerId = params.partnerId;
    }

    if (params?.yearMonth && params.yearMonth !== "all") {
      const [year, month] = params.yearMonth.split("-").map(Number);
      if (year && month) {
        const start = new Date(Date.UTC(year, month - 1, 1));
        const end = new Date(Date.UTC(year, month, 1));
        where.receivedAt = {
          gte: start,
          lt: end,
        };
      }
    }

    const [bills, totalItems] = await Promise.all([
      prisma.hospitalBill.findMany({
        where,
        orderBy: { receivedAt: "desc" },
        skip,
        take: pageSize,
        select: {
          id: true,
          partnerId: true,
          partnerName: true,
          amount: true,
          receivedAt: true,
          method: true,
          notes: true,
          createdAt: true,
        },
      }),
      prisma.hospitalBill.count({ where }),
    ]);

    const totalPages = Math.ceil(totalItems / pageSize) || 1;

    return {
      success: true,
      data: bills.map((b) => ({
        ...b,
        receivedAt: b.receivedAt.toISOString(),
        createdAt: b.createdAt.toISOString(),
      })),
      totalItems,
      totalPages,
      currentPage: page,
      pageSize,
    };
  } catch (error) {
    if ((error as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") {
      throw error;
    }
    logger.error("Error fetching hospital bills", { error });
    return { success: false, error: "বিল তালিকা লোড করতে সমস্যা হয়েছে।", data: [], totalItems: 0, totalPages: 1 };
  }
}

/**
 * Fetch overall summary stats for hospital bill collections.
 */
export async function getHospitalBillStatsAction(): Promise<{
  success: boolean;
  stats: HospitalBillStats;
  error?: string;
}> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return {
      success: false,
      stats: {
        totalAmount: 0,
        totalEntries: 0,
        thisMonthAmount: 0,
        thisMonthEntries: 0,
        partnerCount: 0,
        partnerBreakdown: [],
      },
      error: "অননুমোদিত অ্যাক্সেস।",
    };
  }

  try {
    const now = new Date();
    const currentYear = now.getUTCFullYear();
    const currentMonth = now.getUTCMonth();
    const startOfMonth = new Date(Date.UTC(currentYear, currentMonth, 1));
    const startOfNextMonth = new Date(Date.UTC(currentYear, currentMonth + 1, 1));

    const [totalAggregate, thisMonthAggregate, partnerGroup] = await Promise.all([
      prisma.hospitalBill.aggregate({
        _sum: { amount: true },
        _count: { id: true },
      }),
      prisma.hospitalBill.aggregate({
        where: {
          receivedAt: {
            gte: startOfMonth,
            lt: startOfNextMonth,
          },
        },
        _sum: { amount: true },
        _count: { id: true },
      }),
      prisma.hospitalBill.groupBy({
        by: ["partnerId", "partnerName"],
        _sum: { amount: true },
        _count: { id: true },
        orderBy: {
          _sum: {
            amount: "desc",
          },
        },
      }),
    ]);

    const partnerBreakdown = partnerGroup.map((item) => ({
      partnerId: item.partnerId,
      partnerName: item.partnerName,
      totalAmount: item._sum.amount || 0,
      count: item._count.id,
    }));

    return {
      success: true,
      stats: {
        totalAmount: totalAggregate._sum.amount || 0,
        totalEntries: totalAggregate._count.id || 0,
        thisMonthAmount: thisMonthAggregate._sum.amount || 0,
        thisMonthEntries: thisMonthAggregate._count.id || 0,
        partnerCount: partnerBreakdown.length,
        partnerBreakdown,
      },
    };
  } catch (error) {
    if ((error as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") {
      throw error;
    }
    logger.error("Error fetching hospital bill stats", { error });
    return {
      success: false,
      stats: {
        totalAmount: 0,
        totalEntries: 0,
        thisMonthAmount: 0,
        thisMonthEntries: 0,
        partnerCount: 0,
        partnerBreakdown: [],
      },
      error: "পরিসংখ্যান লোড করা যায়নি।",
    };
  }
}

/**
 * Create a new hospital bill entry.
 */
export async function createHospitalBillAction(input: HospitalBillInput) {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস। অনুগ্রহ করে আবার লগইন করুন।" };
  }

  try {
    const parsed = hospitalBillSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message || "ইনপুট সঠিক নয়।" };
    }

    const { partnerId, amount, receivedAt, method, notes } = parsed.data;

    // Fetch partner details for accurate denormalized partnerName
    const partner = await prisma.partner.findUnique({
      where: { id: partnerId },
      select: { id: true, name: true },
    });

    if (!partner) {
      return { success: false, error: "নির্বাচিত হাসপাতালটি খুঁজে পাওয়া যায়নি।" };
    }

    const bill = await prisma.hospitalBill.create({
      data: {
        partnerId: partner.id,
        partnerName: partner.name,
        amount,
        receivedAt: new Date(receivedAt),
        method: method || "cash",
        notes: notes?.trim() || null,
      },
    });

    revalidatePath("/admin/hospital-bills");
    revalidatePath("/admin");
    revalidateHospitalBillCaches();

    return {
      success: true,
      data: {
        ...bill,
        receivedAt: bill.receivedAt.toISOString(),
        createdAt: bill.createdAt.toISOString(),
      },
    };
  } catch (error) {
    if ((error as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") {
      throw error;
    }
    logger.error("Error creating hospital bill", { error });
    return { success: false, error: "বিল এন্ট্রি সংরক্ষণ করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Update an existing hospital bill entry.
 */
export async function updateHospitalBillAction(id: string, input: HospitalBillInput) {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    const parsed = hospitalBillSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message || "ইনপুট সঠিক নয়।" };
    }

    const { partnerId, amount, receivedAt, method, notes } = parsed.data;

    const partner = await prisma.partner.findUnique({
      where: { id: partnerId },
      select: { id: true, name: true },
    });

    if (!partner) {
      return { success: false, error: "নির্বাচিত হাসপাতালটি খুঁজে পাওয়া যায়নি।" };
    }

    const updated = await prisma.hospitalBill.update({
      where: { id },
      data: {
        partnerId: partner.id,
        partnerName: partner.name,
        amount,
        receivedAt: new Date(receivedAt),
        method: method || "cash",
        notes: notes?.trim() || null,
      },
    });

    revalidatePath("/admin/hospital-bills");
    revalidatePath("/admin");
    revalidateHospitalBillCaches();

    return {
      success: true,
      data: {
        ...updated,
        receivedAt: updated.receivedAt.toISOString(),
        createdAt: updated.createdAt.toISOString(),
      },
    };
  } catch (error) {
    if ((error as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") {
      throw error;
    }
    logger.error("Error updating hospital bill", { error, id });
    return { success: false, error: "বিল এন্ট্রি আপডেট করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Delete a hospital bill entry.
 */
export async function deleteHospitalBillAction(id: string) {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    await prisma.hospitalBill.delete({
      where: { id },
    });

    revalidatePath("/admin/hospital-bills");
    revalidatePath("/admin");
    revalidateHospitalBillCaches();

    return { success: true };
  } catch (error) {
    if ((error as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") {
      throw error;
    }
    logger.error("Error deleting hospital bill", { error, id });
    return { success: false, error: "বিল এন্ট্রি মুছে ফেলতে সমস্যা হয়েছে।" };
  }
}
