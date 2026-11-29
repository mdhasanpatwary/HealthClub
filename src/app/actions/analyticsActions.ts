"use server";

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { hasAdminPermission } from "@/lib/permissions";
import {
  AdminRevenueAnalyticsData,
  RevenueKpis,
  MonthlyFinancialPoint,
  TopPartnerPerformance,
  RenewalRetentionMetrics,
  TierBreakdownMetrics,
} from "@/types/revenueAnalytics";
import { resolveTransactionAddedBy } from "@/lib/transactionFormat";
import { withMemoryCache } from "@/lib/memoryCache";
import { BN_MONTHS, EN_MONTHS } from "@/lib/dateUtils";

interface SummaryStatsRow {
  total_members: bigint | number;
  active_premium_count: bigint | number;
  active_founding_count: bigint | number;
  total_renewed_count: bigint | number;
  pending_renewals_count: bigint | number;
  expired_members_count: bigint | number;
  total_transactions: bigint | number;
  total_medical_billed: bigint | number;
  total_member_savings: bigint | number;
  this_month_transactions: bigint | number;
  this_month_medical_billed: bigint | number;
  this_month_member_savings: bigint | number;
  total_hospital_bills_count: bigint | number;
  total_hospital_bills_amount: bigint | number;
  this_month_hospital_bills_count: bigint | number;
  this_month_hospital_bills_amount: bigint | number;
  total_expenses_count: bigint | number;
  total_expenses_amount: bigint | number;
  this_month_expenses_count: bigint | number;
  this_month_expenses_amount: bigint | number;
}

interface MonthlyExpenseRow {
  month_key: string;
  expense_amount: bigint | number;
  expense_count: bigint | number;
}

interface MonthlyMemberRow {
  month_key: string;
  total_count: bigint | number;
  premium_count: bigint | number;
  founding_count: bigint | number;
}

interface MonthlyRenewalRow {
  month_key: string;
  renewal_count: bigint | number;
}

interface MonthlyTransactionRow {
  month_key: string;
  medical_billed: bigint | number;
  member_savings: bigint | number;
  transaction_count: bigint | number;
}

interface MonthlyHospitalBillRow {
  month_key: string;
  bill_amount: bigint | number;
  bill_count: bigint | number;
}

interface PartnerPerformanceRow {
  partner_id: string;
  partner_name: string;
  category: string;
  total_billed: bigint | number;
  total_saved: bigint | number;
  transaction_count: bigint | number;
  unique_patients: bigint | number;
}

interface PartnerHospitalBillRow {
  partner_id: string;
  total_received: bigint | number;
}

