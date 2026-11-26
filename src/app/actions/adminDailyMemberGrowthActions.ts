"use server";

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { withMemoryCache } from "@/lib/memoryCache";
import { toBanglaNums } from "@/lib/utils";
import {
  DailyMemberGrowthItem,
  DailyMemberGrowthSummary,
  DailyMemberGrowthData,
  DailyMemberGrowthResponse,
  AvailableMonthOption,
} from "@/types/memberGrowth";

const BN_MONTHS = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
];

const EN_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const BN_WEEKDAYS = [
  "রবিবার",
  "সোমবার",
  "মঙ্গলবার",
  "বুধবার",
  "বৃহস্পতিবার",
  "শুক্রবার",
  "শনিবার",
];

const BN_SHORT_WEEKDAYS = [
  "রবি",
  "সোম",
  "মঙ্গল",
  "বুধ",
  "বৃহঃ",
  "শুক্র",
  "শনি",
];

const EN_WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

interface DailyMemberQueryRow {
  day_key: string;
  total_count: bigint | number;
  premium_count: bigint | number;
  free_count: bigint | number;
}

const fetchDailyGrowthDataInternal = async (
  monthKey: string
): Promise<DailyMemberGrowthData> => {
  const [rows, availableMonthsRows] = await Promise.all([
    prisma.$queryRaw<DailyMemberQueryRow[]>`
      SELECT
        TO_CHAR((COALESCE(created_at, joined_date) AT TIME ZONE 'Asia/Dhaka'), 'YYYY-MM-DD') AS day_key,
        COUNT(*) AS total_count,
        COUNT(*) FILTER (WHERE tier = 'premium') AS premium_count,
        COUNT(*) FILTER (WHERE tier != 'premium' OR tier IS NULL) AS free_count
      FROM members
      WHERE COALESCE(created_at, joined_date) IS NOT NULL
        AND TO_CHAR((COALESCE(created_at, joined_date) AT TIME ZONE 'Asia/Dhaka'), 'YYYY-MM') = ${monthKey}
      GROUP BY TO_CHAR((COALESCE(created_at, joined_date) AT TIME ZONE 'Asia/Dhaka'), 'YYYY-MM-DD')
      ORDER BY day_key ASC
    `,
    prisma.$queryRaw<Array<{ month_key: string }>>`
      SELECT DISTINCT
        TO_CHAR((COALESCE(created_at, joined_date) AT TIME ZONE 'Asia/Dhaka'), 'YYYY-MM') AS month_key
      FROM members
      WHERE COALESCE(created_at, joined_date) IS NOT NULL
      ORDER BY month_key DESC
      LIMIT 12
    `,
  ]);

  const dataMap = new Map<string, { total: number; premium: number; free: number }>();
  for (const r of rows) {
    if (!r.day_key) continue;
    dataMap.set(r.day_key, {
      total: Number(r.total_count ?? 0),
      premium: Number(r.premium_count ?? 0),
      free: Number(r.free_count ?? 0),
    });
  }

  const [targetYear, targetMonth] = monthKey.split("-").map((v) => parseInt(v, 10));
  const monthIndex = targetMonth - 1; // 0-indexed
  const daysInMonth = new Date(targetYear, targetMonth, 0).getDate();

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;
  const currentDay = now.getDate();
  const isCurrentMonth = targetYear === currentYear && targetMonth === currentMonth;
  const elapsedDays = isCurrentMonth ? Math.min(currentDay, daysInMonth) : daysInMonth;

  const days: DailyMemberGrowthItem[] = [];
  let runningCumulative = 0;
  let totalMonthNew = 0;
  let totalPremium = 0;
  let totalFree = 0;
  let activeDaysCount = 0;
  let todayCount = 0;
  let peakCount = 0;
  let peakDay: DailyMemberGrowthSummary["peakDay"] = null;

  for (let d = 1; d <= daysInMonth; d++) {
    const dayKey = `${targetYear}-${String(targetMonth).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const entry = dataMap.get(dayKey) || { total: 0, premium: 0, free: 0 };
    const dayDate = new Date(targetYear, monthIndex, d);
    const dayOfWeekIdx = dayDate.getDay();
    const isToday = isCurrentMonth && d === currentDay;
    const isFuture = isCurrentMonth && d > currentDay;

    runningCumulative += entry.total;
    totalMonthNew += entry.total;
    totalPremium += entry.premium;
    totalFree += entry.free;

    if (entry.total > 0) {
      activeDaysCount++;
    }

    if (isToday) {
      todayCount = entry.total;
    }

    if (entry.total > peakCount) {
      peakCount = entry.total;
      peakDay = {
        dayKey,
        dayNumber: d,
        dateLabelBn: `${toBanglaNums(d)} ${BN_MONTHS[monthIndex]}`,
        count: entry.total,
      };
    }

    days.push({
      dayKey,
      dayNumber: d,
      dateLabelBn: `${toBanglaNums(d)} ${BN_MONTHS[monthIndex]}`,
      dateLabelEn: `${d} ${EN_MONTHS[monthIndex]}`,
      dayOfWeekBn: BN_WEEKDAYS[dayOfWeekIdx],
      dayOfWeekShortBn: BN_SHORT_WEEKDAYS[dayOfWeekIdx],
      dayOfWeekEn: EN_WEEKDAYS[dayOfWeekIdx],
      totalCount: entry.total,
      premiumCount: entry.premium,
      freeCount: entry.free,
      cumulativeCount: runningCumulative,
      isToday,
      isFuture,
    });
  }

  const runningMonthKey = `${currentYear}-${String(currentMonth).padStart(2, "0")}`;
  const distinctKeys = new Set<string>();
  distinctKeys.add(runningMonthKey);
  distinctKeys.add(monthKey);
  for (const r of availableMonthsRows) {
    if (r.month_key) distinctKeys.add(r.month_key);
  }

  const availableMonths: AvailableMonthOption[] = Array.from(distinctKeys)
    .sort((a, b) => b.localeCompare(a))
    .map((k) => {
      const [y, m] = k.split("-").map((v) => parseInt(v, 10));
      const mIdx = m - 1;
      return {
        monthKey: k,
        labelBn: `${BN_MONTHS[mIdx]} ${toBanglaNums(y)}`,
        labelEn: `${EN_MONTHS[mIdx]} ${y}`,
        isCurrentMonth: k === runningMonthKey,
      };
    });

  const dailyAverage =
    elapsedDays > 0 ? Number((totalMonthNew / elapsedDays).toFixed(1)) : 0;

  const summary: DailyMemberGrowthSummary = {
    monthKey,
    monthLabelBn: `${BN_MONTHS[monthIndex]} ${toBanglaNums(targetYear)}`,
    monthLabelEn: `${EN_MONTHS[monthIndex]} ${targetYear}`,
    daysInMonth,
    elapsedDays,
    totalMonthNew,
    todayCount,
    premiumCount: totalPremium,
    freeCount: totalFree,
    dailyAverage,
    activeDaysCount,
    peakDay,
  };

  return {
    days,
    summary,
    availableMonths,
    selectedMonthKey: monthKey,
    isCurrentMonth,
  };
};

const getCachedDailyGrowthData = (monthKey: string) =>
  withMemoryCache(`admin-member-growth-daily-${monthKey}`, () => fetchDailyGrowthDataInternal(monthKey), {
    ttlMs: 60 * 1000,
    tags: ["admin-stats"],
  });

export async function getDailyMemberGrowthAction(
  monthKey?: string
): Promise<DailyMemberGrowthResponse> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return {
      success: false,
      error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র অ্যাডমিনরা এই তথ্য দেখতে পারবেন।",
    };
  }

  try {
    let resolvedMonthKey = monthKey;
    if (!resolvedMonthKey || !/^\d{4}-\d{2}$/.test(resolvedMonthKey)) {
      const now = new Date();
      resolvedMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    }

    const data = await getCachedDailyGrowthData(resolvedMonthKey);
    return {
      success: true,
      data,
    };
  } catch (error) {
    logger.error("Error in getDailyMemberGrowthAction:", error);
    return {
      success: false,
      error: "দৈনিক সদস্য বৃদ্ধি ডেটা লোড করতে সমস্যা হয়েছে।",
    };
  }
}
