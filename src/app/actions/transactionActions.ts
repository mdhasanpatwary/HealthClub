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
import {
  getPaginatedTransactions,
  getTransactions,
  type GetPaginatedTransactionsParams,
} from "@/dal/transactionQueries";

const ADMIN_STATS_TAG = "admin-stats";

export { getStatsAction };
export type { GetPaginatedTransactionsParams };

export async function getPaginatedTransactionsAction(
  params?: GetPaginatedTransactionsParams
): Promise<PaginatedResult<Transaction>> {
  return getPaginatedTransactions(params);
}

// --- TRANSACTIONS ACTIONS ---

export async function getTransactionsAction(memberId?: string, limit?: number): Promise<Transaction[]> {
  return getTransactions(memberId, limit);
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
    const updated = await prisma.$transaction(async (txPrisma) => {
      // 1. Fetch existing transaction INSIDE the atomic transaction boundary
      const existingTx = await txPrisma.transaction.findUnique({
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
        throw new Error("NOT_FOUND");
      }

      if (session.role === "admin") {
        if (!hasAdminPermission(session.adminRole || "super_admin", "manage_transactions")) {
          throw new Error("FORBIDDEN_ADMIN");
        }
      } else {
        const isAllowed = await isMemberTxAllowedAction();
        if (!isAllowed) throw new Error("TX_DISABLED");

        if (session.userId !== existingTx.memberId) {
          throw new Error("FORBIDDEN_NOT_OWNER");
        }

        if (existingTx.staffId) {
          throw new Error("FORBIDDEN_VERIFIED_STAFF");
        }
      }

      // Determine target member
      const targetMemberId =
        session.role === "admin" && params.memberId?.trim()
          ? params.memberId.trim()
          : existingTx.memberId;

      const targetMember = await txPrisma.member.findUnique({
        where: { id: targetMemberId },
        select: { id: true, name: true, status: true, expiryDate: true },
      });

      if (!targetMember) {
        throw new Error("MEMBER_NOT_FOUND");
      }

      if (session.role !== "admin") {
        if (targetMember.status !== "active") {
          throw new Error("MEMBER_INACTIVE");
        }
        const currentDate = new Date();
        const expiryDate = new Date(targetMember.expiryDate);
        expiryDate.setHours(23, 59, 59, 999);
        if (expiryDate < currentDate) {
          throw new Error("MEMBER_EXPIRED");
        }
      }

      const partner = await txPrisma.partner.findUnique({
        where: { id: params.partnerId },
        select: { id: true, name: true },
      });

      if (!partner) {
        throw new Error("PARTNER_NOT_FOUND");
      }

      if (targetMember.id === existingTx.memberId) {
        // Same member: adjust savings delta using atomic Prisma increment/decrement
        const savedDiff = validatedSaved - existingTx.saved;
        if (savedDiff !== 0) {
          await txPrisma.member.update({
            where: { id: existingTx.memberId },
            data: {
              totalSaved: {
                increment: savedDiff,
              },
            },
          });
        }
      } else {
        // Admin changed transaction to a different member:
        // Atomically decrement old member and increment new member
        await txPrisma.member.update({
          where: { id: existingTx.memberId },
          data: {
            totalSaved: {
              decrement: existingTx.saved,
            },
          },
        });
        await txPrisma.member.update({
          where: { id: targetMember.id },
          data: {
            totalSaved: {
              increment: validatedSaved,
            },
          },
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
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "";
    if (msg === "NOT_FOUND") return { error: "লেনদেনটি খুঁজে পাওয়া যায়নি।" };
    if (msg === "FORBIDDEN_ADMIN") return { error: "আপনার ট্রানজেকশন এডিট করার প্রশাসনিক অনুমতি নেই।" };
    if (msg === "TX_DISABLED") return { error: "মেম্বার ট্রানজেকশন বর্তমানে অক্ষম করা আছে।" };
    if (msg === "FORBIDDEN_NOT_OWNER") return { error: "আপনি কেবল নিজের লেনদেন এডিট করতে পারবেন।" };
    if (msg === "FORBIDDEN_VERIFIED_STAFF") return { error: "হাসপাতাল কাউন্টার থেকে ভেরিফাইড লেনদেন সরাসরি এডিট করা সম্ভব নয়।" };
    if (msg === "MEMBER_NOT_FOUND") return { error: "মেম্বার খুঁজে পাওয়া যায়নি।" };
    if (msg === "MEMBER_INACTIVE") return { error: "মেম্বারশিপটি সক্রিয় নয়।" };
    if (msg === "MEMBER_EXPIRED") return { error: "মেম্বারশিপ কার্ডের মেয়াদ শেষ হয়ে গেছে।" };
    if (msg === "PARTNER_NOT_FOUND") return { error: "পার্টনার খুঁজে পাওয়া যায়নি।" };

    logger.error("Error in updateTransactionAction:", error);
    return { error: "লেনদেন আপডেট করতে সমস্যা হয়েছে।" };
  }
}

