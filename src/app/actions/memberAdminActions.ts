"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { Member } from "@/services/db";
import { getSessionUser, invalidateMemberSessionCache } from "@/lib/session";
import { logger } from "@/lib/logger";
import { PaginatedResult } from "@/types/pagination";
import { hasAdminPermission } from "@/lib/permissions";
import { createAdminAction, ActionResult } from "@/lib/actionClient";
import { updateTag } from "next/cache";
import { ensureStorageUrl } from "@/services/storageService";
import { broadcastAccountStatus } from "@/lib/realtimeEmitter";
import { sendServerPurchaseEvent } from "@/lib/analyticsServer";

async function verifyMemberAdmin(permission: "manage_members" | "approve_renewals" = "manage_members"): Promise<boolean> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") return false;
  const role = session.adminRole || "super_admin";
  return hasAdminPermission(role, permission);
}

import {
  MEMBER_SELECT_FIELDS,
  mapPrismaMember,
} from "@/lib/memberFormat";
import {
  getPaginatedRenewalsAction as _getPaginatedRenewalsAction,
  approveMemberRenewalAction as _approveMemberRenewalAction,
  rejectMemberRenewalAction as _rejectMemberRenewalAction,
} from "./memberRenewalActions";
export type { GetPaginatedRenewalsParams } from "./memberRenewalActions";

export type MemberActivityFilter = "all" | "online" | "active_today" | "active_7d" | "active_30d" | "inactive_30d" | "vanished";
export type MemberSortOption = "newest" | "recent_active" | "most_active" | "least_active" | "vanished";

export interface GetPaginatedMembersParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: string;
  tier?: string;
  activity?: MemberActivityFilter;
  sortBy?: MemberSortOption;
}

