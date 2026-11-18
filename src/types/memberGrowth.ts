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

export interface DailyMemberGrowthItem {
  dayKey: string; // "YYYY-MM-DD"
  dayNumber: number; // 1 to 31
  dateLabelBn: string; // "১৮ নভেম্বর"
  dateLabelEn: string; // "18 November"
  dayOfWeekBn: string; // "বুধবার"
  dayOfWeekShortBn: string; // "বুধ"
  dayOfWeekEn: string; // "Wednesday"
  totalCount: number;
  premiumCount: number;
  freeCount: number;
  cumulativeCount: number;
  isToday: boolean;
  isFuture: boolean;
}

export interface DailyMemberGrowthSummary {
  monthKey: string; // "YYYY-MM"
  monthLabelBn: string; // "নভেম্বর ২০২৬"
  monthLabelEn: string; // "November 2026"
  daysInMonth: number; // 30
  elapsedDays: number; // 18
  totalMonthNew: number;
  todayCount: number;
  premiumCount: number;
  freeCount: number;
  dailyAverage: number; // members per day for elapsed days
  activeDaysCount: number;
  peakDay: {
    dayKey: string;
    dayNumber: number;
    dateLabelBn: string;
    count: number;
  } | null;
}

export interface AvailableMonthOption {
  monthKey: string;
  labelBn: string;
  labelEn: string;
  isCurrentMonth: boolean;
}

export interface DailyMemberGrowthData {
  days: DailyMemberGrowthItem[];
  summary: DailyMemberGrowthSummary;
  availableMonths: AvailableMonthOption[];
  selectedMonthKey: string;
  isCurrentMonth: boolean;
}

export interface DailyMemberGrowthResponse {
  success: boolean;
  data?: DailyMemberGrowthData;
  error?: string;
}


