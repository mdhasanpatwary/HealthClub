import "server-only";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { Transaction } from "@/services/db";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { PaginatedResult } from "@/types/pagination";
import { hasAdminPermission } from "@/lib/permissions";
import { TRANSACTION_SELECT_FIELDS, mapPrismaTransaction } from "@/lib/transactionFormat";

export interface GetPaginatedTransactionsParams {
  page?: number;
  pageSize?: number;
  search?: string;
  memberId?: string;
  partnerId?: string;
}

export async function getPaginatedTransactions(
  params?: GetPaginatedTransactionsParams
): Promise<PaginatedResult<Transaction>> {
  const session = await getSessionUser();
  if (!session) {
    return {
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: Math.min(100, Math.max(1, params?.pageSize || 10)),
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
        pageSize: Math.min(100, Math.max(1, params?.pageSize || 10)),
      };
    }
  }

  const page = Math.max(1, params?.page || 1);
  const pageSize = Math.min(100, Math.max(1, params?.pageSize || 10));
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
    logger.error("Error in getPaginatedTransactions:", error);
    return { data: [], totalItems: 0, totalPages: 1, currentPage: 1, pageSize };
  }
}

export async function getTransactions(memberId?: string, limit?: number): Promise<Transaction[]> {
  const session = await getSessionUser();
  if (!session) return [];

  const isAdminWithTxPerm = session.role === "admin" && hasAdminPermission(session.adminRole || "super_admin", "view_transactions");
  if (!isAdminWithTxPerm) {
    if (!memberId || session.userId !== memberId) {
      return [];
    }
  }
  try {
    const data = await prisma.transaction.findMany({
      where: memberId ? { memberId } : undefined,
      orderBy: { createdAt: "desc" },
      take: limit ?? (memberId ? 20 : 100),
      select: TRANSACTION_SELECT_FIELDS,
    });

    return data.map(mapPrismaTransaction);
  } catch (error) {
    logger.error("Error in getTransactions:", error);
    return [];
  }
}
