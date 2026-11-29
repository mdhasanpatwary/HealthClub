"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { createAuthAction, ActionResult } from "@/lib/actionClient";
import { telemetry } from "@/lib/telemetry";
import { updateTag } from "next/cache";
import { broadcastAdminAlert } from "@/lib/realtimeEmitter";
import { checkRateLimit, RATE_LIMIT_RULES } from "@/lib/rateLimit";
import { createMemberNotification } from "./memberNotificationActions";

import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";

export interface MemberPaymentInfo {
  id: string;
  name: string;
  phone: string;
  email?: string;
  tier: string;
  status: string;
  bkashTxnId?: string;
  bkashSender?: string;
  discountAmount?: number;
}

const BD_PHONE_REGEX = /^(01)[3-9]\d{8}$/;

const bkashPaymentInputSchema = z.object({
  bkashSender: z
    .string()
    .trim()
    .min(1, "বিকাশ নম্বর দিন।")
    .regex(BD_PHONE_REGEX, "সঠিক ১১ ডিজিটের বিকাশ মোবাইল নম্বর দিন।"),
  bkashTxnId: z
    .string()
    .trim()
    .min(6, "অবৈধ ট্রানজেকশন আইডি। ট্রানজেকশন আইডি ৬ থেকে ২০ অক্ষরের হতে হবে।")
    .max(20, "অবৈধ ট্রানজেকশন আইডি। ট্রানজেকশন আইডি ৬ থেকে ২০ অক্ষরের হতে হবে।")
    .transform((val) => val.toUpperCase()),
  profession: z.string().trim().optional(),
});

export type BkashPaymentInput = z.infer<typeof bkashPaymentInputSchema>;

async function findDuplicateBkashTxn(
  cleanTxnId: string,
  excludeMemberId: string,
  txClient?: Prisma.TransactionClient
) {
  const client = txClient || prisma;
  return client.member.findFirst({
    where: {
      OR: [{ bkashTxnId: cleanTxnId }, { renewalBkashTxnId: cleanTxnId }],
      NOT: { id: excludeMemberId },
    },
    select: { id: true },
  });
}

function isDuplicateTxnError(err: unknown): boolean {
  if (err instanceof Error && err.message === "DUPLICATE_BKASH_TXN") return true;
  if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
    return true;
  }
  return false;
}

export async function getMemberForPaymentAction(memberId?: string): Promise<MemberPaymentInfo | null> {
  try {
    const session = await getSessionUser();
    if (!session || !session.userId) return null;

    const cleanId = (memberId || "").trim() || session.userId;
    const isAuthorized = session.role === "admin" || session.userId === cleanId;
    if (!isAuthorized) return null;

    const m = await prisma.member.findUnique({
      where: { id: cleanId },
      select: {
        id: true,
        name: true,
        phone: true,
        email: true,
        tier: true,
        status: true,
        bkashTxnId: true,
        bkashSender: true,
        discountAmount: true,
      },
    });
    if (!m) return null;

    return {
      id: m.id,
      name: m.name,
      phone: m.phone,
      email: m.email || undefined,
      tier: m.tier,
      status: m.status,
      bkashTxnId: m.bkashTxnId || undefined,
      bkashSender: m.bkashSender || undefined,
      discountAmount: m.discountAmount || 0,
    };
  } catch (error) {
    logger.error("Error in getMemberForPaymentAction:", error);
    return null;
  }
}

