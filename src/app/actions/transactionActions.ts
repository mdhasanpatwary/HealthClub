"use server";

import { z } from "zod";
import { Transaction } from "@/services/db";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { isMemberTxAllowedAction } from "./systemSettingsActions";
import { updateTag } from "next/cache";
import { PaginatedResult } from "@/types/pagination";
import { createMemberNotification } from "./memberNotificationActions";
import { hasAdminPermission } from "@/lib/permissions";
import { broadcastTransaction, broadcastAdminAlert } from "@/lib/realtimeEmitter";
import { mapPrismaTransaction } from "@/lib/transactionFormat";
import { getStatsAction as getStatsActionInternal } from "./adminStatsActions";
import {
  getPaginatedTransactions,
  getTransactions,
  type GetPaginatedTransactionsParams,
} from "@/dal/transactionQueries";
import {
  executeAddTransaction,
  executeUpdateTransaction,
  executeApproveTransaction,
} from "@/services/transactionService";

const ADMIN_STATS_TAG = "admin-stats";

export async function getStatsAction() {
  return getStatsActionInternal();
}
export type { GetPaginatedTransactionsParams };

export async function getPaginatedTransactionsAction(
  params?: GetPaginatedTransactionsParams
): Promise<PaginatedResult<Transaction>> {
  return getPaginatedTransactions(params);
}

// --- TRANSACTIONS ACTIONS ---

const addTransactionSchema = z.object({
  memberId: z.string().trim().min(1, "মেম্বার আইডি আবশ্যক।"),
  partnerId: z.string().trim().min(1, "পার্টনার আইডি আবশ্যক।"),
  amount: z.coerce.number().positive("সঠিক বিলের পরিমাণ ইনপুট দিন।"),
  saved: z.coerce.number().min(0, "সঠিক ছাড়ের পরিমাণ ইনপুট দিন।"),
  date: z.string().optional(),
  staffId: z.string().trim().optional().nullable(),
  staffName: z.string().trim().optional().nullable(),
  deskName: z.string().trim().optional().nullable(),
});

export type AddTransactionInput = z.infer<typeof addTransactionSchema>;

export async function getTransactionsAction(memberId?: string, limit?: number): Promise<Transaction[]> {
  return getTransactions(memberId, limit);
}

export async function addTransactionAction(
  tx: Omit<Transaction, "id" | "date"> & { date?: string }
): Promise<Transaction | { error: string }> {
  const session = await getSessionUser();
  if (!session) return { error: "অননুমোদিত অ্যাক্সেস।" };

  const parsed = addTransactionSchema.safeParse(tx);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "সঠিক ট্রানজেকশন তথ্য দিন।" };
  }

  const { memberId, partnerId, amount: billAmount, saved: rawSaved } = parsed.data;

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

    if (session.userId !== memberId) {
      return { error: "আপনি অন্য মেম্বারের জন্য ট্রানজেকশন যোগ করতে পারবেন না।" };
    }
  }

  try {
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
        resolvedStaffName = `স্বঘোষিত / যাচাই অপেক্ষমান`;
        resolvedDeskName = "মেম্বার ড্যাশবোর্ড (pending_verification)";
        resolvedStaffId = null;
      }
    }

    const result = await executeAddTransaction({
      memberId,
      partnerId,
      billAmount,
      validatedSaved,
      date: tx.date,
      staffName: resolvedStaffName,
      deskName: resolvedDeskName,
      staffId: resolvedStaffId,
      isMemberSelfSubmitted,
      isAdmin: session.role === "admin",
    });

    if ("error" in result) {
      if (result.error === "MEMBER_NOT_FOUND") return { error: "মেম্বার খুঁজে পাওয়া যায়নি।" };
      if (result.error === "MEMBER_INACTIVE") return { error: "মেম্বারশিপটি সক্রিয় নয়।" };
      if (result.error === "MEMBER_EXPIRED") return { error: "মেম্বারশিপ কার্ডের মেয়াদ শেষ হয়ে গেছে।" };
      if (result.error === "PARTNER_NOT_FOUND") return { error: "পার্টনার খুঁজে পাওয়া যায়নি।" };
      return { error: "ট্রানজেকশন সংরক্ষণ করতে সমস্যা হয়েছে।" };
    }

    const { data, member, partner } = result;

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

