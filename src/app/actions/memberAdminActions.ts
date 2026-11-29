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
  getPaginatedRenewalsAction as _getPaginatedRenewalsAction,
  approveMemberRenewalAction as _approveMemberRenewalAction,
  rejectMemberRenewalAction as _rejectMemberRenewalAction,
} from "./memberRenewalActions";
export type { GetPaginatedRenewalsParams } from "./memberRenewalActions";

export type {
  MemberActivityFilter,
  MemberSortOption,
  GetPaginatedMembersParams,
} from "@/dal/memberQueries";
import {
  getPaginatedMembersQuery,
  getMemberByIdOrPhoneQuery,
  getMembersListQuery,
  getMemberProfilePictureQuery,
  type GetPaginatedMembersParams,
} from "@/dal/memberQueries";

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

  return getPaginatedMembersQuery(params);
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

  return getMemberByIdOrPhoneQuery(identifier);
}

export async function getMembersAction(): Promise<Member[]> {
  if (!await verifyMemberAdmin("manage_members")) return [];
  return getMembersListQuery();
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

const updateMemberTierActionInternal = createAdminAction(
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

export async function updateMemberTierAction(
  id: string,
  targetTier: "free" | "premium"
): Promise<ActionResult<{ success: true }>> {
  return updateMemberTierActionInternal(id, targetTier);
}

const deleteMemberActionInternal = createAdminAction(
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

export async function deleteMemberAction(
  id: string
): Promise<ActionResult<{ success: true }>> {
  return deleteMemberActionInternal(id);
}



/**
 * Fetch member profile picture on-demand when opening member view or edit dialog.
 * Keeps bulk pagination queries lightweight by excluding massive base64 payloads.
 */
export async function getMemberProfilePictureAction(id: string): Promise<string | null> {
  const isAuthorized = (await verifyMemberAdmin("manage_members")) || (await verifyMemberAdmin("approve_renewals"));
  if (!isAuthorized) return null;

  return getMemberProfilePictureQuery(id);
}