const submitBkashPaymentActionInternal = createAuthAction(
  "submitBkashPaymentAction",
  async (
    { session, clientIp },
    memberId: string,
    bkashSender: string,
    bkashTxnId: string
  ): Promise<ActionResult<{ success: true }>> => {
    const cleanId = (memberId || "").trim() || session.userId;
    const isAuthorized = session.role === "admin" || session.userId === cleanId;

    if (!isAuthorized) {
      telemetry.captureEvent(
        "payment_submission_unauthorized",
        { targetMemberId: cleanId, callerSessionUserId: session.userId, callerRole: session.role },
        "warn",
        { userId: cleanId, route: "submitBkashPaymentAction" }
      );
      return {
        success: false,
        error: "অননুমোদিত অ্যাক্সেস। আপনি অন্য অ্যাকাউন্টের জন্য পেমেন্ট জমা দিতে পারবেন না।",
      };
    }

    const ipLimit = checkRateLimit(
      `payment_sub_ip:${clientIp}`,
      RATE_LIMIT_RULES.PAYMENT_SUBMISSION_PER_IP.limit,
      RATE_LIMIT_RULES.PAYMENT_SUBMISSION_PER_IP.windowMs
    );
    if (!ipLimit.success) return { success: false, error: ipLimit.message };

    const memberLimit = checkRateLimit(
      `payment_sub_member:${cleanId}`,
      RATE_LIMIT_RULES.PAYMENT_SUBMISSION_PER_MEMBER.limit,
      RATE_LIMIT_RULES.PAYMENT_SUBMISSION_PER_MEMBER.windowMs
    );
    if (!memberLimit.success) return { success: false, error: memberLimit.message };

    const validation = bkashPaymentInputSchema.safeParse({ bkashSender, bkashTxnId });
    if (!validation.success) {
      telemetry.captureEvent(
        "payment_submission_invalid",
        { memberId: cleanId, reason: validation.error.issues[0]?.message },
        "warn",
        { userId: cleanId, route: "submitBkashPaymentAction" }
      );
      return { success: false, error: validation.error.issues[0]?.message || "সঠিক বিকাশ পেমেন্ট তথ্য দিন।" };
    }

    const { bkashSender: cleanSender, bkashTxnId: cleanTxnId } = validation.data;

    const member = await prisma.member.findUnique({
      where: { id: cleanId },
      select: { id: true, status: true },
    });
    if (!member) return { success: false, error: "সদস্য অ্যাকাউন্ট খুঁজে পাওয়া যায়নি।" };

    try {
      await prisma.$transaction(async (txPrisma) => {
        // Concurrency Guard: Atomic check inside transaction boundary
        const duplicateTxn = await findDuplicateBkashTxn(cleanTxnId, cleanId, txPrisma);
        if (duplicateTxn) {
          throw new Error("DUPLICATE_BKASH_TXN");
        }

        await txPrisma.member.update({
          where: { id: cleanId },
          data: { bkashSender: cleanSender, bkashTxnId: cleanTxnId, status: "pending_approval" },
        });
      });
    } catch (err: unknown) {
      if (isDuplicateTxnError(err)) {
        telemetry.captureEvent(
          "payment_dispute",
          { disputeType: "duplicate_bkash_txn", submittedBy: cleanId, bkashSender: cleanSender, bkashTxnId: cleanTxnId },
          "warn",
          { userId: cleanId, route: "submitBkashPaymentAction" }
        );
        return { success: false, error: "এই বিকাশ ট্রানজেকশন আইডিটি ইতিমধ্যে অন্য একটি অ্যাকাউন্টে ব্যবহার করা হয়েছে।" };
      }
      throw err;
    }

    // Post-commit side-effects: Isolate cache invalidation and telemetry alerts
    try {
      updateTag("admin-stats");
    } catch (tagErr) {
      logger.warn("[submitBkashPaymentAction] Non-critical cache invalidation error:", tagErr);
    }

    try {
      broadcastAdminAlert({
        category: "member_new",
        titleBn: "নতুন বিকাশ পেমেন্ট ট্রানজেকশন জমা পড়েছে",
        titleEn: "New bKash Payment Submitted",
        id: cleanId,
      });
    } catch (alertErr) {
      logger.warn("[submitBkashPaymentAction] Non-critical broadcastAdminAlert error:", alertErr);
    }

    return { success: true };
  }
);

