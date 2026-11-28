"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { Member } from "@/services/db";
import { assertAdminPermission } from "@/lib/session";
import { logger } from "@/lib/logger";
import { PaginatedResult } from "@/types/pagination";
import { createMemberNotification } from "./memberNotificationActions";
import { updateTag } from "next/cache";
import { MEMBER_SELECT_FIELDS, mapPrismaMember } from "@/lib/memberFormat";
import { sendServerPurchaseEvent } from "@/lib/analyticsServer";

async function verifyRenewalAdmin(): Promise<boolean> {
  return Boolean(await assertAdminPermission("approve_renewals"));
}

export interface GetPaginatedRenewalsParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: string;
}

export async function getPaginatedRenewalsAction(
  params?: GetPaginatedRenewalsParams
): Promise<PaginatedResult<Member>> {
  if (!(await verifyRenewalAdmin())) {
    return {
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: Math.min(100, Math.max(1, params?.pageSize || 10)),
    };
  }

  const page = Math.max(1, params?.page || 1);
  const pageSize = Math.min(100, Math.max(1, params?.pageSize || 10));
  const search = params?.search?.trim();
  const status = params?.status;

  const where: Prisma.MemberWhereInput = {};
  if (status && status !== "all") {
    where.renewalStatus = status;
  } else {
    // Default to members who have requested renewal
    where.renewalStatus = "pending";
  }

  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { phone: { contains: search, mode: "insensitive" } },
      { renewalBkashSender: { contains: search, mode: "insensitive" } },
      { renewalBkashTxnId: { contains: search, mode: "insensitive" } },
    ];
  }

  try {
    const [totalItems, data] = await Promise.all([
      prisma.member.count({ where }),
      prisma.member.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: MEMBER_SELECT_FIELDS,
      }),
    ]);

    const members: Member[] = data.map(mapPrismaMember);

    return {
      data: members,
      totalItems,
      totalPages: Math.max(1, Math.ceil(totalItems / pageSize)),
      currentPage: page,
      pageSize,
    };
  } catch (error) {
    logger.error("Error in getPaginatedRenewalsAction:", error);
    return { data: [], totalItems: 0, totalPages: 1, currentPage: 1, pageSize };
  }
}

