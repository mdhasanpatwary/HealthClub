"use client";

import { Calendar, Sparkles, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toBanglaNums } from "@/lib/utils";
import { DailyMemberGrowthItem } from "@/types/memberGrowth";

interface DailyMemberGrowthTableProps {
  days: DailyMemberGrowthItem[];
  peakDayKey?: string | null;
  filterMode?: "all" | "elapsed";
}

export function DailyMemberGrowthTable({
  days,
  peakDayKey,
  filterMode = "all",
}: DailyMemberGrowthTableProps) {
  const displayedDays =
    filterMode === "elapsed"
      ? days.filter((d) => !d.isFuture)
      : days;

  if (displayedDays.length === 0) {
    return (
      <div className="py-12 text-center text-xs text-muted-foreground">
        কোনো দৈনিক তথ্য পাওয়া যায়নি।
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-border/70">
      <table className="w-full text-xs text-left">
        <thead className="bg-muted/50 text-muted-foreground font-semibold border-b border-border/60">
          <tr>
            <th className="py-3 px-4">তারিখ ও বার</th>
            <th className="py-3 px-4 text-center">নতুন সদস্য</th>
            <th className="py-3 px-4 text-center">ফ্রি মেম্বার</th>
            <th className="py-3 px-4 text-center">প্রিমিয়াম</th>
            <th className="py-3 px-4 text-right">মাসের ক্রমপুঞ্জিত</th>
            <th className="py-3 px-4 text-center">অবস্থা</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/40">
          {displayedDays.map((row) => {
            const isPeak = peakDayKey === row.dayKey && row.totalCount > 0;

            return (
              <tr
                key={row.dayKey}
                className={`transition-colors ${
                  row.isToday
                    ? "bg-emerald-500/10 dark:bg-emerald-950/20 font-medium hover:bg-emerald-500/15"
                    : isPeak
                    ? "bg-amber-500/5 dark:bg-amber-950/15 hover:bg-amber-500/10"
                    : row.isFuture
                    ? "opacity-50 hover:bg-muted/20"
                    : "hover:bg-muted/30"
                }`}
              >
                {/* Date & Weekday */}
                <td className="py-3 px-4 font-semibold text-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar
                      className={`h-3.5 w-3.5 ${
                        row.isToday
                          ? "text-emerald-500"
                          : isPeak
                          ? "text-amber-500"
                          : "text-muted-foreground"
                      }`}
                    />
                    <span>{row.dateLabelBn}</span>
                    <span className="text-muted-foreground text-[11px] font-normal">
                      ({row.dayOfWeekBn})
                    </span>
                  </div>
                </td>

                {/* Total Count */}
                <td className="py-3 px-4 text-center font-bold font-mono">
                  <span
                    className={`inline-flex items-center gap-1 ${
                      row.isToday
                        ? "text-emerald-700 dark:text-emerald-300 font-extrabold"
                        : row.totalCount > 0
                        ? "text-foreground"
                        : "text-muted-foreground/60"
                    }`}
                  >
                    {toBanglaNums(row.totalCount)} জন
                  </span>
                </td>

                {/* Free Count */}
                <td className="py-3 px-4 text-center font-mono text-emerald-600 dark:text-emerald-400">
                  {toBanglaNums(row.freeCount)}
                </td>

                {/* Premium Count */}
                <td className="py-3 px-4 text-center font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                  {toBanglaNums(row.premiumCount)}
                </td>

                {/* Cumulative Count */}
                <td className="py-3 px-4 text-right font-mono text-foreground font-semibold">
                  {toBanglaNums(row.cumulativeCount)} জন
                </td>

                {/* Status Badges */}
                <td className="py-3 px-4 text-center">
                  {row.isToday ? (
                    <Badge className="bg-emerald-500 text-white text-[10px] px-2 py-0.5 gap-1 font-semibold shadow-xs">
                      <UserCheck className="h-3 w-3" />
                      আজ
                    </Badge>
                  ) : isPeak ? (
                    <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30 text-[10px] px-2 py-0.5 gap-1 font-semibold">
                      <Sparkles className="h-3 w-3" />
                      শীর্ষ রেকর্ড
                    </Badge>
                  ) : row.isFuture ? (
                    <span className="text-[10px] text-muted-foreground">আসন্ন</span>
                  ) : row.totalCount > 0 ? (
                    <Badge variant="outline" className="text-[10px] px-1.5 py-0 text-muted-foreground">
                      যোগ হয়েছে
                    </Badge>
                  ) : (
                    <span className="text-[10px] text-muted-foreground/60">—</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