export async function submitBkashPaymentAction(
  memberId: string,
  bkashSender: string,
  bkashTxnId: string
): Promise<ActionResult<{ success: true }>> {
  return submitBkashPaymentActionInternal(memberId, bkashSender, bkashTxnId);
}

const requestRenewalActionInternal = createAuthAction(
  "requestRenewalAction",
  async (
    { session },
    bkashSender: string,
    bkashTxnId: string,
    profession?: string
  ): Promise<ActionResult<{ success: true; message: string }>> => {
    if (session.role !== "user") {
      return { success: false, error: "অননুমোদিত অ্যাক্সেস।" };
    }

    const validation = bkashPaymentInputSchema.safeParse({ bkashSender, bkashTxnId, profession });
    if (!validation.success) {
      telemetry.captureEvent(
        "payment_renewal_invalid",
        { memberId: session.userId, reason: validation.error.issues[0]?.message },
        "warn",
        { userId: session.userId, route: "requestRenewalAction" }
      );
      return { success: false, error: validation.error.issues[0]?.message || "সঠিক বিকাশ পেমেন্ট তথ্য দিন।" };
    }

    const { bkashSender: cleanSender, bkashTxnId: cleanTxnId, profession: cleanProfession } = validation.data;

    const updateData: Prisma.MemberUpdateInput = {
      renewalStatus: "pending",
      renewalBkashSender: cleanSender,
      renewalBkashTxnId: cleanTxnId,
    };
    if (cleanProfession) updateData.profession = cleanProfession;

    try {
      await prisma.$transaction(async (txPrisma) => {
        // Concurrency Guard: Atomic check inside transaction boundary
        const duplicateTxn = await findDuplicateBkashTxn(cleanTxnId, session.userId, txPrisma);
        if (duplicateTxn) {
          throw new Error("DUPLICATE_BKASH_TXN");
        }

        await txPrisma.member.update({
          where: { id: session.userId },
          data: updateData,
        });
      });
    } catch (err: unknown) {
      if (isDuplicateTxnError(err)) {
        telemetry.captureEvent(
          "payment_dispute",
          { disputeType: "duplicate_renewal_txn", submittedBy: session.userId, bkashSender: cleanSender, bkashTxnId: cleanTxnId },
          "warn",
          { userId: session.userId, route: "requestRenewalAction" }
        );
        return { success: false, error: "এই বিকাশ ট্রানজেকশন আইডিটি ইতিমধ্যে অন্য একটি অ্যাকাউন্টে ব্যবহার করা হয়েছে।" };
      }
      throw err;
    }

    // Post-commit side-effects: Isolate cache invalidation and telemetry alerts
    try {
      updateTag("admin-stats");
    } catch (tagErr) {
      logger.warn("[requestRenewalAction] Non-critical cache invalidation error:", tagErr);
    }

    try {
      broadcastAdminAlert({
        category: "renewal",
        titleBn: "নতুন সদস্য নবায়ন আবেদন জমা পড়েছে",
        titleEn: "New Member Renewal Request Submitted",
        id: session.userId,
      });
    } catch (alertErr) {
      logger.warn("[requestRenewalAction] Non-critical broadcastAdminAlert error:", alertErr);
    }

    return {
      success: true,
      message: "রিনিউয়াল অনুরোধ সফলভাবে পাঠানো হয়েছে! এডমিন যাচাইয়ের পর অ্যাক্টিভ করা হবে।",
    };
  }
);

export async function requestRenewalAction(
  bkashSender: string,
  bkashTxnId: string,
  profession?: string
): Promise<ActionResult<{ success: true; message: string }>> {
  return requestRenewalActionInternal(bkashSender, bkashTxnId, profession);
}

