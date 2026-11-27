"use server";

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { Transaction } from "@/services/db";
import { PartnerAnalyticsData, MonthlyTrendPoint, DayDistribution, MonthlySettlementStatement } from "@/types/partnerAnalytics";
import { TRANSACTION_SELECT_FIELDS, mapPrismaTransaction } from "@/lib/transactionFormat";

const BN_MONTHS = [
  "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
  "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
];

const EN_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const DAYS_META = [
  { dayIndex: 0, dayNameBn: "রবিবার", dayNameEn: "Sunday" },
  { dayIndex: 1, dayNameBn: "সোমবার", dayNameEn: "Monday" },
  { dayIndex: 2, dayNameBn: "মঙ্গলবার", dayNameEn: "Tuesday" },
  { dayIndex: 3, dayNameBn: "বুধবার", dayNameEn: "Wednesday" },
  { dayIndex: 4, dayNameBn: "বৃহস্পতিবার", dayNameEn: "Thursday" },
  { dayIndex: 5, dayNameBn: "শুক্রবার", dayNameEn: "Friday" },
  { dayIndex: 6, dayNameBn: "শনিবার", dayNameEn: "Saturday" },
];

interface OverallSummaryRow {
  total_patients_served: bigint | number;
  unique_patients_count: bigint | number;
  total_gross_billed: bigint | number;
  total_discount_dispensed: bigint | number;
}

interface MonthlyAggRow {
  month_key: string;
  patient_count: bigint | number;
  unique_patients: bigint | number;
  total_amount: bigint | number;
  total_discount: bigint | number;
}

interface DayAggRow {
  day_index: number;
  tx_count: bigint | number;
  total_amount: bigint | number;
  total_discount: bigint | number;
}

