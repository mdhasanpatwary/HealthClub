"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { telemetry } from "@/lib/telemetry";
import { updateTag } from "next/cache";
import { broadcastAdminAlert } from "@/lib/realtimeEmitter";
import { checkRateLimit, getClientIp, RATE_LIMIT_RULES } from "@/lib/rateLimit";
import { createMemberNotification } from "./memberNotificationActions";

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

export async function getMemberForPaymentAction(memberId?: string): Promise<MemberPaymentInfo | null> {
  try {
    const session = await getSessionUser();
    if (!session || !session.userId) {
      return null;
    }

    const cleanId = (memberId || "").trim() || session.userId;
    const isAuthorized = session.role === "admin" || session.userId === cleanId;
    if (!isAuthorized) {
      return null;
    }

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

export async function submitBkashPaymentAction(
  memberId: string,
  bkashSender: string,
  bkashTxnId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const session = await getSessionUser();
    if (!session || !session.userId) {
      return {
        success: false,
        error: "অননুমোদিত অ্যাক্সেস। অনুগ্রহ করে লগইন করুন।",
      };
    }

    const cleanId = (memberId || "").trim() || session.userId;
    const isAuthorized = session.role === "admin" || session.userId === cleanId;

    if (!isAuthorized) {
      telemetry.captureEvent(
        "payment_submission_unauthorized",
        {
          targetMemberId: cleanId,
          callerSessionUserId: session.userId,
          callerRole: session.role,
        },
        "warn",
        { userId: cleanId, route: "submitBkashPaymentAction" }
      );
      return {
        success: false,
        error: "অননুমোদিত অ্যাক্সেস। আপনি অন্য অ্যাকাউন্টের জন্য পেমেন্ট জমা দিতে পারবেন না।",
      };
    }

    const ip = await getClientIp();

    // 1. IP-level rate limiting
    const ipLimit = checkRateLimit(
      `payment_sub_ip:${ip}`,
      RATE_LIMIT_RULES.PAYMENT_SUBMISSION_PER_IP.limit,
      RATE_LIMIT_RULES.PAYMENT_SUBMISSION_PER_IP.windowMs
    );
    if (!ipLimit.success) {
      return { success: false, error: ipLimit.message };
    }

    // 2. Member-level rate limiting
    const memberLimit = checkRateLimit(
      `payment_sub_member:${cleanId}`,
      RATE_LIMIT_RULES.PAYMENT_SUBMISSION_PER_MEMBER.limit,
      RATE_LIMIT_RULES.PAYMENT_SUBMISSION_PER_MEMBER.windowMs
    );
    if (!memberLimit.success) {
      return { success: false, error: memberLimit.message };
    }

    const cleanSender = bkashSender.trim();
    const cleanTxnId = bkashTxnId.trim().toUpperCase();

    const bdPhoneRegex = /^(01)[3-9]\d{8}$/;
    if (!bdPhoneRegex.test(cleanSender)) {
      return {
        success: false,
        error: "সঠিক ১১ ডিজিটের বিকাশ মোবাইল নম্বর দিন।",
      };
    }

    if (cleanTxnId.length < 6 || cleanTxnId.length > 20) {
      telemetry.captureEvent(
        "payment_submission_invalid",
        {
          memberId: cleanId,
          bkashSender: cleanSender,
          bkashTxnId: cleanTxnId,
          reason: "invalid_txn_length",
        },
        "warn",
        { userId: cleanId, route: "submitBkashPaymentAction" }
      );
      return {
        success: false,
        error: "অবৈধ ট্রানজেকশন আইডি। ট্রানজেকশন আইডি ৬ থেকে ২০ অক্ষরের হতে হবে।",
      };
    }

    const member = await prisma.member.findUnique({
      where: { id: cleanId },
      select: { id: true, status: true },
    });

    if (!member) {
      return {
        success: false,
        error: "সদস্য অ্যাকাউন্ট খুঁজে পাওয়া যায়নি।",
      };
    }

    // Check for duplicate bKash transaction IDs already submitted by another member
    const duplicateTxn = await prisma.member.findFirst({
      where: {
        OR: [{ bkashTxnId: cleanTxnId }, { renewalBkashTxnId: cleanTxnId }],
        NOT: { id: cleanId },
      },
      select: { id: true, name: true },
    });

    if (duplicateTxn) {
      telemetry.captureEvent(
        "payment_dispute",
        {
          disputeType: "duplicate_bkash_txn",
          submittedBy: cleanId,
          bkashSender: cleanSender,
          bkashTxnId: cleanTxnId,
          conflictsWithMemberId: duplicateTxn.id,
        },
        "warn",
        { userId: cleanId, route: "submitBkashPaymentAction" }
      );
      return {
        success: false,
        error: "এই বিকাশ ট্রানজেকশন আইডিটি ইতিমধ্যে অন্য একটি অ্যাকাউন্টে ব্যবহার করা হয়েছে।",
      };
    }

    await prisma.member.update({
      where: { id: cleanId },
      data: {
        bkashSender: cleanSender,
        bkashTxnId: cleanTxnId,
        status: "pending_approval",
      },
    });

    updateTag("admin-stats");

    broadcastAdminAlert({
      category: "member_new",
      titleBn: "নতুন বিকাশ পেমেন্ট ট্রানজেকশন জমা পড়েছে",
      titleEn: "New bKash Payment Submitted",
      id: cleanId,
    });

    return { success: true };
  } catch (error: unknown) {
    if ((error as { code?: string })?.code === "P2025") {
      return { success: false, error: "সদস্য অ্যাকাউন্ট খুঁজে পাওয়া যায়নি।" };
    }
    logger.error("Error in submitBkashPaymentAction:", error);
    return {
      success: false,
      error: "পেমেন্ট তথ্য সংরক্ষণ করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
    };
  }
}

export async function requestRenewalAction(
  bkashSender: string,
  bkashTxnId: string,
  profession?: string
): Promise<{ success: boolean; message: string }> {
  const session = await getSessionUser();
  if (!session || session.role !== "user") {
    return { success: false, message: "অননুমোদিত অ্যাক্সেস।" };
  }

  try {
    const cleanSender = bkashSender?.trim() || "";
    const cleanTxnId = bkashTxnId?.trim().toUpperCase() || "";

    if (!cleanSender || !cleanTxnId) {
      telemetry.captureEvent(
        "payment_renewal_invalid",
        { memberId: session.userId, reason: "missing_fields" },
        "warn",
        { userId: session.userId, route: "requestRenewalAction" }
      );
      return { success: false, message: "বিকাশ নম্বর এবং ট্রানজেকশন আইডি দিন।" };
    }

    const duplicateTxn = await prisma.member.findFirst({
      where: {
        OR: [{ bkashTxnId: cleanTxnId }, { renewalBkashTxnId: cleanTxnId }],
        NOT: { id: session.userId },
      },
      select: { id: true },
    });

    if (duplicateTxn) {
      telemetry.captureEvent(
        "payment_dispute",
        {
          disputeType: "duplicate_renewal_txn",
          submittedBy: session.userId,
          bkashSender: cleanSender,
          bkashTxnId: cleanTxnId,
          conflictsWithMemberId: duplicateTxn.id,
        },
        "warn",
        { userId: session.userId, route: "requestRenewalAction" }
      );
      return {
        success: false,
        message: "এই বিকাশ ট্রানজেকশন আইডিটি ইতিমধ্যে অন্য একটি অ্যাকাউন্টে ব্যবহার করা হয়েছে।",
      };
    }

    const updateData: Prisma.MemberUpdateInput = {
      renewalStatus: "pending",
      renewalBkashSender: cleanSender,
      renewalBkashTxnId: cleanTxnId,
    };

    if (profession) {
      updateData.profession = profession;
    }

    await prisma.member.update({
      where: { id: session.userId },
      data: updateData,
    });

    updateTag("admin-stats");

    broadcastAdminAlert({
      category: "renewal",
      titleBn: "নতুন সদস্য নবায়ন আবেদন জমা পড়েছে",
      titleEn: "New Member Renewal Request Submitted",
      id: session.userId,
    });

    return { success: true, message: "রিনিউয়াল অনুরোধ সফলভাবে পাঠানো হয়েছে! এডমিন যাচাইয়ের পর অ্যাক্টিভ করা হবে।" };
  } catch (error) {
    logger.error("Error in requestRenewalAction:", error);
    return { success: false, message: "রিনিউয়াল অনুরোধ পাঠাতে সমস্যা হয়েছে।" };
  }
}

export async function requestTierUpgradeAction(
  bkashSender: string,
  bkashTxnId: string,
  profession?: string
): Promise<{ success: boolean; message: string }> {
  const session = await getSessionUser();
  if (!session || session.role !== "user") {
    return { success: false, message: "অননুমোদিত অ্যাক্সেস। অনুগ্রহ করে লগইন করুন।" };
  }

  try {
    const cleanSender = bkashSender?.trim() || "";
    const cleanTxnId = bkashTxnId?.trim().toUpperCase() || "";

    if (!cleanSender || !cleanTxnId) {
      telemetry.captureEvent(
        "payment_upgrade_invalid",
        { memberId: session.userId, reason: "missing_fields" },
        "warn",
        { userId: session.userId, route: "requestTierUpgradeAction" }
      );
      return { success: false, message: "বিকাশ নম্বর এবং ট্রানজেকশন আইডি দিন।" };
    }

    const bdPhoneRegex = /^(01)[3-9]\d{8}$/;
    if (!bdPhoneRegex.test(cleanSender)) {
      return { success: false, message: "সঠিক ১১ সংখ্যার বিকাশ নম্বর দিন (যেমন: 018XXXXXXXX)।" };
    }

    if (cleanTxnId.length < 6 || cleanTxnId.length > 20) {
      return { success: false, message: "সঠিক বিকাশ ট্রানজেকশন আইডি দিন (সাধারণত ৮ থেকে ১২ অক্ষরের হয়)।" };
    }

    const member = await prisma.member.findUnique({
      where: { id: session.userId },
      select: { id: true, tier: true, renewalStatus: true },
    });

    if (!member) {
      return { success: false, message: "মেম্বার অ্যাকাউন্ট খুঁজে পাওয়া যায়নি।" };
    }

    if (member.tier === "premium") {
      return {
        success: false,
        message: "আপনার অ্যাকাউন্ট ইতিমধ্যে প্রিমিয়াম মেম্বারশিপে সক্রিয় রয়েছে। মেম্বারশিপের মেয়াদ বাড়াতে নবায়ন অপশন ব্যবহার করুন।",
      };
    }

    const duplicateTxn = await prisma.member.findFirst({
      where: {
        OR: [{ bkashTxnId: cleanTxnId }, { renewalBkashTxnId: cleanTxnId }],
        NOT: { id: session.userId },
      },
      select: { id: true },
    });

    if (duplicateTxn) {
      telemetry.captureEvent(
        "payment_dispute",
        {
          disputeType: "duplicate_upgrade_txn",
          submittedBy: session.userId,
          bkashSender: cleanSender,
          bkashTxnId: cleanTxnId,
          conflictsWithMemberId: duplicateTxn.id,
        },
        "warn",
        { userId: session.userId, route: "requestTierUpgradeAction" }
      );
      return {
        success: false,
        message: "এই বিকাশ ট্রানজেকশন আইডিটি ইতিমধ্যে অন্য একটি অ্যাকাউন্টে ব্যবহার করা হয়েছে।",
      };
    }

    const updateData: Prisma.MemberUpdateInput = {
      renewalStatus: "pending",
      renewalBkashSender: cleanSender,
      renewalBkashTxnId: cleanTxnId,
    };

    if (profession?.trim()) {
      updateData.profession = profession.trim();
    }

    await prisma.member.update({
      where: { id: session.userId },
      data: updateData,
    });

    updateTag("admin-stats");

    broadcastAdminAlert({
      category: "renewal",
      titleBn: "নতুন প্রিমিয়াম মেম্বারশিপ আপগ্রেড আবেদন জমা পড়েছে",
      titleEn: "New Premium Tier Upgrade Request Submitted",
      id: session.userId,
    });

    await createMemberNotification({
      memberId: session.userId,
      type: "system",
      titleBn: "প্রিমিয়াম আপগ্রেড আবেদন জমা হয়েছে",
      titleEn: "Premium Upgrade Request Submitted",
      messageBn: `আপনার বিকাশ ট্রানজেকশন (${cleanTxnId}) সহ প্রিমিয়াম আপগ্রেড আবেদন জমা হয়েছে। এডমিন যাচাইয়ের পর ২৪ ঘণ্টার মধ্যে প্রিমিয়াম কার্ড সক্রিয় হবে।`,
      messageEn: `Your premium upgrade request with bKash TrxID ${cleanTxnId} has been submitted. It will be activated after admin review.`,
      link: "/dashboard",
    }).catch(() => {});

    return {
      success: true,
      message: "প্রিমিয়াম আপগ্রেড অনুরোধ সফলভাবে জমা হয়েছে! এডমিন যাচাইয়ের পর কার্ডটি প্রিমিয়ামে রূপান্তর করা হবে।",
    };
  } catch (error) {
    logger.error("Error in requestTierUpgradeAction:", error);
    return { success: false, message: "সার্ভার ত্রুটি। আপগ্রেড অনুরোধ পাঠাতে সমস্যা হয়েছে।" };
  }
}

/**
 * Allows a user who signed up for premium (or was pending payment) to immediately
 * activate the 100% Lifetime Free Card without any payment or waiting.
 */
export async function switchToFreeCardAction(targetMemberId?: string): Promise<{ success: boolean; message?: string }> {
  try {
    const session = await getSessionUser();
    if (!session || !session.userId) {
      return { success: false, message: "লগইন সেশন পাওয়া যায়নি।" };
    }

    const cleanId = (targetMemberId || "").trim() || session.userId;
    const isAuthorized = session.role === "admin" || session.userId === cleanId;
    if (!isAuthorized) {
      return { success: false, message: "অননুমোদিত অনুরোধ।" };
    }

    const targetMember = await prisma.member.findUnique({
      where: { id: cleanId },
      select: { id: true, tier: true, status: true },
    });
    if (!targetMember) {
      return { success: false, message: "মেম্বার অ্যাকাউন্ট খুঁজে পাওয়া যায়নি।" };
    }

    // Safeguard: Active paying premium members should not be downgraded to free
    if (targetMember.tier === "premium" && targetMember.status === "active") {
      return {
        success: false,
        message: "আপনার প্রিমিয়াম মেম্বারশিপ ইতিমধ্যে সক্রিয় রয়েছে। ফ্রি কার্ডে রূপান্তর করার প্রয়োজন নেই।",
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

    updateTag("admin-stats");

    await createMemberNotification({
      memberId: cleanId,
      type: "system",
      titleBn: "ফ্রি মেম্বারশিপ কার্ড সক্রিয় হয়েছে",
      titleEn: "Free Membership Card Activated",
      messageBn: "আপনার হেলথ ক্লাব ফ্রি ডিজিটাল কার্ড সফলভাবে সক্রিয় হয়েছে। পার্টনার হাসপাতালে আজীবন ১০-২৫% ডিসকাউন্ট উপভোগ করুন।",
      messageEn: "Your Health Club Free Digital Card has been successfully activated. Enjoy 10-25% discounts at partner facilities for life.",
      link: "/dashboard",
    }).catch(() => {});

    return {
      success: true,
      message: "আপনার আজীবন ফ্রি মেম্বারশিপ কার্ড সফলভাবে সক্রিয় হয়েছে!",
    };
  } catch (error) {
    logger.error("Error in switchToFreeCardAction:", error);
    return { success: false, message: "ফ্রি কার্ড সক্রিয় করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।" };
  }
}
