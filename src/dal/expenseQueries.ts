import "server-only";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";

export interface ExpenseRecord {
  id: string;
  title: string;
  amount: number;
  category: string;
  paymentMethod: string;
  date: Date | string;
  voucherNo: string | null;
  note: string | null;
  recordedBy: string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface GetExpensesParams {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: string;
  paymentMethod?: string;
  yearMonth?: string; // YYYY-MM
  startDate?: string;
  endDate?: string;
}

export interface ExpenseCategoryBreakdown {
  category: string;
  totalAmount: number;
  count: number;
}

export interface ExpenseStats {
  totalAmount: number;
  totalEntries: number;
  thisMonthAmount: number;
  thisMonthEntries: number;
  todayAmount: number;
  todayEntries: number;
  totalRevenue: number;
  netBalance: number;
  categoryBreakdown: ExpenseCategoryBreakdown[];
}

export const EXPENSE_SELECT_FIELDS = {
  id: true,
  title: true,
  amount: true,
  category: true,
  paymentMethod: true,
  date: true,
  voucherNo: true,
  note: true,
  recordedBy: true,
  createdAt: true,
  updatedAt: true,
} as const;

export async function getPaginatedExpenses(params?: GetExpensesParams) {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return {
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: 20,
    };
  }

  const page = Math.max(1, params?.page || 1);
  const pageSize = Math.min(100, Math.max(1, params?.pageSize || 20));
  const skip = (page - 1) * pageSize;

  const where: Prisma.ExpenseWhereInput = {};

  if (params?.category && params.category !== "all") {
    where.category = params.category;
  }

  if (params?.paymentMethod && params.paymentMethod !== "all") {
    where.paymentMethod = params.paymentMethod;
  }

  if (params?.yearMonth && params.yearMonth !== "all") {
    const [yearStr, monthStr] = params.yearMonth.split("-");
    const year = parseInt(yearStr, 10);
    const month = parseInt(monthStr, 10);
    if (!isNaN(year) && !isNaN(month)) {
      const startOfMonth = new Date(year, month - 1, 1);
      const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999);
      where.date = {
        gte: startOfMonth,
        lte: endOfMonth,
      };
    }
  } else if (params?.startDate || params?.endDate) {
    where.date = {};
    if (params.startDate) {
      where.date.gte = new Date(params.startDate);
    }
    if (params.endDate) {
      const end = new Date(params.endDate);
      end.setHours(23, 59, 59, 999);
      where.date.lte = end;
    }
  }

  if (params?.search && params.search.trim()) {
    const term = params.search.trim();
    where.OR = [
      { title: { contains: term, mode: "insensitive" } },
      { voucherNo: { contains: term, mode: "insensitive" } },
      { note: { contains: term, mode: "insensitive" } },
      { recordedBy: { contains: term, mode: "insensitive" } },
    ];
  }

  try {
    const [totalItems, items] = await Promise.all([
      prisma.expense.count({ where }),
      prisma.expense.findMany({
        where,
        select: EXPENSE_SELECT_FIELDS,
        orderBy: [{ date: "desc" }, { createdAt: "desc" }],
        skip,
        take: pageSize,
      }),
    ]);

    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

    return {
      data: items as ExpenseRecord[],
      totalItems,
      totalPages,
      currentPage: page,
      pageSize,
    };
  } catch (error) {
    logger.error("Failed to query expenses from database:", error);
    return {
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: page,
      pageSize,
    };
  }
}

export async function getExpenseStats(): Promise<ExpenseStats> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return {
      totalAmount: 0,
      totalEntries: 0,
      thisMonthAmount: 0,
      thisMonthEntries: 0,
      todayAmount: 0,
      todayEntries: 0,
      totalRevenue: 0,
      netBalance: 0,
      categoryBreakdown: [],
    };
  }

  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const [totalAgg, thisMonthAgg, todayAgg, categoryGroups, hospitalBillsAgg, activePremiumCount] = await Promise.all([
      prisma.expense.aggregate({
        _sum: { amount: true },
        _count: { id: true },
      }),
      prisma.expense.aggregate({
        where: { date: { gte: startOfMonth } },
        _sum: { amount: true },
        _count: { id: true },
      }),
      prisma.expense.aggregate({
        where: { date: { gte: startOfToday } },
        _sum: { amount: true },
        _count: { id: true },
      }),
      prisma.expense.groupBy({
        by: ["category"],
        _sum: { amount: true },
        _count: { id: true },
        orderBy: { _sum: { amount: "desc" } },
      }),
      prisma.hospitalBill.aggregate({
        _sum: { amount: true },
      }),
      prisma.member.count({
        where: { tier: "premium", status: "active" },
      }),
    ]);

    const categoryBreakdown: ExpenseCategoryBreakdown[] = categoryGroups.map((g) => ({
      category: g.category,
      totalAmount: g._sum.amount || 0,
      count: g._count.id || 0,
    }));

    const totalExpense = totalAgg._sum.amount || 0;
    const totalHospitalBills = hospitalBillsAgg._sum.amount || 0;
    const totalSubscriptions = activePremiumCount * 500;
    const totalRevenue = totalHospitalBills + totalSubscriptions;
    const netBalance = totalRevenue - totalExpense;

    return {
      totalAmount: totalExpense,
      totalEntries: totalAgg._count.id || 0,
      thisMonthAmount: thisMonthAgg._sum.amount || 0,
      thisMonthEntries: thisMonthAgg._count.id || 0,
      todayAmount: todayAgg._sum.amount || 0,
      todayEntries: todayAgg._count.id || 0,
      totalRevenue,
      netBalance,
      categoryBreakdown,
    };
  } catch (error) {
    logger.error("Failed to calculate expense stats:", error);
    return {
      totalAmount: 0,
      totalEntries: 0,
      thisMonthAmount: 0,
      thisMonthEntries: 0,
      todayAmount: 0,
      todayEntries: 0,
      totalRevenue: 0,
      netBalance: 0,
      categoryBreakdown: [],
    };
  }
}