export async function approveMemberRenewalAction(memberId: string): Promise<boolean> {
  if (!(await verifyRenewalAdmin())) {
    logger.warn("Unauthorized attempt to approve renewal");
    return false;
  }

  try {
    const member = await prisma.member.findUnique({
      where: { id: memberId },
      select: { expiryDate: true, tier: true, renewalBkashTxnId: true },
    });

    if (!member) return false;

    const isUpgrade = member.tier !== "premium";
    const renewalTxnId = member.renewalBkashTxnId;
    const currentExpiry = new Date(member.expiryDate);
    const baseDate = currentExpiry < new Date() || isUpgrade ? new Date() : currentExpiry;
    const newExpiry = new Date(baseDate);
    newExpiry.setFullYear(baseDate.getFullYear() + 1);

    await prisma.member.update({
      where: { id: memberId },
      data: {
        renewalStatus: "none",
        renewalBkashSender: null,
        renewalBkashTxnId: null,
        status: "active",
        tier: "premium",
        expiryDate: newExpiry,
      },
    });

    // Server-side revenue conversion tracking for renewal/upgrade approval
    const purchaseTxnId = renewalTxnId || `renewal_${memberId}_${Date.now()}`;
    void sendServerPurchaseEvent({
      transactionId: purchaseTxnId,
      memberId,
      tier: isUpgrade ? "premium" : "renewal_premium",
      value: 500,
      currency: "BDT",
      paymentType: "bkash",
    });

    // Post-commit side-effects: Isolate cache invalidation and notification
    try {
      updateTag("admin-stats");
    } catch (tagErr) {
      logger.warn("[approveMemberRenewalAction] Non-critical cache invalidation error:", tagErr);
    }

    const expDateBn = newExpiry.toLocaleDateString("bn-BD", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const expDateEn = newExpiry.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

    try {
      if (isUpgrade) {
        await createMemberNotification({
          memberId,
          type: "renewal_approved",
          titleBn: "প্রিমিয়াম মেম্বারশিপ সক্রিয় হয়েছে!",
          titleEn: "Premium Membership Activated",
          messageBn: `অভিনন্দন! আপনার অ্যাকাউন্ট সফলভাবে প্রিমিয়াম মেম্বারশিপে আপগ্রেড করা হয়েছে। নতুন মেয়াদ: ${expDateBn}। এখন থেকে পার্টনার হাসপাতাল ও টেস্টে সর্বোচ্চ ১৫-৩০% ছাড় ও ফার্স্ট প্রায়োরিটি সুবিধা পাবেন।`,
          messageEn: `Congratulations! Your account has been upgraded to Premium Membership. Valid until: ${expDateEn}.`,
          link: "/dashboard",
        });
      } else {
        await createMemberNotification({
          memberId,
          type: "renewal_approved",
          titleBn: "মেম্বারশিপ নবায়ন অনুমোদিত হয়েছে",
          titleEn: "Membership Renewal Approved",
          messageBn: `আপনার মেম্বারশিপ সফলভাবে ১ বছরের জন্য নবায়ন করা হয়েছে। নতুন মেয়াদ: ${expDateBn}।`,
          messageEn: `Your membership has been successfully renewed for 1 year. New expiry: ${expDateEn}.`,
          link: "/dashboard",
        });
      }
    } catch (notifErr) {
      logger.warn("[approveMemberRenewalAction] Non-critical notification error:", notifErr);
    }

    return true;
  } catch (error) {
    logger.error("Error in approveMemberRenewalAction:", error);
    return false;
  }
}

export async function rejectMemberRenewalAction(memberId: string): Promise<boolean> {
  if (!(await verifyRenewalAdmin())) {
    logger.warn("Unauthorized attempt to reject renewal");
    return false;
  }

  try {
    const member = await prisma.member.findUnique({
      where: { id: memberId },
      select: { tier: true },
    });

    const isUpgrade = member?.tier !== "premium";

    await prisma.member.update({
      where: { id: memberId },
      data: {
        renewalStatus: "none",
        renewalBkashSender: null,
        renewalBkashTxnId: null,
      },
    });

    // Post-commit side-effects: Isolate cache invalidation and notification
    try {
      updateTag("admin-stats");
    } catch (tagErr) {
      logger.warn("[rejectMemberRenewalAction] Non-critical cache invalidation error:", tagErr);
    }

    try {
      if (isUpgrade) {
        await createMemberNotification({
          memberId,
          type: "renewal_rejected",
          titleBn: "প্রিমিয়াম আপগ্রেড আবেদন বাতিল হয়েছে",
          titleEn: "Premium Upgrade Request Rejected",
          messageBn: "আপনার প্রিমিয়াম মেম্বারশিপ আপগ্রেড আবেদনটি অনুমোদিত হয়নি। অনুগ্রহ করে বিকাশ ট্রানজেকশন তথ্য যাচাই করে পুনরায় আবেদন করুন।",
          messageEn: "Your premium membership upgrade request was not approved. Please verify your payment transaction details and reapply.",
          link: "/dashboard/upgrade",
        });
      } else {
        await createMemberNotification({
          memberId,
          type: "renewal_rejected",
          titleBn: "মেম্বারশিপ নবায়ন আবেদন বাতিল হয়েছে",
          titleEn: "Membership Renewal Request Rejected",
          messageBn: "আপনার মেম্বারশিপ নবায়ন আবেদনটি অনুমোদিত হয়নি। অনুগ্রহ করে বিকাশ ট্রানজেকশন তথ্য যাচাই করে পুনরায় আবেদন করুন।",
          messageEn: "Your membership renewal request was not approved. Please verify your payment transaction details and reapply.",
          link: "/dashboard/renew",
        });
      }
    } catch (notifErr) {
      logger.warn("[rejectMemberRenewalAction] Non-critical notification error:", notifErr);
    }

    return true;
  } catch (error) {
    logger.error("Error in rejectMemberRenewalAction:", error);
    return false;
  }
}
