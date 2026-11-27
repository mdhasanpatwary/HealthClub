"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { Transaction } from "@/services/db";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { isMemberTxAllowedAction } from "./systemSettingsActions";
import { updateTag } from "next/cache";
import { PaginatedResult } from "@/types/pagination";
import { createMemberNotification } from "./memberNotificationActions";
import { hasAdminPermission } from "@/lib/permissions";
import { broadcastTransaction, broadcastAdminAlert } from "@/lib/realtimeEmitter";
import { TRANSACTION_SELECT_FIELDS, mapPrismaTransaction } from "@/lib/transactionFormat";
import { getStatsAction } from "./adminStatsActions";

const ADMIN_STATS_TAG = "admin-stats";

export { getStatsAction };

export interface GetPaginatedTransactionsParams {
  page?: number;
  pageSize?: number;
  search?: string;
  memberId?: string;
  partnerId?: string;
}

export async function getPaginatedTransactionsAction(
  params?: GetPaginatedTransactionsParams
): Promise<PaginatedResult<Transaction>> {
  const session = await getSessionUser();
  if (!session) {
    return {
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: params?.pageSize || 10,
    };
  }

  // Non-admins (or admins without view_transactions permission) can only view their own transactions
  const isAdminWithTxPerm = session.role === "admin" && hasAdminPermission(session.adminRole || "super_admin", "view_transactions");
  if (!isAdminWithTxPerm) {
    if (!params?.memberId || session.userId !== params.memberId) {
      return {
        data: [],
        totalItems: 0,
        totalPages: 1,
        currentPage: 1,
        pageSize: params?.pageSize || 10,
      };
    }
  }

  const page = Math.max(1, params?.page || 1);
  const pageSize = Math.max(1, params?.pageSize || 10);
  const search = params?.search?.trim();
  const memberId = params?.memberId;
  const partnerId = params?.partnerId;

  const where: Prisma.TransactionWhereInput = {};
  if (memberId) {
    where.memberId = memberId;
  }
  if (partnerId) {
    where.partnerId = partnerId;
  }
  if (search) {
    where.OR = [
      { memberName: { contains: search, mode: "insensitive" } },
      { memberId: { contains: search, mode: "insensitive" } },
      { partnerName: { contains: search, mode: "insensitive" } },
      { id: { contains: search, mode: "insensitive" } },
    ];
  }

  try {
    const [totalItems, data] = await Promise.all([
      prisma.transaction.count({ where }),
      prisma.transaction.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: TRANSACTION_SELECT_FIELDS,
      }),
    ]);

    const transactions: Transaction[] = data.map(mapPrismaTransaction);

    return {
      data: transactions,
      totalItems,
      totalPages: Math.max(1, Math.ceil(totalItems / pageSize)),
      currentPage: page,
      pageSize,
    };
  } catch (error) {
    logger.error("Error in getPaginatedTransactionsAction:", error);
    return { data: [], totalItems: 0, totalPages: 1, currentPage: 1, pageSize };
  }
}



// --- TRANSACTIONS ACTIONS ---

export async function getTransactionsAction(memberId?: string, limit?: number): Promise<Transaction[]> {
  const session = await getSessionUser();
  if (!session) return [];

  // Security check: non-admins (or admins without view_transactions) can only fetch their own transactions
  const isAdminWithTxPerm = session.role === "admin" && hasAdminPermission(session.adminRole || "super_admin", "view_transactions");
  if (!isAdminWithTxPerm) {
    if (!memberId || session.userId !== memberId) {
      return [];
    }
  }
  try {
    const data = await prisma.transaction.findMany({
      // If memberId is provided, filter at DB level — avoids fetching all rows
      where: memberId ? { memberId } : undefined,
      orderBy: { createdAt: "desc" },
      take: limit ?? (memberId ? 20 : 100),
      select: TRANSACTION_SELECT_FIELDS,
    });

    return data.map(mapPrismaTransaction);
  } catch (error) {
    logger.error("Error in getTransactionsAction:", error);
    return [];
  }
}