export async function getPartnerAnalyticsAction(): Promise<{
  success: boolean;
  data?: PartnerAnalyticsData;
  error?: string;
  errorKey?: string;
}> {
  const session = await getSessionUser();
  if (!session || (session.role !== "partner" && session.role !== "partner_staff")) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস।", errorKey: "partner.errors.unauthorized" };
  }

  const partnerId = session.role === "partner_staff" ? session.partnerId || session.userId : session.userId;

  try {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth(); // 0-indexed
    const twelveMonthsAgo = new Date(currentYear, currentMonth - 11, 1, 0, 0, 0, 0);

    const prevMonthDate = new Date(currentYear, currentMonth - 1, 1);
    const prevYear = prevMonthDate.getFullYear();
    const prevMonth = prevMonthDate.getMonth();

    const currentMonthKey = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}`;
    const prevMonthKey = `${prevYear}-${String(prevMonth + 1).padStart(2, "0")}`;

    // Concurrently execute lean SQL pushdown aggregations to eliminate full-table data transfer
    const [overallSummaryRows, monthlyAggRows, dayAggRows] = await Promise.all([
      prisma.$queryRaw<OverallSummaryRow[]>`
        SELECT
          COUNT(*)::bigint AS total_patients_served,
          COUNT(DISTINCT member_id)::bigint AS unique_patients_count,
          COALESCE(SUM(amount), 0)::bigint AS total_gross_billed,
          COALESCE(SUM(saved), 0)::bigint AS total_discount_dispensed
        FROM transactions
        WHERE partner_id = ${partnerId}
      `,
      prisma.$queryRaw<MonthlyAggRow[]>`
        SELECT
          TO_CHAR(date AT TIME ZONE 'Asia/Dhaka', 'YYYY-MM') AS month_key,
          COUNT(*)::bigint AS patient_count,
          COUNT(DISTINCT member_id)::bigint AS unique_patients,
          COALESCE(SUM(amount), 0)::bigint AS total_amount,
          COALESCE(SUM(saved), 0)::bigint AS total_discount
        FROM transactions
        WHERE partner_id = ${partnerId}
          AND date >= ${twelveMonthsAgo}
        GROUP BY TO_CHAR(date AT TIME ZONE 'Asia/Dhaka', 'YYYY-MM')
        ORDER BY month_key ASC
      `,
      prisma.$queryRaw<DayAggRow[]>`
        SELECT
          EXTRACT(DOW FROM date AT TIME ZONE 'Asia/Dhaka')::int AS day_index,
          COUNT(*)::bigint AS tx_count,
          COALESCE(SUM(amount), 0)::bigint AS total_amount,
          COALESCE(SUM(saved), 0)::bigint AS total_discount
        FROM transactions
        WHERE partner_id = ${partnerId}
          AND date >= ${twelveMonthsAgo}
        GROUP BY EXTRACT(DOW FROM date AT TIME ZONE 'Asia/Dhaka')
        ORDER BY day_index ASC
      `,
    ]);

    const summary = overallSummaryRows[0];
    const totalPatientsServed = Number(summary?.total_patients_served ?? 0);
    const uniquePatientsCount = Number(summary?.unique_patients_count ?? 0);
    const totalGrossBilled = Number(summary?.total_gross_billed ?? 0);
    const totalDiscountDispensed = Number(summary?.total_discount_dispensed ?? 0);

    const netPatientPaid = totalGrossBilled - totalDiscountDispensed;
    const averageDiscountPerPatient =
      totalPatientsServed > 0 ? Math.round(totalDiscountDispensed / totalPatientsServed) : 0;

    // Day of week buckets (0-6)
    const dayMap = new Map<number, { count: number; totalAmount: number; totalDiscount: number }>();
    for (const row of dayAggRows) {
      dayMap.set(Number(row.day_index), {
        count: Number(row.tx_count ?? 0),
        totalAmount: Number(row.total_amount ?? 0),
        totalDiscount: Number(row.total_discount ?? 0),
      });
    }

    const dayDistributions: DayDistribution[] = DAYS_META.map((meta) => {
      const bucket = dayMap.get(meta.dayIndex) || { count: 0, totalAmount: 0, totalDiscount: 0 };
      const percentage =
        totalPatientsServed > 0 ? Math.round((bucket.count / totalPatientsServed) * 100) : 0;
      return {
        dayIndex: meta.dayIndex,
        dayNameBn: meta.dayNameBn,
        dayNameEn: meta.dayNameEn,
        count: bucket.count,
        percentage,
        totalAmount: bucket.totalAmount,
        totalDiscount: bucket.totalDiscount,
      };
    });

    // Find peak visiting day
    let peakDay = dayDistributions[0];
    for (const d of dayDistributions) {
      if (d.count > peakDay.count) {
        peakDay = d;
      }
    }

    // Monthly groups from SQL aggregate rows
    const monthGroups: Record<
      string,
      {
        year: number;
        month: number;
        patientCount: number;
        uniquePatients: number;
        gross: number;
        saved: number;
      }
    > = {};

    for (const row of monthlyAggRows) {
      const parts = row.month_key.split("-");
      const txYear = parseInt(parts[0], 10);
      const txMonth = parseInt(parts[1], 10) - 1;
      monthGroups[row.month_key] = {
        year: txYear,
        month: txMonth,
        patientCount: Number(row.patient_count ?? 0),
        uniquePatients: Number(row.unique_patients ?? 0),
        gross: Number(row.total_amount ?? 0),
        saved: Number(row.total_discount ?? 0),
      };
    }

    const sortedMonthKeys = Object.keys(monthGroups).sort();
    const trendKeys = [...sortedMonthKeys];
    if (!trendKeys.includes(currentMonthKey)) {
      trendKeys.push(currentMonthKey);
    }
    trendKeys.sort();

    const monthlyTrends: MonthlyTrendPoint[] = trendKeys.map((key) => {
      const parts = key.split("-");
      const y = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10) - 1;
      const group = monthGroups[key];

      const patientCount = group ? group.patientCount : 0;
      const uniquePatients = group ? group.uniquePatients : 0;
      const totalAmount = group ? group.gross : 0;
      const totalDiscount = group ? group.saved : 0;

      return {
        monthKey: key,
        monthLabelBn: `${BN_MONTHS[m]} ${y}`,
        monthLabelEn: `${EN_MONTHS[m]} ${y}`,
        patientCount,
        uniquePatients,
        totalAmount,
        totalDiscount,
        netAmount: totalAmount - totalDiscount,
      };
    });

    // Settlement statements (Descending order - most recent first; transactions loaded on-demand)
    const settlementStatements: MonthlySettlementStatement[] = [...sortedMonthKeys]
      .reverse()
      .map((key) => {
        const group = monthGroups[key];
        const m = group.month;
        const y = group.year;

        return {
          monthKey: key,
          monthLabelBn: `${BN_MONTHS[m]} ${y}`,
          monthLabelEn: `${EN_MONTHS[m]} ${y}`,
          year: y,
          month: m + 1,
          totalTransactions: group.patientCount,
          uniquePatients: group.uniquePatients,
          grossAmount: group.gross,
          totalDiscountDispensed: group.saved,
          netPatientPaid: group.gross - group.saved,
          status: "settled",
          transactions: [],
        };
      });

    const currentMonthGroup = monthGroups[currentMonthKey];
    const prevMonthGroup = monthGroups[prevMonthKey];

    const analyticsData: PartnerAnalyticsData = {
      totalPatientsServed,
      uniquePatientsCount,
      totalGrossBilled,
      totalDiscountDispensed,
      netPatientPaid,
      averageDiscountPerPatient,
      currentMonthPatients: currentMonthGroup ? currentMonthGroup.patientCount : 0,
      currentMonthDiscount: currentMonthGroup ? currentMonthGroup.saved : 0,
      lastMonthPatients: prevMonthGroup ? prevMonthGroup.patientCount : 0,
      lastMonthDiscount: prevMonthGroup ? prevMonthGroup.saved : 0,
      peakVisitingDay: {
        dayNameBn: peakDay.count > 0 ? peakDay.dayNameBn : "তথ্য নেই",
        dayNameEn: peakDay.count > 0 ? peakDay.dayNameEn : "No Data",
        count: peakDay.count,
        percentage: peakDay.percentage,
      },
      monthlyTrends,
      dayDistributions,
      settlementStatements,
    };

    return { success: true, data: analyticsData };
  } catch (error) {
    logger.error("Error in getPartnerAnalyticsAction:", error);
    return { success: false, error: "অ্যানালিটিক্স ডেটা লোড করতে সমস্যা হয়েছে।" };
  }
}

export interface GetPartnerMonthlyTransactionsParams {
  monthKey?: string;
  page?: number;
  pageSize?: number;
}

export interface GetPartnerMonthlyTransactionsResult {
  success: boolean;
  transactions: Transaction[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  hasMore: boolean;
  error?: string;
}

export async function getPartnerMonthlyTransactionsAction(
  params?: GetPartnerMonthlyTransactionsParams
): Promise<GetPartnerMonthlyTransactionsResult> {
  const session = await getSessionUser();
  if (!session || (session.role !== "partner" && session.role !== "partner_staff")) {
    return {
      success: false,
      transactions: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: 10,
      hasMore: false,
      error: "অননুমোদিত অ্যাক্সেস।",
    };
  }

  const partnerId = session.role === "partner_staff" ? session.partnerId || session.userId : session.userId;
  const page = Math.max(Number(params?.page || 1), 1);
  const pageSize = Math.max(Number(params?.pageSize || 10), 1);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const where: any = { partnerId };

  if (params?.monthKey && /^\d{4}-\d{2}$/.test(params.monthKey)) {
    const [yStr, mStr] = params.monthKey.split("-");
    const year = parseInt(yStr, 10);
    const month = parseInt(mStr, 10);
    const startDate = new Date(year, month - 1, 1, 0, 0, 0, 0);
    const endDate = new Date(year, month, 0, 23, 59, 59, 999);
    where.date = { gte: startDate, lte: endDate };
  }

  try {
    const [totalItems, rawTxs] = await Promise.all([
      prisma.transaction.count({ where }),
      prisma.transaction.findMany({
        where,
        orderBy: { date: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: TRANSACTION_SELECT_FIELDS,
      }),
    ]);

    const transactions = rawTxs.map(mapPrismaTransaction);

    const totalPages = Math.ceil(totalItems / pageSize) || 1;

    return {
      success: true,
      transactions,
      totalItems,
      totalPages,
      currentPage: page,
      pageSize,
      hasMore: page < totalPages,
    };
  } catch (error) {
    logger.error("Error in getPartnerMonthlyTransactionsAction:", error);
    return {
      success: false,
      transactions: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize,
      hasMore: false,
      error: "ট্রানজেকশন লোড করতে সমস্যা হয়েছে।",
    };
  }
}