const fetchAdminRevenueAnalyticsInternal = async (): Promise<AdminRevenueAnalyticsData> => {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const startOfCurrentMonth = new Date(currentYear, currentMonth, 1);

  // 1. Concurrently query pricing, summary stats, monthly aggregates and partner records
  const [
    pricingSettings,
    summaryStatsRows,
    monthlyMemberRows,
    monthlyRenewalRows,
    monthlyTransactionRows,
    monthlyHospitalBillRows,
    monthlyExpenseRows,
    partnerPerformanceRows,
    partnerHospitalBillRows,
    recentPartnerTransactions,
  ] = await Promise.all([
    prisma.systemSetting.findMany({
      where: { key: { in: ["premium_fee", "founding_fee"] } },
      select: { key: true, value: true },
    }),
    prisma.$queryRaw<SummaryStatsRow[]>`
      SELECT
        (SELECT COUNT(*) FROM members) AS total_members,
        (SELECT COUNT(*) FROM members WHERE tier = 'premium' AND status = 'active' AND expiry_date >= ${now}) AS active_premium_count,
        (SELECT COUNT(*) FROM members WHERE tier IN ('founding', 'free') AND status = 'active' AND expiry_date >= ${now}) AS active_founding_count,
        (SELECT COUNT(*) FROM members m WHERE m.tier = 'premium' AND (m.expiry_date > (m.joined_date + INTERVAL '1 year') OR EXISTS (SELECT 1 FROM member_notifications mn WHERE mn.member_id = m.id AND mn.type = 'renewal_approved'))) AS total_renewed_count,
        (SELECT COUNT(*) FROM members WHERE renewal_status = 'pending') AS pending_renewals_count,
        (SELECT COUNT(*) FROM members WHERE expiry_date < ${now} AND (renewal_status IS NULL OR renewal_status != 'pending')) AS expired_members_count,
        (SELECT COUNT(*) FROM transactions) AS total_transactions,
        (SELECT COALESCE(SUM(amount), 0) FROM transactions) AS total_medical_billed,
        (SELECT COALESCE(SUM(saved), 0) FROM transactions) AS total_member_savings,
        (SELECT COUNT(*) FROM transactions WHERE COALESCE(date, created_at) >= ${startOfCurrentMonth}) AS this_month_transactions,
        (SELECT COALESCE(SUM(amount), 0) FROM transactions WHERE COALESCE(date, created_at) >= ${startOfCurrentMonth}) AS this_month_medical_billed,
        (SELECT COALESCE(SUM(saved), 0) FROM transactions WHERE COALESCE(date, created_at) >= ${startOfCurrentMonth}) AS this_month_member_savings,
        (SELECT COUNT(*) FROM hospital_bills) AS total_hospital_bills_count,
        (SELECT COALESCE(SUM(amount), 0) FROM hospital_bills) AS total_hospital_bills_amount,
        (SELECT COUNT(*) FROM hospital_bills WHERE received_at >= ${startOfCurrentMonth}) AS this_month_hospital_bills_count,
        (SELECT COALESCE(SUM(amount), 0) FROM hospital_bills WHERE received_at >= ${startOfCurrentMonth}) AS this_month_hospital_bills_amount,
        (SELECT COUNT(*) FROM expenses) AS total_expenses_count,
        (SELECT COALESCE(SUM(amount), 0) FROM expenses) AS total_expenses_amount,
        (SELECT COUNT(*) FROM expenses WHERE date >= ${startOfCurrentMonth}) AS this_month_expenses_count,
        (SELECT COALESCE(SUM(amount), 0) FROM expenses WHERE date >= ${startOfCurrentMonth}) AS this_month_expenses_amount
    `,
    prisma.$queryRaw<MonthlyMemberRow[]>`
      SELECT
        TO_CHAR(COALESCE(created_at, joined_date), 'YYYY-MM') AS month_key,
        COUNT(*) FILTER (WHERE status = 'active') AS total_count,
        COUNT(*) FILTER (WHERE tier = 'premium' AND status = 'active') AS premium_count,
        COUNT(*) FILTER (WHERE tier IN ('founding', 'free') AND status = 'active') AS founding_count
      FROM members
      WHERE COALESCE(created_at, joined_date) IS NOT NULL
      GROUP BY TO_CHAR(COALESCE(created_at, joined_date), 'YYYY-MM')
      ORDER BY month_key ASC
    `,
    prisma.$queryRaw<MonthlyRenewalRow[]>`
      SELECT
        TO_CHAR(mn.created_at, 'YYYY-MM') AS month_key,
        COUNT(*) AS renewal_count
      FROM member_notifications mn
      JOIN members m ON mn.member_id = m.id
      WHERE mn.type = 'renewal_approved' AND mn.created_at IS NOT NULL AND m.tier = 'premium'
      GROUP BY TO_CHAR(mn.created_at, 'YYYY-MM')
      ORDER BY month_key ASC
    `,
    prisma.$queryRaw<MonthlyTransactionRow[]>`
      SELECT
        TO_CHAR(COALESCE(date, created_at), 'YYYY-MM') AS month_key,
        COALESCE(SUM(amount), 0) AS medical_billed,
        COALESCE(SUM(saved), 0) AS member_savings,
        COUNT(*) AS transaction_count
      FROM transactions
      WHERE COALESCE(date, created_at) IS NOT NULL
      GROUP BY TO_CHAR(COALESCE(date, created_at), 'YYYY-MM')
      ORDER BY month_key ASC
    `,
    prisma.$queryRaw<MonthlyHospitalBillRow[]>`
      SELECT
        TO_CHAR(received_at, 'YYYY-MM') AS month_key,
        COALESCE(SUM(amount), 0) AS bill_amount,
        COUNT(*) AS bill_count
      FROM hospital_bills
      WHERE received_at IS NOT NULL
      GROUP BY TO_CHAR(received_at, 'YYYY-MM')
      ORDER BY month_key ASC
    `,
    prisma.$queryRaw<MonthlyExpenseRow[]>`
      SELECT
        TO_CHAR(date, 'YYYY-MM') AS month_key,
        COALESCE(SUM(amount), 0) AS expense_amount,
        COUNT(*) AS expense_count
      FROM expenses
      WHERE date IS NOT NULL
      GROUP BY TO_CHAR(date, 'YYYY-MM')
      ORDER BY month_key ASC
    `,
    prisma.$queryRaw<PartnerPerformanceRow[]>`
      SELECT
        t.partner_id AS partner_id,
        COALESCE(p.name, MAX(t.partner_name)) AS partner_name,
        COALESCE(p.category, 'hospital') AS category,
        COALESCE(SUM(t.amount), 0) AS total_billed,
        COALESCE(SUM(t.saved), 0) AS total_saved,
        COUNT(t.id) AS transaction_count,
        COUNT(DISTINCT t.member_id) AS unique_patients
      FROM transactions t
      LEFT JOIN partners p ON t.partner_id = p.id
      GROUP BY t.partner_id, p.name, p.category
      ORDER BY total_saved DESC
    `,
    prisma.$queryRaw<PartnerHospitalBillRow[]>`
      SELECT
        partner_id,
        COALESCE(SUM(amount), 0) AS total_received
      FROM hospital_bills
      GROUP BY partner_id
    `,
    prisma.transaction.findMany({
      orderBy: [{ date: "desc" }, { createdAt: "desc" }],
      take: 100,
      select: {
        id: true,
        partnerId: true,
        memberId: true,
        memberName: true,
        amount: true,
        saved: true,
        date: true,
        createdAt: true,
        staffName: true,
        deskName: true,
      },
    }),
  ]);

  // 2. Parse subscription fees
  const premiumFeeSetting = pricingSettings.find((s) => s.key === "premium_fee");
  const foundingFeeSetting = pricingSettings.find((s) => s.key === "founding_fee");
  const premiumFee = premiumFeeSetting ? parseInt(premiumFeeSetting.value, 10) || 500 : 500;
  const foundingFee = foundingFeeSetting ? parseInt(foundingFeeSetting.value, 10) || 0 : 0;

  // 3. Extract summary stats
  const stats = summaryStatsRows[0] || ({} as Partial<SummaryStatsRow>);
  const totalMembers = Number(stats.total_members ?? 0);
  const activePremiumCount = Number(stats.active_premium_count ?? 0);
  const activeFoundingCount = Number(stats.active_founding_count ?? 0);
  const totalRenewedCount = Number(stats.total_renewed_count ?? 0);
  const pendingRenewalsCount = Number(stats.pending_renewals_count ?? 0);
  const expiredMembersCount = Number(stats.expired_members_count ?? 0);
  const totalTransactions = Number(stats.total_transactions ?? 0);
  const totalMedicalBilled = Number(stats.total_medical_billed ?? 0);
  const totalMemberSavings = Number(stats.total_member_savings ?? 0);
  const thisMonthTransactions = Number(stats.this_month_transactions ?? 0);
  const thisMonthMedicalBilled = Number(stats.this_month_medical_billed ?? 0);
  const thisMonthMemberSavings = Number(stats.this_month_member_savings ?? 0);

  // Hospital Bills revenue metrics
  const totalHospitalBillsRevenue = Number(stats.total_hospital_bills_amount ?? 0);
  const thisMonthHospitalBillsRevenue = Number(stats.this_month_hospital_bills_amount ?? 0);
  const totalHospitalBillsCount = Number(stats.total_hospital_bills_count ?? 0);

  // Premium active members subscription calculation:
  // Active paid members: 1 active member = 1 x premiumFee (৳500)
  const activePremiumRevenue = activePremiumCount * premiumFee;
  const totalSubscriptionRevenue =
    activePremiumRevenue + activeFoundingCount * foundingFee;

  // Operating Expenses metrics
  const totalExpenses = Number(stats.total_expenses_amount ?? 0);
  const thisMonthExpenses = Number(stats.this_month_expenses_amount ?? 0);
  const totalExpensesCount = Number(stats.total_expenses_count ?? 0);

  // Club Revenue & Net Profit Calculation:
  // Gross Revenue = Hospital Bills Received + Premium Paid Active Members Amount
  // Net Profit = Gross Revenue - Total Operating Expenses
  const totalGrossRevenue = totalHospitalBillsRevenue + totalSubscriptionRevenue;
  const totalNetIncome = totalGrossRevenue - totalExpenses;

  // 4. Construct monthly financial buckets
  const monthBuckets: Record<string, {
    year: number;
    month: number;
    totalIncome: number;
    expenses: number;
    hospitalBillsRevenue: number;
    subscriptionRevenue: number;
    medicalBilled: number;
    memberSavings: number;
    transactionCount: number;
    newMembersCount: number;
    renewalsCount: number;
  }> = {};

  const ensureBucket = (key: string, y: number, m: number) => {
    if (!monthBuckets[key]) {
      monthBuckets[key] = {
        year: y,
        month: m,
        totalIncome: 0,
        expenses: 0,
        hospitalBillsRevenue: 0,
        subscriptionRevenue: 0,
        medicalBilled: 0,
        memberSavings: 0,
        transactionCount: 0,
        newMembersCount: 0,
        renewalsCount: 0,
      };
    }
  };

  // Pre-seed past 6 months
  for (let i = 5; i >= 0; i--) {
    const d = new Date(currentYear, currentMonth - i, 1);
    const y = d.getFullYear();
    const m = d.getMonth();
    const key = `${y}-${String(m + 1).padStart(2, "0")}`;
    ensureBucket(key, y, m);
  }

  // Populate monthly members
  for (const row of monthlyMemberRows) {
    if (!row.month_key) continue;
    const [yStr, mStr] = row.month_key.split("-");
    ensureBucket(row.month_key, parseInt(yStr, 10), parseInt(mStr, 10) - 1);
    const premJoins = Number(row.premium_count ?? 0);
    const foundJoins = Number(row.founding_count ?? 0);
    const subRev = premJoins * premiumFee + foundJoins * foundingFee;
    monthBuckets[row.month_key].newMembersCount = Number(row.total_count ?? 0);
    monthBuckets[row.month_key].subscriptionRevenue += subRev;
    monthBuckets[row.month_key].totalIncome += subRev;
  }

  // Populate monthly renewals
  for (const row of monthlyRenewalRows) {
    if (!row.month_key) continue;
    const [yStr, mStr] = row.month_key.split("-");
    ensureBucket(row.month_key, parseInt(yStr, 10), parseInt(mStr, 10) - 1);
    const rCount = Number(row.renewal_count ?? 0);
    const rRev = rCount * premiumFee;
    monthBuckets[row.month_key].renewalsCount += rCount;
    monthBuckets[row.month_key].subscriptionRevenue += rRev;
    monthBuckets[row.month_key].totalIncome += rRev;
  }

  // Populate monthly hospital bills received
  for (const row of monthlyHospitalBillRows) {
    if (!row.month_key) continue;
    const [yStr, mStr] = row.month_key.split("-");
    ensureBucket(row.month_key, parseInt(yStr, 10), parseInt(mStr, 10) - 1);
    const bAmt = Number(row.bill_amount ?? 0);
    monthBuckets[row.month_key].hospitalBillsRevenue += bAmt;
    monthBuckets[row.month_key].totalIncome += bAmt;
  }

  // Populate monthly transaction savings & volume
  for (const row of monthlyTransactionRows) {
    if (!row.month_key) continue;
    const [yStr, mStr] = row.month_key.split("-");
    ensureBucket(row.month_key, parseInt(yStr, 10), parseInt(mStr, 10) - 1);
    monthBuckets[row.month_key].medicalBilled += Number(row.medical_billed ?? 0);
    monthBuckets[row.month_key].memberSavings += Number(row.member_savings ?? 0);
    monthBuckets[row.month_key].transactionCount += Number(row.transaction_count ?? 0);
  }

  // Populate monthly operating expenses
  for (const row of monthlyExpenseRows) {
    if (!row.month_key) continue;
    const [yStr, mStr] = row.month_key.split("-");
    ensureBucket(row.month_key, parseInt(yStr, 10), parseInt(mStr, 10) - 1);
    monthBuckets[row.month_key].expenses += Number(row.expense_amount ?? 0);
  }

  const currentMonthKey = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}`;
  const thisMonthSubscriptionRevenue =
    monthBuckets[currentMonthKey]?.subscriptionRevenue ?? (activePremiumCount * premiumFee);
  const thisMonthGrossRevenue = thisMonthHospitalBillsRevenue + thisMonthSubscriptionRevenue;
  const thisMonthNetIncome = thisMonthGrossRevenue - thisMonthExpenses;

  const sortedMonthKeys = Object.keys(monthBuckets).sort();
  const monthlyFinancials: MonthlyFinancialPoint[] = sortedMonthKeys.map((key) => {
    const b = monthBuckets[key];
    const grossRev = b.totalIncome;
    const netInc = grossRev - b.expenses;
    return {
      monthKey: key,
      monthLabelBn: `${BN_MONTHS[b.month]} ${b.year}`,
      monthLabelEn: `${EN_MONTHS[b.month]} ${b.year}`,
      year: b.year,
      month: b.month + 1,
      totalIncome: grossRev,
      expenses: b.expenses,
      netIncome: netInc,
      hospitalBillsRevenue: b.hospitalBillsRevenue,
      subscriptionRevenue: b.subscriptionRevenue,
      medicalBilled: b.medicalBilled,
      memberSavings: b.memberSavings,
      transactionCount: b.transactionCount,
      newMembersCount: b.newMembersCount,
      renewalsCount: b.renewalsCount,
    };
  });

  // 5. Format Top Partner Performance with hospital bills received map
  const partnerBillsMap = new Map<string, number>();
  for (const pb of partnerHospitalBillRows) {
    partnerBillsMap.set(pb.partner_id, Number(pb.total_received ?? 0));
  }

  const topPartners: TopPartnerPerformance[] = partnerPerformanceRows.map((p) => {
    const totalBilled = Number(p.total_billed ?? 0);
    const totalSaved = Number(p.total_saved ?? 0);
    const transactionCount = Number(p.transaction_count ?? 0);
    const uniquePatients = Number(p.unique_patients ?? 0);
    const averageSavingsRate = totalBilled > 0 ? Math.round((totalSaved / totalBilled) * 100) : 0;
    const hospitalBillsReceived = partnerBillsMap.get(p.partner_id) || 0;

    const lastTx = recentPartnerTransactions.find((tx) => tx.partnerId === p.partner_id) || null;
    let lastTransactionAt: string | null = null;
    let lastTransactionAddedBy: string | null = null;

    if (lastTx) {
      const resolvedDate = lastTx.date || (lastTx as { createdAt?: Date }).createdAt || new Date();
      lastTransactionAt = resolvedDate instanceof Date ? resolvedDate.toISOString() : new Date(resolvedDate).toISOString();
      lastTransactionAddedBy = resolveTransactionAddedBy(lastTx);
    }

    return {
      partnerId: p.partner_id,
      partnerName: p.partner_name,
      category: p.category || "hospital",
      totalBilled,
      totalSaved,
      hospitalBillsReceived,
      transactionCount,
      uniquePatients,
      averageSavingsRate,
      lastTransactionAt,
      lastTransactionAddedBy,
    };
  });

  // 6. Renewal Retention & Tier Calculations
  const eligibleForRenewal = totalRenewedCount + expiredMembersCount + pendingRenewalsCount;
  const renewalRetentionRate =
    eligibleForRenewal > 0
      ? Math.round((totalRenewedCount / eligibleForRenewal) * 100)
      : totalMembers > 0 ? 100 : 0;

  const renewalMetrics: RenewalRetentionMetrics = {
    totalEligible: eligibleForRenewal,
    renewedCount: totalRenewedCount,
    pendingCount: pendingRenewalsCount,
    expiredCount: expiredMembersCount,
    retentionRate: renewalRetentionRate,
  };

  const tierBreakdown: TierBreakdownMetrics = {
    foundingCount: activeFoundingCount,
    premiumCount: activePremiumCount,
    foundingRevenue: activeFoundingCount * foundingFee,
    premiumRevenue: activePremiumCount * premiumFee,
    foundingFee,
    premiumFee,
  };

  const averageSavingPerTransaction =
    totalTransactions > 0 ? Math.round(totalMemberSavings / totalTransactions) : 0;
  const averageBillPerTransaction =
    totalTransactions > 0 ? Math.round(totalMedicalBilled / totalTransactions) : 0;

  const kpis: RevenueKpis = {
    totalNetIncome,
    thisMonthNetIncome,
    totalGrossRevenue,
    thisMonthGrossRevenue,
    totalExpenses,
    thisMonthExpenses,
    totalExpensesCount,
    totalHospitalBillsRevenue,
    thisMonthHospitalBillsRevenue,
    totalHospitalBillsCount,
    totalSubscriptionRevenue,
    thisMonthSubscriptionRevenue,
    activePremiumRevenue,
    activePremiumCount,
    activeFoundingCount,
    totalMembersCount: totalMembers,
    totalMemberSavings,
    thisMonthMemberSavings,
    totalMedicalBilled,
    thisMonthMedicalBilled,
    totalTransactions,
    thisMonthTransactions,
    renewalRetentionRate,
    totalRenewedCount,
    pendingRenewalsCount,
    expiredMembersCount,
    averageSavingPerTransaction,
    averageBillPerTransaction,
  };

  return {
    kpis,
    monthlyFinancials,
    topPartners,
    renewalMetrics,
    tierBreakdown,
  };
};

export async function getAdminRevenueAnalyticsAction(): Promise<{
  success: boolean;
  data?: AdminRevenueAnalyticsData;
  error?: string;
}> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin" || !hasAdminPermission(session.adminRole || "super_admin", "view_analytics")) {
    return { success: false, error: "অননুমোদিত অ্যাক্সেস। অ্যানালিটিক্স ডেটা দেখার অনুমতি আপনার নেই।" };
  }

  try {
    const data = await withMemoryCache(
      "admin-revenue-analytics",
      fetchAdminRevenueAnalyticsInternal,
      { ttlMs: 60 * 1000, tags: ["admin-stats", "transactions", "hospital-bills"] }
    );
    return { success: true, data };
  } catch (error) {
    logger.error("Error in getAdminRevenueAnalyticsAction:", error);
    return { success: false, error: "আর্থিক অ্যানালিটিক্স ডেটা লোড করতে ব্যর্থ হয়েছে।" };
  }
}