const requestTierUpgradeActionInternal = createAuthAction(
  "requestTierUpgradeAction",
  async (
    { session },
    bkashSender: string,
    bkashTxnId: string,
    profession?: string
  ): Promise<ActionResult<{ success: true; message: string }>> => {
    if (session.role !== "user") {
      return { success: false, error: "অননুমোদিত অ্যাক্সেস। অনুগ্রহ করে লগইন করুন।" };
    }

    const validation = bkashPaymentInputSchema.safeParse({ bkashSender, bkashTxnId, profession });
    if (!validation.success) {
      telemetry.captureEvent(
        "payment_upgrade_invalid",
        { memberId: session.userId, reason: validation.error.issues[0]?.message },
        "warn",
        { userId: session.userId, route: "requestTierUpgradeAction" }
      );
      return { success: false, error: validation.error.issues[0]?.message || "সঠিক বিকাশ পেমেন্ট তথ্য দিন।" };
    }

    const { bkashSender: cleanSender, bkashTxnId: cleanTxnId, profession: cleanProfession } = validation.data;

    const member = await prisma.member.findUnique({
      where: { id: session.userId },
      select: { id: true, tier: true },
    });
    if (!member) return { success: false, error: "মেম্বার অ্যাকাউন্ট খুঁজে পাওয়া যায়নি।" };

    if (member.tier === "premium") {
      return {
        success: false,
        error: "আপনার অ্যাকাউন্ট ইতিমধ্যে প্রিমিয়াম মেম্বারশিপে সক্রিয় রয়েছে। মেম্বারশিপের মেয়াদ বাড়াতে নবায়ন অপশন ব্যবহার করুন।",
      };
    }

    const updateData: Prisma.MemberUpdateInput = {
      renewalStatus: "pending",
      renewalBkashSender: cleanSender,
      renewalBkashTxnId: cleanTxnId,
    };
    if (cleanProfession) updateData.profession = cleanProfession;

    try {
      await prisma.$transaction(async (txPrisma) => {
        // Concurrency Guard: Atomic check inside transaction boundary
        const duplicateTxn = await findDuplicateBkashTxn(cleanTxnId, session.userId, txPrisma);
        if (duplicateTxn) {
          throw new Error("DUPLICATE_BKASH_TXN");
        }

        await txPrisma.member.update({
          where: { id: session.userId },
          data: updateData,
        });
      });
    } catch (err: unknown) {
      if (isDuplicateTxnError(err)) {
        telemetry.captureEvent(
          "payment_dispute",
          { disputeType: "duplicate_upgrade_txn", submittedBy: session.userId, bkashSender: cleanSender, bkashTxnId: cleanTxnId },
          "warn",
          { userId: session.userId, route: "requestTierUpgradeAction" }
        );
        return { success: false, error: "এই বিকাশ ট্রানজেকশন আইডিটি ইতিমধ্যে অন্য একটি অ্যাকাউন্টে ব্যবহার করা হয়েছে।" };
      }
      throw err;
    }

    // Post-commit side-effects: Isolate cache invalidation, alerts, and notification
    try {
      updateTag("admin-stats");
    } catch (tagErr) {
      logger.warn("[requestTierUpgradeAction] Non-critical cache invalidation error:", tagErr);
    }

    try {
      broadcastAdminAlert({
        category: "renewal",
        titleBn: "নতুন প্রিমিয়াম মেম্বারশিপ আপগ্রেড আবেদন জমা পড়েছে",
        titleEn: "New Premium Tier Upgrade Request Submitted",
        id: session.userId,
      });
    } catch (alertErr) {
      logger.warn("[requestTierUpgradeAction] Non-critical broadcastAdminAlert error:", alertErr);
    }

    try {
      await createMemberNotification({
        memberId: session.userId,
        type: "system",
        titleBn: "প্রিমিয়াম আপগ্রেড আবেদন জমা হয়েছে",
        titleEn: "Premium Upgrade Request Submitted",
        messageBn: `আপনার বিকাশ ট্রানজেকশন (${cleanTxnId}) সহ প্রিমিয়াম আপগ্রেড আবেদন জমা হয়েছে। এডমিন যাচাইয়ের পর ২৪ ঘণ্টার মধ্যে প্রিমিয়াম কার্ড সক্রিয় হবে।`,
        messageEn: `Your premium upgrade request with bKash TrxID ${cleanTxnId} has been submitted. It will be activated after admin review.`,
        link: "/dashboard",
      });
    } catch (notifErr) {
      logger.warn("[requestTierUpgradeAction] Non-critical notification error:", notifErr);
    }

    return {
      success: true,
      message: "প্রিমিয়াম আপগ্রেড অনুরোধ সফলভাবে জমা হয়েছে! এডমিন যাচাইয়ের পর কার্ডটি প্রিমিয়ামে রূপান্তর করা হবে।",
    };
  }
);

