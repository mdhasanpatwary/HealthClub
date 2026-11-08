export interface MonthlyMemberGrowthItem {
  monthKey: string; // "YYYY-MM"
  monthLabelBn: string; // "মার্চ ২০২৬"
  monthLabelEn: string; // "March 2026"
  shortMonthBn: string; // "মার্চ"
  year: number;
  month: number; // 1-12
  totalCount: number;
  premiumCount: number;
  freeCount: number;
  previousMonthCount: number;
  momChangeCount: number; // totalCount - previousMonthCount
  momChangePercentage: number; // ((totalCount - previousMonthCount) / previousMonthCount) * 100
  cumulativeCount: number;
}

export interface MemberGrowthSummary {
  currentMonthNew: number;
  previousMonthNew: number;
  momGrowthPercentage: number;
  momGrowthCount: number;
  averageMonthlyNew: number;
  totalNewInPeriod: number;
  peakMonth: {
    monthKey: string;
    monthLabelBn: string;
    count: number;
  } | null;
  lowestMonth: {
    monthKey: string;
    monthLabelBn: string;
    count: number;
  } | null;
}

export interface MonthlyMemberGrowthData {
  months: MonthlyMemberGrowthItem[];
  summary: MemberGrowthSummary;
  totalAllTimeMembers: number;
  activeRange: "6m" | "12m" | "all";
}

export interface MonthlyMemberGrowthResponse {
  success: boolean;
  data?: MonthlyMemberGrowthData;
  error?: string;
}