export async function addTransactionAction(
  tx: Omit<Transaction, "id" | "date"> & { date?: string }
): Promise<Transaction | { error: string }> {
  const session = await getSessionUser();
  if (!session) return { error: "অননুমোদিত অ্যাক্সেস।" };

  const billAmount = Number(tx.amount);
  if (isNaN(billAmount) || billAmount <= 0) {
    return { error: "সঠিক বিলের পরিমাণ ইনপুট দিন।" };
  }

  const rawSaved = Number(tx.saved);
  if (isNaN(rawSaved) || rawSaved < 0) {
    return { error: "সঠিক ছাড়ের পরিমাণ ইনপুট দিন।" };
  }

  // Enforce max 70% discount limit on platform transactions (allowing high-discount medical/pathology services)
  const maxAllowedSaved = Math.round(billAmount * 0.70);
  const validatedSaved = Math.min(rawSaved, maxAllowedSaved);

  if (session.role === "admin") {
    if (!hasAdminPermission(session.adminRole || "super_admin", "manage_transactions")) {
      return { error: "আপনার ট্রানজেকশন তৈরি করার প্রশাসনিক অনুমতি নেই।" };
    }
  } else {
    const isAllowed = await isMemberTxAllowedAction();
    if (!isAllowed) return { error: "মেম্বার ট্রানজেকশন বর্তমানে অক্ষম করা আছে।" };

    if (session.userId !== tx.memberId) {
      return { error: "আপনি অন্য মেম্বারের জন্য ট্রানজেকশন যোগ করতে পারবেন না।" };
    }
  }

  try {
    // Verify member validity and active status
    const member = await prisma.member.findUnique({
      where: { id: tx.memberId },
      select: { id: true, name: true, status: true, expiryDate: true },
    });

    if (!member) {
      return { error: "মেম্বার খুঁজে পাওয়া যায়নি।" };
    }

    if (session.role !== "admin") {
      if (member.status !== "active") {
        return { error: "মেম্বারশিপটি সক্রিয় নয়।" };
      }
      const currentDate = new Date();
      const expiryDate = new Date(member.expiryDate);
      expiryDate.setHours(23, 59, 59, 999);
      if (expiryDate < currentDate) {
        return { error: "মেম্বারশিপ কার্ডের মেয়াদ শেষ হয়ে গেছে।" };
      }
    }

    const partner = await prisma.partner.findUnique({
      where: { id: tx.partnerId },
      select: { id: true, name: true },
    });

    if (!partner) {
      return { error: "পার্টনার খুঁজে পাওয়া যায়নি।" };
    }

    const newTxId = `tx_${crypto.randomUUID()}`;
    const txDate = tx.date ? new Date(tx.date) : new Date();
    const effectiveDate = isNaN(txDate.getTime()) ? new Date() : txDate;

    let resolvedStaffName: string | null = tx.staffName || null;
    let resolvedDeskName: string | null = tx.deskName || null;
    let resolvedStaffId: string | null = tx.staffId || null;

    if (!resolvedStaffName) {
      if (session.role === "admin") {
        resolvedStaffName = session.adminName || "অ্যাডমিন";
        resolvedDeskName = "অ্যাডমিন প্যানেল";
      } else if (session.role === "partner_staff") {
        resolvedStaffId = session.staffId || null;
        resolvedStaffName = session.staffName || "কাউন্টার স্টাফ";
        resolvedDeskName = session.deskName || "পার্টনার ডেস্ক";
      } else if (session.role === "partner") {
        resolvedStaffName = "হাসপাতাল অ্যাডমিন";
        resolvedDeskName = "মূল কাউন্টার / অ্যাডমিন";
      } else {
        resolvedStaffName = `${member.name} (মেম্বার)`;
        resolvedDeskName = "মেম্বার ড্যাশবোর্ড";
      }
    }

    const data = await prisma.$transaction(async (txPrisma) => {
      // 1. Create transaction
      const newTx = await txPrisma.transaction.create({
        data: {
          id: newTxId,
          memberId: member.id,
          memberName: member.name,
          partnerId: partner.id,
          partnerName: partner.name,
          staffId: resolvedStaffId,
          staffName: resolvedStaffName,
          deskName: resolvedDeskName,
          amount: billAmount,
          saved: validatedSaved,
          date: effectiveDate,
        },
      });

      // 2. Update member totalSaved
      await txPrisma.member.update({
        where: { id: member.id },
        data: {
          totalSaved: {
            increment: validatedSaved,
          },
        },
      });

      return newTx;
    });

    // Invalidate admin stats cache AFTER the DB write succeeds
    updateTag(ADMIN_STATS_TAG);

    // Send in-app notification to the member
    await createMemberNotification({
      memberId: member.id,
      type: "transaction_recorded",
      titleBn: "নতুন ডিসকাউন্ট ট্রানজেকশন যুক্ত হয়েছে",
      titleEn: "New Discount Transaction Recorded",
      messageBn: `"${partner.name}" এ ৳${billAmount} টাকার বিলে আপনি ৳${validatedSaved} সাশ্রয় করেছেন!`,
      messageEn: `You saved ৳${validatedSaved} on a ৳${billAmount} bill at "${partner.name}"!`,
      link: "/dashboard?tab=history",
    });

    // Broadcast real-time transaction event
    broadcastTransaction({
      partnerId: partner.id,
      memberId: member.id,
      transaction: {
        id: data.id,
        amount: data.amount,
        saved: data.saved,
        partnerName: data.partnerName,
        memberName: data.memberName,
        date: data.date.toISOString(),
      },
    });

    broadcastAdminAlert({
      category: "transaction",
      titleBn: `নতুন লেনদেন: ${partner.name} (৳${data.amount})`,
      titleEn: `New Transaction: ${partner.name} (৳${data.amount})`,
      id: data.id,
    });

    return {
      id: data.id,
      memberId: data.memberId,
      memberName: data.memberName,
      partnerId: data.partnerId,
      partnerName: data.partnerName,
      amount: data.amount,
      saved: data.saved,
      date: data.date.toISOString(),
    };
  } catch (error) {
    logger.error("Error in addTransactionAction:", error);
    return { error: "ট্রানজেকশন সংরক্ষণ করতে সমস্যা হয়েছে।" };
  }
}

