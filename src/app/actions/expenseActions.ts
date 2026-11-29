"use server";

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { revalidatePath, updateTag } from "next/cache";
import { invalidateMemoryCacheByTag } from "@/lib/memoryCache";
import { expenseSchema, ExpenseInput } from "@/lib/validations/expense";
import {
  getPaginatedExpenses,
  getExpenseStats,
  GetExpensesParams,
  ExpenseRecord,
  ExpenseStats,
  EXPENSE_SELECT_FIELDS,
} from "@/dal/expenseQueries";

export type { ExpenseRecord, ExpenseStats, GetExpensesParams };

function revalidateExpenseCaches() {
  try {
    invalidateMemoryCacheByTag("admin-stats");
    updateTag("admin-stats");
  } catch (err) {
    logger.warn("Failed to invalidate admin-stats cache tag:", err);
  }
}

/**
 * Fetch paginated expenses with filters.
 */
export async function getExpensesAction(params?: GetExpensesParams) {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    const res = await getPaginatedExpenses(params);
    return {
      success: true,
      data: res.data.map((item) => ({
        ...item,
        date: item.date instanceof Date ? item.date.toISOString() : String(item.date),
        createdAt: item.createdAt instanceof Date ? item.createdAt.toISOString() : String(item.createdAt),
        updatedAt: item.updatedAt instanceof Date ? item.updatedAt.toISOString() : String(item.updatedAt),
      })),
      totalItems: res.totalItems,
      totalPages: res.totalPages,
      currentPage: res.currentPage,
      pageSize: res.pageSize,
    };
  } catch (error) {
    logger.error("Error in getExpensesAction:", error);
    return { success: false, error: "খরচের তালিকা লোড করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Fetch expense statistics (totals, this month, category breakdown).
 */
export async function getExpenseStatsAction() {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    const stats = await getExpenseStats();
    return { success: true, stats };
  } catch (error) {
    logger.error("Error in getExpenseStatsAction:", error);
    return { success: false, error: "পরিসংখ্যান লোড করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Record a new expense.
 */
export async function createExpenseAction(input: ExpenseInput) {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস। অনুগ্রহ করে আবার লগইন করুন।" };
  }

  try {
    const parsed = expenseSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message || "তথ্য সঠিক নয়।" };
    }

    const { title, amount, category, paymentMethod, date, voucherNo, note, recordedBy } = parsed.data;

    const expense = await prisma.expense.create({
      data: {
        title,
        amount,
        category,
        paymentMethod,
        date: new Date(date),
        voucherNo: voucherNo?.trim() || null,
        note: note?.trim() || null,
        recordedBy: recordedBy?.trim() || session.adminName || session.adminEmail || "Admin",
      },
      select: EXPENSE_SELECT_FIELDS,
    });

    revalidatePath("/admin/expenses");
    revalidatePath("/admin");
    revalidateExpenseCaches();

    return {
      success: true,
      data: {
        ...expense,
        date: expense.date.toISOString(),
        createdAt: expense.createdAt.toISOString(),
        updatedAt: expense.updatedAt.toISOString(),
      },
    };
  } catch (error) {
    if ((error as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") {
      throw error;
    }
    logger.error("Error creating expense:", error);
    return { success: false, error: "নতুন খরচ সংরক্ষণ করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Update an existing expense record.
 */
export async function updateExpenseAction(id: string, input: ExpenseInput) {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    const parsed = expenseSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message || "তথ্য সঠিক নয়।" };
    }

    const { title, amount, category, paymentMethod, date, voucherNo, note, recordedBy } = parsed.data;

    const updated = await prisma.expense.update({
      where: { id },
      data: {
        title,
        amount,
        category,
        paymentMethod,
        date: new Date(date),
        voucherNo: voucherNo?.trim() || null,
        note: note?.trim() || null,
        recordedBy: recordedBy?.trim() || null,
      },
      select: EXPENSE_SELECT_FIELDS,
    });

    revalidatePath("/admin/expenses");
    revalidatePath("/admin");
    revalidateExpenseCaches();

    return {
      success: true,
      data: {
        ...updated,
        date: updated.date.toISOString(),
        createdAt: updated.createdAt.toISOString(),
        updatedAt: updated.updatedAt.toISOString(),
      },
    };
  } catch (error) {
    if ((error as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") {
      throw error;
    }
    logger.error("Error updating expense:", { error, id });
    return { success: false, error: "খরচ এন্ট্রি আপডেট করতে সমস্যা হয়েছে।" };
  }
}

/**
 * Delete an expense record.
 */
export async function deleteExpenseAction(id: string) {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    await prisma.expense.delete({
      where: { id },
    });

    revalidatePath("/admin/expenses");
    revalidatePath("/admin");
    revalidateExpenseCaches();

    return { success: true };
  } catch (error) {
    if ((error as { digest?: string })?.digest === "DYNAMIC_SERVER_USAGE") {
      throw error;
    }
    logger.error("Error deleting expense:", { error, id });
    return { success: false, error: "খরচ এন্ট্রি মুছে ফেলতে সমস্যা হয়েছে।" };
  }
}