export async function getPaginatedMembersAction(
  params?: GetPaginatedMembersParams
): Promise<PaginatedResult<Member>> {
  if (!await verifyMemberAdmin("manage_members")) {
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
  const tier = params?.tier;

  const where: Prisma.MemberWhereInput = {};
  const andConditions: Prisma.MemberWhereInput[] = [];

  if (status && status !== "all") {
    if (status === "pending_approval") {
      where.status = { in: ["pending_approval", "pending", "pending_payment"] };
    } else {
      where.status = status;
    }
  }
  if (tier && tier !== "all") {
    if (tier === "free") {
      where.tier = { in: ["free", "founding"] };
    } else {
      where.tier = tier;
    }
  }
  if (search) {
    const isDigitsOnly = /^[0-9+]+$/.test(search);
    const isMemberId = /^mem_/i.test(search);

    if (isDigitsOnly) {
      andConditions.push({
        OR: [
          { phone: { contains: search } },
          { id: { contains: search, mode: "insensitive" } },
        ],
      });
    } else if (isMemberId) {
      andConditions.push({
        OR: [
          { id: { contains: search, mode: "insensitive" } },
          { name: { contains: search, mode: "insensitive" } },
        ],
      });
    } else {
      andConditions.push({
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { phone: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } },
          { address: { contains: search, mode: "insensitive" } },
          { profession: { contains: search, mode: "insensitive" } },
          { id: { contains: search, mode: "insensitive" } },
        ],
      });
    }
  }

  const activity = params?.activity;
  if (activity && activity !== "all") {
    const now = new Date();
    if (activity === "online") {
      const fifteenMinAgo = new Date(now.getTime() - 15 * 60 * 1000);
      where.lastActiveAt = { gte: fifteenMinAgo };
    } else if (activity === "active_today") {
      const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      where.lastActiveAt = { gte: oneDayAgo };
    } else if (activity === "active_7d") {
      const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      where.lastActiveAt = { gte: sevenDaysAgo };
    } else if (activity === "active_30d") {
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      where.lastActiveAt = { gte: thirtyDaysAgo };
    } else if (activity === "inactive_30d") {
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      andConditions.push({
        lastLoginAt: { not: null },
        OR: [
          { lastActiveAt: { lt: thirtyDaysAgo } },
          { lastActiveAt: null },
        ],
      });
    } else if (activity === "vanished") {
      andConditions.push({
        OR: [
          { lastLoginAt: null },
          { loginCount: 0 },
        ],
      });
    }
  }

  if (andConditions.length > 0) {
    where.AND = andConditions;
  }

  const sortBy = params?.sortBy || "newest";
  let orderBy: Prisma.MemberOrderByWithRelationInput | Prisma.MemberOrderByWithRelationInput[] = { createdAt: "desc" };

  if (sortBy === "recent_active") {
    orderBy = [{ lastActiveAt: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }];
  } else if (sortBy === "most_active") {
    orderBy = [{ loginCount: "desc" }, { lastActiveAt: { sort: "desc", nulls: "last" } }];
  } else if (sortBy === "least_active") {
    orderBy = [{ lastActiveAt: { sort: "asc", nulls: "first" } }, { createdAt: "asc" }];
  } else if (sortBy === "vanished") {
    orderBy = [{ lastLoginAt: { sort: "asc", nulls: "first" } }, { createdAt: "desc" }];
  }

  try {
    const [totalItems, data] = await Promise.all([
      prisma.member.count({ where }),
      prisma.member.findMany({
        where,
        orderBy,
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
    logger.error("Error in getPaginatedMembersAction:", error);
    return { data: [], totalItems: 0, totalPages: 1, currentPage: 1, pageSize };
  }
}

export async function getPaginatedRenewalsAction(...args: Parameters<typeof _getPaginatedRenewalsAction>) {
  return _getPaginatedRenewalsAction(...args);
}
export async function approveMemberRenewalAction(id: string) {
  return _approveMemberRenewalAction(id);
}
export async function rejectMemberRenewalAction(id: string) {
  return _rejectMemberRenewalAction(id);
}

export async function getMemberByIdOrPhoneAction(identifier: string): Promise<Member | null> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") return null;
  const role = session.adminRole || "super_admin";
  if (!hasAdminPermission(role, "manage_members") && !hasAdminPermission(role, "manage_transactions")) {
    return null;
  }

  const trimmed = identifier.trim();
  if (!trimmed) return null;

  try {
    const member = await prisma.member.findFirst({
      where: {
        OR: [
          { id: { equals: trimmed, mode: "insensitive" } },
          { phone: { equals: trimmed } },
        ],
      },
      select: MEMBER_SELECT_FIELDS,
    });

    return member ? mapPrismaMember(member) : null;
  } catch (error) {
    logger.error("Error in getMemberByIdOrPhoneAction:", error);
    return null;
  }
}

export async function getMembersAction(): Promise<Member[]> {
  if (!await verifyMemberAdmin("manage_members")) return [];
  try {
    const data = await prisma.member.findMany({
      orderBy: { createdAt: "desc" },
      take: 200,
      select: MEMBER_SELECT_FIELDS,
    });

    return data.map(mapPrismaMember);
  } catch (error) {
    logger.error("Error in getMembersAction:", error);
    return [];
  }
}

export async function updateMemberStatusAction(id: string, status: Member["status"]): Promise<boolean> {
  if (!await verifyMemberAdmin("manage_members")) return false;
  try {
    const member = await prisma.member.findUnique({
      where: { id },
      select: { id: true, joinedDate: true, status: true, tier: true, expiryDate: true, bkashTxnId: true },
    });
    if (!member) return false;

    const updateData: Prisma.MemberUpdateInput = { status };

    if (status === "active") {
      const now = new Date();
      if (!member.joinedDate || isNaN(new Date(member.joinedDate).getTime())) {
        updateData.joinedDate = now;
      }
      const currentExpiry = member.expiryDate ? new Date(member.expiryDate) : null;
      const isExpired = !currentExpiry || isNaN(currentExpiry.getTime()) || currentExpiry < now;

      // Only calculate new expiration date if member was not previously active or was already expired
      if (member.status !== "active" || isExpired) {
        const isFreeTier = member.tier === "free" || member.tier === "founding";
        const expiry = new Date(now);
        expiry.setFullYear(now.getFullYear() + (isFreeTier ? 50 : 1));
        updateData.expiryDate = expiry;
        updateData.renewalStatus = "none";
        updateData.renewalBkashSender = null;
        updateData.renewalBkashTxnId = null;
      }
    }

    await prisma.member.update({
      where: { id },
      data: updateData,
    });
    invalidateMemberSessionCache(id);
    updateTag("admin-stats");

    // Server-side revenue conversion tracking for newly activated premium memberships
    if (status === "active" && member.status !== "active" && member.tier === "premium") {
      const txnId = member.bkashTxnId || `reg_${member.id}_${Date.now()}`;
      void sendServerPurchaseEvent({
        transactionId: txnId,
        memberId: member.id,
        tier: "premium",
        value: 500,
        currency: "BDT",
        paymentType: "bkash",
      });
    }

    return true;
  } catch (error) {
    logger.error("Error in updateMemberStatusAction:", error);
    return false;
  }
}

function getAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || "healthclubfeni@gmail.com").trim().toLowerCase();
}

