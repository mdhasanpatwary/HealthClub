"use server";

import { prisma, withDbRetry } from "@/lib/prisma";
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
    const member = await withDbRetry(() =>
      prisma.member.findUnique({
        where: { id: tx.memberId },
        select: { id: true, name: true, status: true, expiryDate: true },
      })
    );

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

    const partner = await withDbRetry(() =>
      prisma.partner.findUnique({
        where: { id: tx.partnerId },
        select: { id: true, name: true },
      })
    );

    if (!partner) {
      return { error: "পার্টনার খুঁজে পাওয়া যায়নি।" };
    }

    const newTxId = `tx_${crypto.randomUUID()}`;
    const txDate = tx.date ? new Date(tx.date) : new Date();
    const effectiveDate = isNaN(txDate.getTime()) ? new Date() : txDate;

    const isMemberSelfSubmitted =
      session.role !== "admin" && session.role !== "partner" && session.role !== "partner_staff";

    let resolvedStaffName: string | null = tx.staffName || null;
    let resolvedDeskName: string | null = tx.deskName || null;
    let resolvedStaffId: string | null = tx.staffId || null;

    if (!resolvedStaffName || isMemberSelfSubmitted) {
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
        resolvedStaffName = `${member.name} (স্বঘোষিত / যাচাই অপেক্ষমান)`;
        resolvedDeskName = "মেম্বার ড্যাশবোর্ড (pending_verification)";
        resolvedStaffId = null;
      }
    }

    const data = await withDbRetry(() =>
      prisma.$transaction(async (txPrisma) => {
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

        // 2. Only update member totalSaved for verified transactions (admin/partner counter).
        // Unverified member self-submissions do not artificially inflate totalSaved.
        if (!isMemberSelfSubmitted) {
          await txPrisma.member.update({
            where: { id: member.id },
            data: {
              totalSaved: {
                increment: validatedSaved,
              },
            },
          });
        }

        return newTx;
      })
    );

    // Post-commit side-effects: Isolate non-blocking notifications, cache tags,
    // and telemetry broadcasts so any ancillary failure never rolls back or falsely
    // claims the already-committed transaction failed.
    try {
      updateTag(ADMIN_STATS_TAG);
    } catch (tagErr) {
      logger.warn("[addTransactionAction] Non-critical cache invalidation error:", tagErr);
    }

    // Send in-app notification to the member (isolated side-effect)
    try {
      if (isMemberSelfSubmitted) {
        await createMemberNotification({
          memberId: member.id,
          type: "transaction_recorded",
          titleBn: "ডিসকাউন্ট দাবি জমা হয়েছে (যাচাই অপেক্ষমান)",
          titleEn: "Discount Claim Submitted (Pending Verification)",
          messageBn: `"${partner.name}" এ ৳${billAmount} টাকার বিলে আপনার ৳${validatedSaved} ছাড়ের দাবি জমা হয়েছে। হাসপাতাল বা অ্যাডমিন যাচাইয়ের পর সাশ্রয় ও রিভিউ সক্রিয় হবে।`,
          messageEn: `Your discount claim of ৳${validatedSaved} on a ৳${billAmount} bill at "${partner.name}" has been submitted for partner/admin verification.`,
          link: "/dashboard?tab=history",
        });
      } else {
        await createMemberNotification({
          memberId: member.id,
          type: "transaction_recorded",
          titleBn: "নতুন ডিসকাউন্ট ট্রানজেকশন যুক্ত হয়েছে",
          titleEn: "New Discount Transaction Recorded",
          messageBn: `"${partner.name}" এ ৳${billAmount} টাকার বিলে আপনি ৳${validatedSaved} সাশ্রয় করেছেন!`,
          messageEn: `You saved ৳${validatedSaved} on a ৳${billAmount} bill at "${partner.name}"!`,
          link: "/dashboard?tab=history",
        });
      }
    } catch (notifErr) {
      logger.warn("[addTransactionAction] Non-critical notification error:", notifErr);
    }

    // Broadcast real-time transaction event (isolated side-effect)
    try {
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
    } catch (broadcastErr) {
      logger.warn("[addTransactionAction] Non-critical broadcastTransaction error:", broadcastErr);
    }

    try {
      broadcastAdminAlert({
        category: "transaction",
        titleBn: isMemberSelfSubmitted
          ? `মেম্বার ডিসকাউন্ট দাবি (যাচাই অপেক্ষমান): ${member.name} (${partner.name})`
          : `নতুন লেনদেন: ${partner.name} (৳${data.amount})`,
        titleEn: isMemberSelfSubmitted
          ? `Member Discount Claim (Pending): ${member.name} (${partner.name})`
          : `New Transaction: ${partner.name} (৳${data.amount})`,
        id: data.id,
      });
    } catch (alertErr) {
      logger.warn("[addTransactionAction] Non-critical broadcastAdminAlert error:", alertErr);
    }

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
    const updated = await withDbRetry(() =>
      prisma.$transaction(async (txPrisma) => {
        // 1. Fetch existing transaction INSIDE the atomic transaction boundary
        const existingTx = await txPrisma.transaction.findUnique({
        where: { id: params.id },
        select: {
          id: true,
          memberId: true,
          staffId: true,
          staffName: true,
          deskName: true,
          amount: true,
          saved: true,
        },
      });

      if (!existingTx) {
        throw new Error("NOT_FOUND");
      }

      const isExistingPending =
        existingTx.deskName?.includes("pending_verification") ||
        existingTx.deskName?.includes("অপেক্ষমান") ||
        existingTx.deskName === "মেম্বার ড্যাশবোর্ড" ||
        existingTx.staffName?.includes("(মেম্বার)") ||
        existingTx.staffName?.includes("(স্বঘোষিত");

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

        if (existingTx.staffId || !isExistingPending) {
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

      if (!isExistingPending) {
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
      } else if (session.role === "admin") {
        // Admin updating/verifying a previously pending member transaction:
        const isStillPending =
          params.deskName?.includes("pending_verification") ||
          params.deskName?.includes("অপেক্ষমান") ||
          params.deskName === "মেম্বার ড্যাশবোর্ড" ||
          params.staffName?.includes("(মেম্বার)") ||
          params.staffName?.includes("(স্বঘোষিত");

        if (!isStillPending) {
          await txPrisma.member.update({
            where: { id: targetMember.id },
            data: {
              totalSaved: {
                increment: validatedSaved,
              },
            },
          });
        }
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
    }));

    // Post-commit side-effect: Invalidate admin stats cache safely
    try {
      updateTag(ADMIN_STATS_TAG);
    } catch (tagErr) {
      logger.warn("[updateTransactionAction] Non-critical cache invalidation error:", tagErr);
    }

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

/**
 * Approves and verifies a member self-submitted transaction by partner or admin.
 * Increments member's totalSaved and marks deskName/staffName as verified.
 */
export async function approveMemberTransactionAction(
  transactionId: string
): Promise<{ success: boolean; error?: string }> {
  const session = await getSessionUser();
  if (!session) return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };

  const isAdmin = session.role === "admin";
  const isPartner = session.role === "partner" || session.role === "partner_staff";

  if (!isAdmin && !isPartner) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র পার্টনার বা অ্যাডমিন লেনদেন অনুমোদন করতে পারেন।" };
  }

  if (isAdmin && !hasAdminPermission(session.adminRole || "super_admin", "manage_transactions")) {
    return { success: false, error: "আপনার ট্রানজেকশন অনুমোদন করার প্রশাসনিক অনুমতি নেই।" };
  }

  const partnerId = isPartner
    ? (session.role === "partner_staff" ? session.partnerId || session.userId : session.userId)
    : null;

  try {
    const tx = await withDbRetry(() =>
      prisma.transaction.findUnique({
        where: { id: transactionId },
        select: {
          id: true,
          memberId: true,
          partnerId: true,
          partnerName: true,
          amount: true,
          saved: true,
          deskName: true,
          staffName: true,
        },
      })
    );

    if (!tx) {
      return { success: false, error: "লেনদেনটি খুঁজে পাওয়া যায়নি।" };
    }

    if (isPartner && tx.partnerId !== partnerId) {
      return { success: false, error: "আপনি কেবল আপনার প্রতিষ্ঠানের লেনদেন অনুমোদন করতে পারবেন।" };
    }

    const isPending =
      tx.deskName?.includes("pending_verification") ||
      tx.deskName?.includes("অপেক্ষমান") ||
      tx.deskName === "মেম্বার ড্যাশবোর্ড" ||
      tx.staffName?.includes("(মেম্বার)") ||
      tx.staffName?.includes("(স্বঘোষিত");

    if (!isPending) {
      return { success: false, error: "এই লেনদেনটি ইতিমধ্যে অনুমোদিত বা কাউন্টার ভেরিফাইড।" };
    }

    let approvedStaffName = "হাসপাতাল অনুমোদিত";
    let approvedDeskName = "পার্টনার ভেরিফাইড ডেস্ক";
    let approvedStaffId: string | null = null;

    if (isAdmin) {
      approvedStaffName = `${session.adminName || "অ্যাডমিন"} (অনুমোদিত)`;
      approvedDeskName = "অ্যাডমিন প্যানেল";
    } else if (session.role === "partner_staff") {
      approvedStaffId = session.staffId || null;
      approvedStaffName = `${session.staffName || "কাউন্টার স্টাফ"} (অনুমোদিত)`;
      approvedDeskName = session.deskName || "পার্টনার ডেস্ক";
    }

    await withDbRetry(() =>
      prisma.$transaction(async (txPrisma) => {
        // 1. Update transaction as verified
        await txPrisma.transaction.update({
          where: { id: tx.id },
          data: {
            staffId: approvedStaffId,
            staffName: approvedStaffName,
            deskName: approvedDeskName,
          },
        });

        // 2. Increment member totalSaved
        await txPrisma.member.update({
          where: { id: tx.memberId },
          data: {
            totalSaved: {
              increment: tx.saved,
            },
          },
        });
      })
    );

    // Post-commit side-effects: Isolate cache invalidation and notification
    // so any failure in them never falsely marks the approved transaction as failed.
    try {
      updateTag(ADMIN_STATS_TAG);
    } catch (tagErr) {
      logger.warn("[approveMemberTransactionAction] Non-critical cache invalidation error:", tagErr);
    }

    // Notify member of approval (isolated side-effect)
    try {
      await createMemberNotification({
        memberId: tx.memberId,
        type: "transaction_recorded",
        titleBn: "ডিসকাউন্ট লেনদেন অনুমোদিত হয়েছে",
        titleEn: "Discount Transaction Approved",
        messageBn: `"${tx.partnerName}" এ আপনার ৳${tx.amount} টাকার বিলে ৳${tx.saved} সাশ্রয় অনুমোদিত হয়েছে! এখন আপনি রিভিউ প্রদান করতে পারবেন।`,
        messageEn: `Your discount savings of ৳${tx.saved} at "${tx.partnerName}" has been approved! You can now write a review.`,
        link: "/dashboard?tab=history",
      });
    } catch (notifErr) {
      logger.warn("[approveMemberTransactionAction] Non-critical notification error:", notifErr);
    }

    return { success: true };
  } catch (error) {
    logger.error("Error approving member transaction:", error);
    return { success: false, error: "লেনদেন অনুমোদন করতে সমস্যা হয়েছে।" };
  }
}