export async function requestTierUpgradeAction(
  bkashSender: string,
  bkashTxnId: string,
  profession?: string
): Promise<ActionResult<{ success: true; message: string }>> {
  return requestTierUpgradeActionInternal(bkashSender, bkashTxnId, profession);
}

/**
 * Allows a user who signed up for premium (or was pending payment) to immediately
 * activate the 100% Lifetime Free Card without any payment or waiting.
 */
const switchToFreeCardActionInternal = createAuthAction(
  "switchToFreeCardAction",
  async ({ session }, targetMemberId?: string): Promise<ActionResult<{ success: true; message?: string }>> => {
    const cleanId = (targetMemberId || "").trim() || session.userId;
    const isAuthorized = session.role === "admin" || session.userId === cleanId;
    if (!isAuthorized) {
      return { success: false, error: "অননুমোদিত অনুরোধ।" };
    }

    const targetMember = await prisma.member.findUnique({
      where: { id: cleanId },
      select: { id: true, tier: true, status: true },
    });
    if (!targetMember) {
      return { success: false, error: "মেম্বার অ্যাকাউন্ট খুঁজে পাওয়া যায়নি।" };
    }

    if (targetMember.tier === "premium" && targetMember.status === "active") {
      return {
        success: false,
        error: "আপনার প্রিমিয়াম মেম্বারশিপ ইতিমধ্যে সক্রিয় রয়েছে। ফ্রি কার্ডে রূপান্তর করার প্রয়োজন নেই।",
      };
    }

    const now = new Date();
    const expiry = new Date(now);
    expiry.setFullYear(now.getFullYear() + 50);

    await prisma.member.update({
      where: { id: cleanId },
      data: {
        tier: "free",
        status: "active",
        expiryDate: expiry,
        renewalStatus: "none",
      },
    });

    // Post-commit side-effects: Isolate cache invalidation and notification
    try {
      updateTag("admin-stats");
    } catch (tagErr) {
      logger.warn("[switchToFreeCardAction] Non-critical cache invalidation error:", tagErr);
    }

    try {
      await createMemberNotification({
        memberId: cleanId,
        type: "system",
        titleBn: "ফ্রি মেম্বারশিপ কার্ড সক্রিয় হয়েছে",
        titleEn: "Free Membership Card Activated",
        messageBn: "আপনার হেলথ ক্লাব ফ্রি ডিজিটাল কার্ড সফলভাবে সক্রিয় হয়েছে। পার্টনার হাসপাতালে আজীবন ১০-২৫% ডিসকাউন্ট উপভোগ করুন।",
        messageEn: "Your Health Club Free Digital Card has been successfully activated. Enjoy 10-25% discounts at partner facilities for life.",
        link: "/dashboard",
      });
    } catch (notifErr) {
      logger.warn("[switchToFreeCardAction] Non-critical notification error:", notifErr);
    }

    return {
      success: true,
      message: "আপনার আজীবন ফ্রি মেম্বারশিপ কার্ড সফলভাবে সক্রিয় হয়েছে!",
    };
  }
);

export async function switchToFreeCardAction(
  targetMemberId?: string
): Promise<ActionResult<{ success: true; message?: string }>> {
  return switchToFreeCardActionInternal(targetMemberId);
}