export interface UpdateTransactionParams {
  id: string;
  memberId?: string;
  partnerId: string;
  amount: number;
  saved: number;
  date?: string;
  staffName?: string;
  deskName?: string;
}

export async function updateTransactionAction(
  params: UpdateTransactionParams
): Promise<Transaction | { error: string }> {
  const session = await getSessionUser();
  if (!session) return { error: "অননুমোদিত অ্যাক্সেস।" };

  const billAmount = Number(params.amount);
  if (isNaN(billAmount) || billAmount <= 0) {
    return { error: "সঠিক বিলের পরিমাণ ইনপুট দিন।" };
  }

  const rawSaved = Number(params.saved);
  if (isNaN(rawSaved) || rawSaved < 0) {
    return { error: "সঠিক ছাড়ের পরিমাণ ইনপুট দিন।" };
  }

  if (rawSaved > billAmount) {
    return { error: "ছাড়ের পরিমাণ মোট বিলের চেয়ে বেশি হতে পারে না।" };
  }

  // Enforce max 70% discount limit on platform transactions
  const maxAllowedSaved = Math.round(billAmount * 0.70);
  const validatedSaved = Math.min(rawSaved, maxAllowedSaved);

  try {
    const existingTx = await prisma.transaction.findUnique({
      where: { id: params.id },
      select: {
        id: true,
        memberId: true,
        staffId: true,
        amount: true,
        saved: true,
      },
    });

    if (!existingTx) {
      return { error: "লেনদেনটি খুঁজে পাওয়া যায়নি।" };
    }

    if (session.role === "admin") {
      if (!hasAdminPermission(session.adminRole || "super_admin", "manage_transactions")) {
        return { error: "আপনার ট্রানজেকশন এডিট করার প্রশাসনিক অনুমতি নেই।" };
      }
    } else {
      const isAllowed = await isMemberTxAllowedAction();
      if (!isAllowed) return { error: "মেম্বার ট্রানজেকশন বর্তমানে অক্ষম করা আছে।" };

      if (session.userId !== existingTx.memberId) {
        return { error: "আপনি কেবল নিজের লেনদেন এডিট করতে পারবেন।" };
      }

      if (existingTx.staffId) {
        return { error: "হাসপাতাল কাউন্টার থেকে ভেরিফাইড লেনদেন সরাসরি এডিট করা সম্ভব নয়।" };
      }
    }

    // Determine target member
    const targetMemberId =
      session.role === "admin" && params.memberId?.trim()
        ? params.memberId.trim()
        : existingTx.memberId;

    const targetMember = await prisma.member.findUnique({
      where: { id: targetMemberId },
      select: { id: true, name: true, status: true, expiryDate: true, totalSaved: true },
    });

    if (!targetMember) {
      return { error: "মেম্বার খুঁজে পাওয়া যায়নি।" };
    }

    if (session.role !== "admin") {
      if (targetMember.status !== "active") {
        return { error: "মেম্বারশিপটি সক্রিয় নয়।" };
      }
      const currentDate = new Date();
      const expiryDate = new Date(targetMember.expiryDate);
      expiryDate.setHours(23, 59, 59, 999);
      if (expiryDate < currentDate) {
        return { error: "মেম্বারশিপ কার্ডের মেয়াদ শেষ হয়ে গেছে।" };
      }
    }

    const partner = await prisma.partner.findUnique({
      where: { id: params.partnerId },
      select: { id: true, name: true },
    });

    if (!partner) {
      return { error: "পার্টনার খুঁজে পাওয়া যায়নি।" };
    }

    const updated = await prisma.$transaction(async (txPrisma) => {
      if (targetMember.id === existingTx.memberId) {
        // Same member: adjust savings delta
        const savedDiff = validatedSaved - existingTx.saved;
        if (savedDiff !== 0) {
          const currentMember = await txPrisma.member.findUnique({
            where: { id: existingTx.memberId },
            select: { totalSaved: true },
          });
          const newTotalSaved = Math.max(0, (currentMember?.totalSaved ?? 0) + savedDiff);
          await txPrisma.member.update({
            where: { id: existingTx.memberId },
            data: { totalSaved: newTotalSaved },
          });
        }
      } else {
        // Admin changed member
        const oldMember = await txPrisma.member.findUnique({
          where: { id: existingTx.memberId },
          select: { totalSaved: true },
        });
        await txPrisma.member.update({
          where: { id: existingTx.memberId },
          data: { totalSaved: Math.max(0, (oldMember?.totalSaved ?? 0) - existingTx.saved) },
        });
        await txPrisma.member.update({
          where: { id: targetMember.id },
          data: { totalSaved: { increment: validatedSaved } },
        });
      }

      const updatePayload: Prisma.TransactionUncheckedUpdateInput = {
        memberId: targetMember.id,
        memberName: targetMember.name,
        partnerId: partner.id,
        partnerName: partner.name,
        amount: billAmount,
        saved: validatedSaved,
      };

      if (params.date) {
        const parsedDate = new Date(params.date);
        if (!isNaN(parsedDate.getTime())) {
          updatePayload.date = parsedDate;
        }
      }

      if (params.staffName !== undefined) {
        updatePayload.staffName = params.staffName;
      }
      if (params.deskName !== undefined) {
        updatePayload.deskName = params.deskName;
      }

      const txRecord = await txPrisma.transaction.update({
        where: { id: existingTx.id },
        data: updatePayload,
        select: TRANSACTION_SELECT_FIELDS,
      });

      return txRecord;
    });

    // Invalidate admin stats cache
    updateTag(ADMIN_STATS_TAG);

    return mapPrismaTransaction(updated);
  } catch (error) {
    logger.error("Error in updateTransactionAction:", error);
    return { error: "লেনদেন আপডেট করতে সমস্যা হয়েছে।" };
  }
}

