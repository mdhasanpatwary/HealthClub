import { Prisma } from "@prisma/client";
import { Transaction } from "@/services/db";

export const TRANSACTION_SELECT_FIELDS = {
  id: true,
  memberId: true,
  memberName: true,
  partnerId: true,
  partnerName: true,
  staffId: true,
  staffName: true,
  deskName: true,
  amount: true,
  saved: true,
  date: true,
  createdAt: true,
} as const;

export type PrismaTransactionRecord = Prisma.TransactionGetPayload<{
  select: typeof TRANSACTION_SELECT_FIELDS;
}>;

export function mapPrismaTransaction(t: PrismaTransactionRecord): Transaction {
  const resolvedDate = t.date || (t as { createdAt?: Date }).createdAt || new Date();
  const dateIso = resolvedDate instanceof Date ? resolvedDate.toISOString() : new Date(resolvedDate).toISOString();

  return {
    id: t.id,
    memberId: t.memberId,
    memberName: t.memberName,
    partnerId: t.partnerId,
    partnerName: t.partnerName,
    staffId: t.staffId || undefined,
    staffName: t.staffName || undefined,
    deskName: t.deskName || undefined,
    amount: t.amount,
    saved: t.saved,
    date: dateIso,
  };
}

export function isTransactionError(
  result: Transaction | { error: string }
): result is { error: string } {
  return "error" in result;
}

export function formatTransactionDateTime(dateStr?: string | Date | null): {
  date: string;
  time: string;
  full: string;
} {
  if (!dateStr) {
    return { date: "—", time: "", full: "—" };
  }
  const d = typeof dateStr === "string" ? new Date(dateStr) : dateStr;
  if (isNaN(d.getTime())) {
    return { date: "—", time: "", full: "—" };
  }

  const dateFormatted = d.toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const timeFormatted = d.toLocaleTimeString("bn-BD", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return {
    date: dateFormatted,
    time: timeFormatted,
    full: `${dateFormatted}, ${timeFormatted}`,
  };
}

export function resolveTransactionAddedBy(t?: {
  staffName?: string | null;
  deskName?: string | null;
  memberName?: string | null;
} | null): string {
  if (!t || (!t.staffName?.trim() && !t.deskName?.trim())) {
    return "ডাটা নেই";
  }

  const staff = t.staffName?.trim();
  const desk = t.deskName?.trim();

  if (!staff) {
    return desk || "ডাটা নেই";
  }

  if (desk && !staff.includes(desk) && !desk.includes(staff)) {
    if (staff.includes("(মেম্বার")) {
      return staff;
    }
    return `${staff} (${desk})`;
  }

  return staff;
}