export async function updateMemberProfileAction(
  id: string,
  nameOrUpdates: string | Partial<Pick<Member, "name" | "phone" | "email" | "address" | "birthDate" | "profession" | "profilePictureUrl">>,
  phone?: string,
  email?: string,
  address?: string,
  birthDate?: string,
  profession?: string,
  profilePictureUrl?: string
): Promise<boolean> {
  const session = await getSessionUser();
  if (!session || (session.userId !== id && session.role !== "admin")) return false;

  const updates = typeof nameOrUpdates === "object"
    ? nameOrUpdates
    : { name: nameOrUpdates, phone, email, address, birthDate, profession, profilePictureUrl };

  if (updates.email && updates.email.trim().toLowerCase() === getAdminEmail() && session.role !== "admin") {
    logger.warn(`[SECURITY] Prevented non-admin user ${id} from claiming ADMIN_EMAIL ${getAdminEmail()}`);
    return false;
  }

  try {
    await prisma.member.update({
      where: { id },
      data: {
        ...(updates.name && { name: updates.name }),
        ...(updates.phone && { phone: updates.phone }),
        ...(updates.email !== undefined && { email: updates.email || null }),
        ...(updates.address !== undefined && { address: updates.address || null }),
        ...(updates.birthDate !== undefined && { birthDate: updates.birthDate ? new Date(updates.birthDate) : null }),
        ...(updates.profession !== undefined && { profession: updates.profession || null }),
        ...(updates.profilePictureUrl !== undefined && { profilePictureUrl: (await ensureStorageUrl(updates.profilePictureUrl, "members", id)) || null }),
      },
    });
    invalidateMemberSessionCache(id);
    updateTag("admin-stats");
    return true;
  } catch (error) {
    logger.error("Error in updateMemberProfileAction:", error);
    return false;
  }
}

export async function updateMemberAction(
  id: string,
  member: {
    name: string;
    phone: string;
    email: string;
    tier: Member["tier"];
    address?: string;
    birthDate?: string;
    profession?: string;
    profilePictureUrl?: string;
  }
): Promise<boolean> {
  if (!await verifyMemberAdmin("manage_members")) {
    logger.warn("Unauthorized attempt to update member");
    return false;
  }
  try {
    const existing = await prisma.member.findUnique({
      where: { id },
      select: { tier: true, status: true, joinedDate: true },
    });

    const updateData: Prisma.MemberUpdateInput = {
      name: member.name,
      phone: member.phone,
      email: member.email || null,
      tier: member.tier,
      address: member.address || null,
      birthDate: member.birthDate ? new Date(member.birthDate) : null,
      profession: member.profession || null,
      profilePictureUrl: (await ensureStorageUrl(member.profilePictureUrl, "members", id)) || null,
    };

    if (existing && existing.tier !== member.tier) {
      const now = new Date();
      if (member.tier === "premium") {
        updateData.status = "active";
        const expiry = new Date(now);
        expiry.setFullYear(now.getFullYear() + 1);
        updateData.expiryDate = expiry;
        updateData.renewalStatus = "none";
      } else if (member.tier === "free") {
        if (existing.status === "inactive" || existing.status === "pending_approval") {
          updateData.status = "active";
        }
        updateData.renewalStatus = "none";
      }
    }

    await prisma.member.update({
      where: { id },
      data: updateData,
    });
    invalidateMemberSessionCache(id);
    updateTag("admin-stats");

    // Server-side revenue conversion tracking if member was upgraded to premium
    if (existing && existing.tier !== "premium" && member.tier === "premium") {
      void sendServerPurchaseEvent({
        transactionId: `admin_upgrade_${id}_${Date.now()}`,
        memberId: id,
        tier: "premium",
        value: 500,
        currency: "BDT",
        paymentType: "bkash",
      });
    }

    return true;
  } catch (error) {
    logger.error("Error in updateMemberAction:", error);
    return false;
  }
}

