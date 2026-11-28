import "server-only";
import { prisma, withDbRetry } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { TRANSACTION_SELECT_FIELDS } from "@/lib/transactionFormat";

export interface CreateTransactionRecordParams {
  memberId: string;
  partnerId: string;
  billAmount: number;
  validatedSaved: number;
  date?: string;
  staffName?: string | null;
  deskName?: string | null;
  staffId?: string | null;
  isMemberSelfSubmitted: boolean;
  isAdmin: boolean;
}

export interface UpdateTransactionRecordParams {
  txId: string;
  partnerId: string;
  memberId?: string;
  billAmount: number;
  validatedSaved: number;
  date?: string;
  staffName?: string;
  deskName?: string;
  sessionRole?: string;
  sessionUserId: string;
  isAdmin: boolean;
}

export interface ApproveTransactionRecordParams {
  cleanTxId: string;
  isAdmin: boolean;
  isPartner: boolean;
  partnerId: string | null;
  approvedStaffId: string | null;
  approvedStaffName: string;
  approvedDeskName: string;
}

/**
 * Service to execute transaction creation with atomic member savings update.
 */
export async function executeAddTransaction(params: CreateTransactionRecordParams) {
  const {
    memberId,
    partnerId,
    billAmount,
    validatedSaved,
    date,
    staffName,
    deskName,
    staffId,
    isMemberSelfSubmitted,
    isAdmin,
  } = params;

  // Verify member validity and active status
  const member = await withDbRetry(() =>
    prisma.member.findUnique({
      where: { id: memberId },
      select: { id: true, name: true, status: true, expiryDate: true },
    })
  );

  if (!member) {
    return { error: "MEMBER_NOT_FOUND" as const };
  }

  if (!isAdmin) {
    if (member.status !== "active") {
      return { error: "MEMBER_INACTIVE" as const };
    }
    const currentDate = new Date();
    const expiryDate = new Date(member.expiryDate);
    expiryDate.setHours(23, 59, 59, 999);
    if (expiryDate < currentDate) {
      return { error: "MEMBER_EXPIRED" as const };
    }
  }

  const partner = await withDbRetry(() =>
    prisma.partner.findUnique({
      where: { id: partnerId },
      select: { id: true, name: true },
    })
  );

  if (!partner) {
    return { error: "PARTNER_NOT_FOUND" as const };
  }

  const newTxId = `tx_${crypto.randomUUID()}`;
  const txDate = date ? new Date(date) : new Date();
  const effectiveDate = isNaN(txDate.getTime()) ? new Date() : txDate;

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
          staffId,
          staffName,
          deskName,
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

  return {
    data,
    member,
    partner,
  };
}

/**
 * Service to execute transaction update with atomic delta savings recalculation.
 */
export async function executeUpdateTransaction(params: UpdateTransactionRecordParams) {
  const {
    txId,
    partnerId,
    memberId,
    billAmount,
    validatedSaved,
    date,
    staffName,
    deskName,
    sessionUserId,
    isAdmin,
  } = params;

  return withDbRetry(() =>
    prisma.$transaction(async (txPrisma) => {
      // 1. Fetch existing transaction INSIDE the atomic transaction boundary
      const existingTx = await txPrisma.transaction.findUnique({
        where: { id: txId },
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

      if (!isAdmin) {
        if (sessionUserId !== existingTx.memberId) {
          throw new Error("FORBIDDEN_NOT_OWNER");
        }

        if (existingTx.staffId || !isExistingPending) {
          throw new Error("FORBIDDEN_VERIFIED_STAFF");
        }
      }

      // Determine target member
      const targetMemberId =
        isAdmin && memberId?.trim()
          ? memberId.trim()
          : existingTx.memberId;

      const targetMember = await txPrisma.member.findUnique({
        where: { id: targetMemberId },
        select: { id: true, name: true, status: true, expiryDate: true },
      });

      if (!targetMember) {
        throw new Error("MEMBER_NOT_FOUND");
      }

      if (!isAdmin) {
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
        where: { id: partnerId },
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
      } else if (isAdmin) {
        // Admin updating/verifying a previously pending member transaction:
        const isStillPending =
          deskName?.includes("pending_verification") ||
          deskName?.includes("অপেক্ষমান") ||
          deskName === "মেম্বার ড্যাশবোর্ড" ||
          staffName?.includes("(মেম্বার)") ||
          staffName?.includes("(স্বঘোষিত");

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

      if (date) {
        const parsedDate = new Date(date);
        if (!isNaN(parsedDate.getTime())) {
          updatePayload.date = parsedDate;
        }
      }

      if (staffName !== undefined) {
        updatePayload.staffName = staffName;
      }
      if (deskName !== undefined) {
        updatePayload.deskName = deskName;
      }

      const txRecord = await txPrisma.transaction.update({
        where: { id: existingTx.id },
        data: updatePayload,
        select: TRANSACTION_SELECT_FIELDS,
      });

      return txRecord;
    })
  );
}

/**
 * Service to execute transaction approval with atomic member savings increment.
 */
export async function executeApproveTransaction(params: ApproveTransactionRecordParams) {
  const {
    cleanTxId,
    isPartner,
    partnerId,
    approvedStaffId,
    approvedStaffName,
    approvedDeskName,
  } = params;

  const tx = await withDbRetry(() =>
    prisma.transaction.findUnique({
      where: { id: cleanTxId },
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
    return { error: "NOT_FOUND" as const };
  }

  if (isPartner && tx.partnerId !== partnerId) {
    return { error: "FORBIDDEN_PARTNER" as const };
  }

  const isPending =
    tx.deskName?.includes("pending_verification") ||
    tx.deskName?.includes("অপেক্ষমান") ||
    tx.deskName === "মেম্বার ড্যাশবোর্ড" ||
    tx.staffName?.includes("(মেম্বার)") ||
    tx.staffName?.includes("(স্বঘোষিত");

  if (!isPending) {
    return { error: "ALREADY_VERIFIED" as const };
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

  return { tx };
}