const updateTransactionSchema = z.object({
  id: z.string().trim().min(1, "লেনদেন আইডি আবশ্যক।"),
  partnerId: z.string().trim().min(1, "পার্টনার আইডি আবশ্যক।"),
  memberId: z.string().trim().optional(),
  amount: z.coerce.number().positive("সঠিক বিলের পরিমাণ ইনপুট দিন।"),
  saved: z.coerce.number().min(0, "সঠিক ছাড়ের পরিমাণ ইনপুট দিন।"),
  date: z.string().optional(),
  staffName: z.string().trim().optional(),
  deskName: z.string().trim().optional(),
});

export type UpdateTransactionParams = z.infer<typeof updateTransactionSchema>;

export async function updateTransactionAction(
  params: UpdateTransactionParams
): Promise<Transaction | { error: string }> {
  const session = await getSessionUser();
  if (!session) return { error: "অননুমোদিত অ্যাক্সেস।" };

  const parsed = updateTransactionSchema.safeParse(params);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "সঠিক ট্রানজেকশন তথ্য দিন।" };
  }

  const { id: txId, partnerId, memberId, amount: billAmount, saved: rawSaved, date, staffName, deskName } = parsed.data;

  if (rawSaved > billAmount) {
    return { error: "ছাড়ের পরিমাণ মোট বিলের চেয়ে বেশি হতে পারে না।" };
  }

  // Enforce max 70% discount limit on platform transactions
  const maxAllowedSaved = Math.round(billAmount * 0.70);
  const validatedSaved = Math.min(rawSaved, maxAllowedSaved);

  if (session.role === "admin") {
    if (!hasAdminPermission(session.adminRole || "super_admin", "manage_transactions")) {
      return { error: "আপনার ট্রানজেকশন এডিট করার প্রশাসনিক অনুমতি নেই।" };
    }
  } else {
    const isAllowed = await isMemberTxAllowedAction();
    if (!isAllowed) return { error: "মেম্বার ট্রানজেকশন বর্তমানে অক্ষম করা আছে।" };
  }

  try {
    const updated = await executeUpdateTransaction({
      txId,
      partnerId,
      memberId,
      billAmount,
      validatedSaved,
      date,
      staffName,
      deskName,
      sessionRole: session.role,
      sessionUserId: session.userId,
      isAdmin: session.role === "admin",
    });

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
  const cleanTxId = transactionId?.trim();
  if (!cleanTxId) {
    return { success: false, error: "অবৈধ ট্রানজেকশন আইডি।" };
  }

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

  try {
    const result = await executeApproveTransaction({
      cleanTxId,
      isAdmin,
      isPartner,
      partnerId,
      approvedStaffId,
      approvedStaffName,
      approvedDeskName,
    });

    if ("error" in result) {
      if (result.error === "NOT_FOUND") return { success: false, error: "লেনদেনটি খুঁজে পাওয়া যায়নি।" };
      if (result.error === "FORBIDDEN_PARTNER") return { success: false, error: "আপনি কেবল আপনার প্রতিষ্ঠানের লেনদেন অনুমোদন করতে পারবেন।" };
      if (result.error === "ALREADY_VERIFIED") return { success: false, error: "এই লেনদেনটি ইতিমধ্যে অনুমোদিত বা কাউন্টার ভেরিফাইড।" };
      return { success: false, error: "লেনদেন অনুমোদন করতে সমস্যা হয়েছে।" };
    }

    const { tx } = result;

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