export const updateMemberTierAction = createAdminAction(
  "updateMemberTierAction",
  async (_ctx, id: string, targetTier: "free" | "premium"): Promise<ActionResult<{ success: true }>> => {
    const member = await prisma.member.findUnique({
      where: { id },
      select: { id: true, joinedDate: true, status: true, tier: true, bkashTxnId: true },
    });
    if (!member) {
      return { success: false, error: "মেম্বার খুঁজে পাওয়া যায়নি।" };
    }

    const now = new Date();
    const updateData: Prisma.MemberUpdateInput = {
      tier: targetTier,
    };

    if (targetTier === "premium") {
      updateData.status = "active";
      if (!member.joinedDate || isNaN(new Date(member.joinedDate).getTime())) {
        updateData.joinedDate = now;
      }
      const expiry = new Date(now);
      expiry.setFullYear(now.getFullYear() + 1);
      updateData.expiryDate = expiry;
      updateData.renewalStatus = "none";
    } else {
      if (member.status === "inactive" || member.status === "pending_approval") {
        updateData.status = "active";
      }
      if (!member.joinedDate || isNaN(new Date(member.joinedDate).getTime())) {
        updateData.joinedDate = now;
      }
      const expiry = new Date(now);
      expiry.setFullYear(now.getFullYear() + 50);
      updateData.expiryDate = expiry;
      updateData.renewalStatus = "none";
    }

    await prisma.member.update({
      where: { id },
      data: updateData,
    });

    invalidateMemberSessionCache(id);
    updateTag("admin-stats");

    // Server-side revenue conversion tracking if member was upgraded to premium
    if (targetTier === "premium" && member.tier !== "premium") {
      const txnId = member.bkashTxnId || `upgrade_${member.id}_${Date.now()}`;
      void sendServerPurchaseEvent({
        transactionId: txnId,
        memberId: member.id,
        tier: "premium",
        value: 500,
        currency: "BDT",
        paymentType: "bkash",
      });
    }

    return { success: true };
  },
  { permission: "manage_members" }
);

export const deleteMemberAction = createAdminAction(
  "deleteMemberAction",
  async (_ctx, id: string): Promise<ActionResult<{ success: true }>> => {
    const txCount = await prisma.transaction.count({
      where: { memberId: id },
    });

    if (txCount > 0) {
      logger.warn(`Cannot delete member ${id}: has ${txCount} recorded financial transactions`);
      return {
        success: false,
        error: "এই মেম্বারের আর্থিক লেনদেনের রেকর্ড থাকায় অ্যাকাউন্টটি স্থায়ীভাবে মুছে ফেলা যাবে না। প্রয়োজনে স্ট্যাটাস নিষ্ক্রিয় করুন।",
      };
    }

    await prisma.member.delete({
      where: { id },
    });
    invalidateMemberSessionCache(id);
    broadcastAccountStatus({ memberId: id, status: "deleted" });
    updateTag("admin-stats");
    return { success: true };
  },
  { permission: "manage_members" }
);



/**
 * Fetch member profile picture on-demand when opening member view or edit dialog.
 * Keeps bulk pagination queries lightweight by excluding massive base64 payloads.
 */
export async function getMemberProfilePictureAction(id: string): Promise<string | null> {
  const isAuthorized = (await verifyMemberAdmin("manage_members")) || (await verifyMemberAdmin("approve_renewals"));
  if (!isAuthorized) return null;

  try {
    const member = await prisma.member.findUnique({
      where: { id },
      select: { profilePictureUrl: true },
    });
    return member?.profilePictureUrl || null;
  } catch (error) {
    logger.error("Error in getMemberProfilePictureAction:", error);
    return null;
  }
}


