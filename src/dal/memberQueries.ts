import "server-only";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { Member } from "@/services/db";
import { MEMBER_SELECT_FIELDS, mapPrismaMember } from "@/lib/memberFormat";
import { PaginatedResult } from "@/types/pagination";
import { logger } from "@/lib/logger";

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

/**
 * DAL query to fetch paginated members with search, tier, status, activity and sort filters.
 */
export async function getPaginatedMembersQuery(
  params?: GetPaginatedMembersParams
): Promise<PaginatedResult<Member>> {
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
    logger.error("Error in getPaginatedMembersQuery:", error);
    return { data: [], totalItems: 0, totalPages: 1, currentPage: 1, pageSize };
  }
}

/**
 * DAL query to fetch a member by ID or phone number.
 */
export async function getMemberByIdOrPhoneQuery(identifier: string): Promise<Member | null> {
  const cleanId = identifier.trim();
  if (!cleanId) return null;

  try {
    const isPhone = /^(?:\+8801|8801|01)[3-9]\d{8}$/.test(cleanId);
    const member = await prisma.member.findFirst({
      where: isPhone ? { phone: cleanId } : { id: cleanId },
      select: MEMBER_SELECT_FIELDS,
    });

    if (!member) return null;
    return mapPrismaMember(member);
  } catch (error) {
    logger.error("Error in getMemberByIdOrPhoneQuery:", error);
    return null;
  }
}

/**
 * DAL query to fetch member list (up to 1000).
 */
export async function getMembersListQuery(): Promise<Member[]> {
  try {
    const members = await prisma.member.findMany({
      orderBy: { createdAt: "desc" },
      take: 1000,
      select: MEMBER_SELECT_FIELDS,
    });
    return members.map(mapPrismaMember);
  } catch (error) {
    logger.error("Error in getMembersListQuery:", error);
    return [];
  }
}

/**
 * DAL query to fetch a member's profile picture.
 */
export async function getMemberProfilePictureQuery(id: string): Promise<string | null> {
  const cleanId = id?.trim();
  if (!cleanId) return null;

  try {
    const member = await prisma.member.findUnique({
      where: { id: cleanId },
      select: { profilePictureUrl: true },
    });
    return member?.profilePictureUrl || null;
  } catch (error) {
    logger.error("Error in getMemberProfilePictureQuery:", error);
    return null;
  }
}
