"use server";

import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/session";
import { logger } from "@/lib/logger";
import { withMemoryCache } from "@/lib/memoryCache";
import { toBanglaNums } from "@/lib/utils";
import {
  MonthlyMemberGrowthItem,
  MemberGrowthSummary,
  MonthlyMemberGrowthData,
  MonthlyMemberGrowthResponse,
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

const BN_SHORT_MONTHS = [
  "জানু",
  "ফেব্রু",
  "মার্চ",
  "এপ্রি",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টে",
  "অক্টো",
  "নভে",
  "ডিসে",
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

interface MonthlyMemberQueryRow {
  month_key: string;
  total_count: bigint | number;
  premium_count: bigint | number;
  free_count: bigint | number;
}

const fetchMonthlyGrowthDataInternal = async (
  range: "6m" | "12m" | "all"
): Promise<MonthlyMemberGrowthData> => {
    const [rows, totalMembersRow] = await Promise.all([
      prisma.$queryRaw<MonthlyMemberQueryRow[]>`
        SELECT
          TO_CHAR((COALESCE(created_at, joined_date) AT TIME ZONE 'Asia/Dhaka'), 'YYYY-MM') AS month_key,
          COUNT(*) AS total_count,
          COUNT(*) FILTER (WHERE tier = 'premium') AS premium_count,
          COUNT(*) FILTER (WHERE tier != 'premium' OR tier IS NULL) AS free_count
        FROM members
        WHERE COALESCE(created_at, joined_date) IS NOT NULL
        GROUP BY TO_CHAR((COALESCE(created_at, joined_date) AT TIME ZONE 'Asia/Dhaka'), 'YYYY-MM')
        ORDER BY month_key ASC
      `,
      prisma.$queryRaw<Array<{ total: bigint | number }>>`
        SELECT COUNT(*) AS total FROM members
      `,
    ]);

    const totalAllTimeMembers = Number(totalMembersRow[0]?.total ?? 0);

    // Build lookup map from DB rows
    const dataMap = new Map<string, { total: number; premium: number; free: number }>();
    for (const r of rows) {
      if (!r.month_key) continue;
      dataMap.set(r.month_key, {
        total: Number(r.total_count ?? 0),
        premium: Number(r.premium_count ?? 0),
        free: Number(r.free_count ?? 0),
      });
    }

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth(); // 0-indexed

    // Determine how many months to look back
    let monthsToDisplay = 6;
    if (range === "12m") monthsToDisplay = 12;
    else if (range === "all") {
      // Find oldest month key from DB
      let oldestKey = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}`;
      if (rows.length > 0 && rows[0].month_key) {
        oldestKey = rows[0].month_key;
      }
      const [oldY, oldM] = oldestKey.split("-").map((v) => parseInt(v, 10));
      const diffMonths = (currentYear - oldY) * 12 + (currentMonth + 1 - oldM) + 1;
      monthsToDisplay = Math.min(Math.max(diffMonths, 6), 36); // At least 6, max 36
    }

    // Generate keys for (monthsToDisplay + 1) so that the first displayed month has previous month context
    const allKeys: Array<{ year: number; month: number; key: string }> = [];
    for (let i = monthsToDisplay; i >= 0; i--) {
      const d = new Date(currentYear, currentMonth - i, 1);
      const y = d.getFullYear();
      const m = d.getMonth();
      const key = `${y}-${String(m + 1).padStart(2, "0")}`;
      allKeys.push({ year: y, month: m, key });
    }

    // Calculate growth items
    const itemsWithContext: MonthlyMemberGrowthItem[] = [];
    let runningCumulative = 0;

    for (let i = 0; i < allKeys.length; i++) {
      const { year, month, key } = allKeys[i];
      const entry = dataMap.get(key) || { total: 0, premium: 0, free: 0 };
      const prevEntry = i > 0 ? (dataMap.get(allKeys[i - 1].key) || { total: 0 }) : { total: 0 };
      const previousMonthCount = prevEntry.total;

      const momChangeCount = entry.total - previousMonthCount;
      let momChangePercentage = 0;
      if (previousMonthCount === 0) {
        momChangePercentage = entry.total > 0 ? 100 : 0;
      } else {
        momChangePercentage = Math.round((momChangeCount / previousMonthCount) * 100);
      }

      runningCumulative += entry.total;

      itemsWithContext.push({
        monthKey: key,
        monthLabelBn: `${BN_MONTHS[month]} ${toBanglaNums(year)}`,
        monthLabelEn: `${EN_MONTHS[month]} ${year}`,
        shortMonthBn: BN_SHORT_MONTHS[month],
        year,
        month: month + 1,
        totalCount: entry.total,
        premiumCount: entry.premium,
        freeCount: entry.free,
        previousMonthCount,
        momChangeCount,
        momChangePercentage,
        cumulativeCount: runningCumulative,
      });
    }

    // Drop index 0 which was only used as context for the first displayed month
    const displayItems = itemsWithContext.slice(1);

    // Compute period summary
    const totalNewInPeriod = displayItems.reduce((acc, it) => acc + it.totalCount, 0);
    const averageMonthlyNew = displayItems.length > 0 ? Math.round(totalNewInPeriod / displayItems.length) : 0;

    const currentItem = displayItems[displayItems.length - 1];
    const previousItem = displayItems.length > 1 ? displayItems[displayItems.length - 2] : null;

    const currentMonthNew = currentItem ? currentItem.totalCount : 0;
    const previousMonthNew = previousItem ? previousItem.totalCount : (displayItems[0]?.previousMonthCount ?? 0);
    const momGrowthCount = currentMonthNew - previousMonthNew;

    let momGrowthPercentage = 0;
    if (previousMonthNew === 0) {
      momGrowthPercentage = currentMonthNew > 0 ? 100 : 0;
    } else {
      momGrowthPercentage = Math.round((momGrowthCount / previousMonthNew) * 100);
    }

    let peakMonth: MemberGrowthSummary["peakMonth"] = null;
    let lowestMonth: MemberGrowthSummary["lowestMonth"] = null;

    if (displayItems.length > 0) {
      let maxCount = -1;
      let minCount = Infinity;

      for (const item of displayItems) {
        if (item.totalCount >= maxCount) {
          maxCount = item.totalCount;
          peakMonth = {
            monthKey: item.monthKey,
            monthLabelBn: item.monthLabelBn,
            count: item.totalCount,
          };
        }
        if (item.totalCount <= minCount) {
          minCount = item.totalCount;
          lowestMonth = {
            monthKey: item.monthKey,
            monthLabelBn: item.monthLabelBn,
            count: item.totalCount,
          };
        }
      }
    }

    const summary: MemberGrowthSummary = {
      currentMonthNew,
      previousMonthNew,
      momGrowthPercentage,
      momGrowthCount,
      averageMonthlyNew,
      totalNewInPeriod,
      peakMonth,
      lowestMonth,
    };

    return {
      months: displayItems,
      summary,
      totalAllTimeMembers,
      activeRange: range,
    };
};

const getCachedMonthlyGrowthData = (range: "6m" | "12m" | "all") =>
  withMemoryCache(`admin-member-growth-${range}`, () => fetchMonthlyGrowthDataInternal(range), {
    ttlMs: 2 * 60 * 1000,
    tags: ["admin-stats"],
  });

export async function getMonthlyMemberGrowthAction(
  range: "6m" | "12m" | "all" = "6m"
): Promise<MonthlyMemberGrowthResponse> {
  const session = await getSessionUser();
  if (!session || session.role !== "admin") {
    return {
      success: false,
      error: "অননুমোদিত অ্যাক্সেস। শুধুমাত্র অ্যাডমিনরা এই তথ্য দেখতে পারবেন।",
    };
  }

  try {
    const data = await getCachedMonthlyGrowthData(range);
    return {
      success: true,
      data,
    };
  } catch (error) {
    logger.error("Error in getMonthlyMemberGrowthAction:", error);
    return {
      success: false,
      error: "মাসিক সদস্য প্রবৃদ্ধি ডেটা লোড করতে সমস্যা হয়েছে।",
    };
  }
}


