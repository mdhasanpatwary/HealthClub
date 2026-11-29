export interface RevenueKpis {
  // 1. Total Net Club Income (Gross Revenue - Operating Expenses)
  totalNetIncome: number;
  thisMonthNetIncome: number;

  // 2. Gross Club Revenue (Hospital Bills Received + Active Paid Premium Member Subscriptions)
  totalGrossRevenue: number;
  thisMonthGrossRevenue: number;

  // 3. Operating Expenses Breakdown
  totalExpenses: number;
  thisMonthExpenses: number;
  totalExpensesCount: number;

  // 4. Hospital Bills Collection Breakdown
  totalHospitalBillsRevenue: number;
  thisMonthHospitalBillsRevenue: number;
  totalHospitalBillsCount: number;

  // 5. Member Subscriptions Breakdown
  totalSubscriptionRevenue: number;
  thisMonthSubscriptionRevenue: number;
  activePremiumRevenue: number;
  activePremiumCount: number;
  activeFoundingCount: number;
  totalMembersCount: number;

  // 6. Clinical Patient Benefits & Facility Turnover (External / Benefit metrics)
  totalMemberSavings: number;
  thisMonthMemberSavings: number;
  totalMedicalBilled: number;
  thisMonthMedicalBilled: number;
  totalTransactions: number;
  thisMonthTransactions: number;
  averageSavingPerTransaction: number;
  averageBillPerTransaction: number;

  // 7. Renewal Retention Pipeline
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
  totalIncome: number;            // gross revenue (hospitalBillsRevenue + subscriptionRevenue)
  expenses: number;               // total operating expenses for this month
  netIncome: number;              // totalIncome - expenses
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
