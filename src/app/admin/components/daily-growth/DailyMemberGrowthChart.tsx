"use client";

import { Crown, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toBanglaNums, formatNum } from "@/lib/utils";
import { DailyMemberGrowthItem } from "@/types/memberGrowth";

interface DailyMemberGrowthChartProps {
  days: DailyMemberGrowthItem[];
  peakDayKey?: string | null;
  filterMode?: "all" | "elapsed";
}

export function DailyMemberGrowthChart({
  days,
  peakDayKey,
  filterMode = "all",
}: DailyMemberGrowthChartProps) {
  const displayedDays =
    filterMode === "elapsed"
      ? days.filter((d) => !d.isFuture)
      : days;

  const maxDailyCount = Math.max(
    ...displayedDays.map((d) => d.totalCount),
    1
  );

  if (displayedDays.length === 0) {
    return (
      <div className="py-16 text-center text-xs text-muted-foreground">
        কোনো দৈনিক রেকর্ড পাওয়া যায়নি।
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Scrollable Container on small screens to ensure all days fit comfortably */}
      <div className="overflow-x-auto pb-2 scrollbar-thin">
        <div className="min-w-[700px] h-64 sm:h-72 w-full flex items-end justify-between gap-1 sm:gap-1.5 pt-10 pb-2 px-1 sm:px-2 border-b border-border/60">
          {displayedDays.map((day) => {
            const heightPercent =
              maxDailyCount > 0 && day.totalCount > 0
                ? Math.max((day.totalCount / maxDailyCount) * 100, 8)
                : 3;
            const isPeak =
              peakDayKey === day.dayKey && day.totalCount > 0;
            const premiumRatio =
              day.totalCount > 0
                ? (day.premiumCount / day.totalCount) * 100
                : 0;
            const freeRatio = 100 - premiumRatio;

            return (
              <div
                key={day.dayKey}
                className={`flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer select-none ${
                  day.isFuture ? "opacity-40" : ""
                }`}
              >
                {/* Floating Tooltip on Hover */}
                <div className="absolute -top-28 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[11px] py-2 px-3 rounded-xl shadow-xl pointer-events-none whitespace-nowrap z-30 border border-slate-700 space-y-1">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-700/60 pb-1">
                    <span className="font-bold">
                      {day.dateLabelBn} ({day.dayOfWeekBn})
                    </span>
                    {day.isToday && (
                      <span className="text-[9px] bg-emerald-500 text-white px-1.5 py-0.2 rounded font-semibold">
                        আজ
                      </span>
                    )}
                    {isPeak && (
                      <span className="text-[9px] text-amber-400 font-semibold flex items-center gap-0.5">
                        ★ পিক দিন
                      </span>
                    )}
                  </div>
                  <p className="text-emerald-400 font-mono font-bold">
                    নতুন যোগ: {toBanglaNums(day.totalCount)} জন
                  </p>
                  <div className="flex items-center gap-2 text-[10px] text-slate-300">
                    <span className="flex items-center gap-1">
                      <Crown className="h-2.5 w-2.5 text-indigo-400" />
                      প্রিমিয়াম: {toBanglaNums(day.premiumCount)}
                    </span>
                    <span>•</span>
                    <span className="text-emerald-300">
                      ফ্রি: {toBanglaNums(day.freeCount)}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 pt-0.5 border-t border-slate-700/40">
                    মাসের মোট এ পর্যন্ত: {toBanglaNums(day.cumulativeCount)} জন
                  </p>
                </div>

                {/* Day Count & Badges over the bar */}
                <div className="flex flex-col items-center gap-0.5 mb-1.5">
                  {day.isToday && (
                    <Badge className="bg-emerald-500 text-white text-[9px] px-1 py-0 h-4 font-semibold leading-none shadow-xs">
                      আজ
                    </Badge>
                  )}
                  {isPeak && !day.isToday && (
                    <span className="text-amber-500 text-[10px] leading-none font-bold">
                      ★
                    </span>
                  )}
                  <span
                    className={`text-[10px] sm:text-[11px] font-mono font-bold transition-colors ${
                      day.isToday
                        ? "text-emerald-600 dark:text-emerald-400 font-extrabold"
                        : day.totalCount > 0
                        ? "text-foreground group-hover:text-primary"
                        : "text-muted-foreground/60"
                    }`}
                  >
                    {day.totalCount > 0 ? toBanglaNums(day.totalCount) : "০"}
                  </span>
                </div>

                {/* The Bar Track */}
                <div
                  className={`w-full max-w-[28px] sm:max-w-[34px] rounded-t-xl overflow-hidden flex flex-col justify-end h-full transition-all ${
                    day.isToday
                      ? "ring-2 ring-emerald-500 ring-offset-1 bg-emerald-500/10 dark:bg-emerald-950/30"
                      : "bg-muted/40 dark:bg-slate-800/60"
                  } ${day.isFuture ? "border border-dashed border-border/70" : ""}`}
                >
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className={`w-full rounded-t-xl transition-all duration-300 ease-out group-hover:brightness-110 flex flex-col justify-end overflow-hidden ${
                      day.totalCount === 0 ? "bg-muted-foreground/20" : ""
                    }`}
                  >
                    {/* Premium portion on top */}
                    {day.premiumCount > 0 && (
                      <div
                        style={{ height: `${premiumRatio}%` }}
                        className="w-full bg-gradient-to-t from-indigo-600 to-purple-500 transition-all"
                      />
                    )}
                    {/* Free portion on bottom */}
                    {day.freeCount > 0 && (
                      <div
                        style={{
                          height: day.premiumCount > 0 ? `${freeRatio}%` : "100%",
                        }}
                        className={`w-full transition-all ${
                          day.isToday
                            ? "bg-gradient-to-t from-emerald-600 to-emerald-400"
                            : "bg-gradient-to-t from-emerald-600 to-teal-400"
                        }`}
                      />
                    )}
                  </div>
                </div>

                {/* Bottom Date and Weekday Label */}
                <div className="mt-2 text-center select-none">
                  <span
                    className={`text-[10px] sm:text-[11px] font-mono block ${
                      day.isToday
                        ? "font-extrabold text-emerald-600 dark:text-emerald-400"
                        : "text-foreground font-medium group-hover:text-primary transition-colors"
                    }`}
                  >
                    {toBanglaNums(day.dayNumber)}
                  </span>
                  <span className="text-[8px] sm:text-[9px] text-muted-foreground block truncate">
                    {day.dayOfWeekShortBn}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend & Summary Insights */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-muted-foreground">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>ফ্রি মেম্বার</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            <span>প্রিমিয়াম মেম্বার</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full ring-2 ring-emerald-500 bg-transparent" />
            <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
              আজকের দিন
            </span>
          </span>
        </div>

        {peakDayKey && (
          <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/20 text-xs">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>
              শীর্ষ দিন:{" "}
              {displayedDays.find((d) => d.dayKey === peakDayKey)?.dateLabelBn ||
                ""}{" "}
              ({formatNum(displayedDays.find((d) => d.dayKey === peakDayKey)?.totalCount ?? 0)} জন)
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
