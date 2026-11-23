export interface RevenueKpis {
  // 1. Total Net Club Income (Hospital Bills Received + Active Paid Premium Member Subscriptions)
  totalNetIncome: number;
  thisMonthNetIncome: number;

  // 2. Hospital Bills Collection Breakdown
  totalHospitalBillsRevenue: number;
  thisMonthHospitalBillsRevenue: number;
  totalHospitalBillsCount: number;

  // 3. Member Subscriptions Breakdown
  totalSubscriptionRevenue: number;
  thisMonthSubscriptionRevenue: number;
  activePremiumRevenue: number;
  activePremiumCount: number;
  activeFoundingCount: number;
  totalMembersCount: number;

  // 4. Clinical Patient Benefits & Facility Turnover (External / Benefit metrics)
  totalMemberSavings: number;
  thisMonthMemberSavings: number;
  totalMedicalBilled: number;
  thisMonthMedicalBilled: number;
  totalTransactions: number;
  thisMonthTransactions: number;
  averageSavingPerTransaction: number;
  averageBillPerTransaction: number;

  // 5. Renewal Retention Pipeline
  renewalRetentionRate: number;
  totalRenewedCount: number;
  pendingRenewalsCount: number;
  expiredMembersCount: number;
}

export interface MonthlyFinancialPoint {
  monthKey: string; // "YYYY-MM"
  monthLabelBn: string;
  monthLabelEn: string;
  year: number;
  month: number;
  totalIncome: number;            // hospitalBillsRevenue + subscriptionRevenue
  hospitalBillsRevenue: number;   // from hospital_bills received
  subscriptionRevenue: number;    // from member subscriptions
  medicalBilled: number;          // total patient medical bills at hospitals
  memberSavings: number;          // patient discount savings
  transactionCount: number;
  newMembersCount: number;
  renewalsCount: number;
}

export interface TopPartnerPerformance {
  partnerId: string;
  partnerName: string;
  category: "hospital" | "diagnostic" | "pharmacy" | string;
  totalBilled: number;
  totalSaved: number;
  hospitalBillsReceived: number;
  transactionCount: number;
  uniquePatients: number;
  averageSavingsRate: number;
  lastTransactionAt?: string | null;
  lastTransactionAddedBy?: string | null;
}

export interface RenewalRetentionMetrics {
  totalEligible: number;
  renewedCount: number;
  pendingCount: number;
  expiredCount: number;
  retentionRate: number;
}

export interface TierBreakdownMetrics {
  foundingCount: number;
  premiumCount: number;
  foundingRevenue: number;
  premiumRevenue: number;
  foundingFee: number;
  premiumFee: number;
}

export interface AdminRevenueAnalyticsData {
  kpis: RevenueKpis;
  monthlyFinancials: MonthlyFinancialPoint[];
  topPartners: TopPartnerPerformance[];
  renewalMetrics: RenewalRetentionMetrics;
  tierBreakdown: TierBreakdownMetrics;
}
