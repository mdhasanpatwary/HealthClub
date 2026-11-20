"use client";

import { Crown, Sparkles } from "lucide-react";
import { toBanglaNums, formatNum } from "@/lib/utils";
import { MonthlyMemberGrowthItem } from "@/types/memberGrowth";

interface MonthlyMemberGrowthChartProps {
  months: MonthlyMemberGrowthItem[];
  maxMonthlyCount: number;
  peakMonthKey?: string | null;
  peakMonthSummary?: {
    monthLabelBn: string;
    count: number;
  } | null;
}

export function MonthlyMemberGrowthChart({
  months,
  maxMonthlyCount,
  peakMonthKey,
  peakMonthSummary,
}: MonthlyMemberGrowthChartProps) {
  return (
    <div className="space-y-4">
      <div className="h-72 sm:h-80 w-full flex items-end justify-between gap-2 sm:gap-4 pt-24 pb-2 px-1 sm:px-3 border-b border-border/60">
        {months.map((point, index) => {
          const heightPercent =
            maxMonthlyCount > 0 ? Math.max((point.totalCount / maxMonthlyCount) * 100, 4) : 4;
          const isPeak =
            peakMonthKey && point.monthKey === peakMonthKey && point.totalCount > 0;
          const premiumRatio = point.totalCount > 0 ? (point.premiumCount / point.totalCount) * 100 : 0;
          const freeRatio = 100 - premiumRatio;

          return (
            <div
              key={point.monthKey}
              className="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer"
            >
              {/* Hover Tooltip */}
              <div
                className={`absolute -top-20 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[11px] py-2 px-3 rounded-xl shadow-xl pointer-events-none whitespace-nowrap z-20 border border-slate-700 space-y-0.5 ${
                  index === 0
                    ? "left-0"
                    : index === months.length - 1
                    ? "right-0"
                    : "left-1/2 -translate-x-1/2"
                }`}
              >
                <p className="font-bold flex items-center justify-between gap-3">
                  <span>{point.monthLabelBn}</span>
                  {isPeak && <span className="text-[10px] text-amber-400 font-normal">★ শীর্ষ মাস</span>}
                </p>
                <p className="text-emerald-400 font-mono font-bold">
                  মোট নতুন: {formatNum(point.totalCount)} জন
                </p>
                <div className="flex items-center gap-2 text-[10px] text-slate-300 pt-0.5">
                  <span className="flex items-center gap-1">
                    <Crown className="h-2.5 w-2.5 text-indigo-400" />
                    প্রিমিয়াম: {formatNum(point.premiumCount)}
                  </span>
                  <span>•</span>
                  <span className="text-emerald-300">
                    ফ্রি: {formatNum(point.freeCount)}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 pt-0.5 border-t border-slate-700/60">
                  {point.previousMonthCount > 0
                    ? `আগের মাসের চেয়ে ${point.momChangePercentage >= 0 ? "+" : ""}${formatNum(point.momChangePercentage)}% (${point.momChangeCount >= 0 ? "+" : ""}${formatNum(point.momChangeCount)} জন)`
                    : point.totalCount > 0
                    ? "প্রথম রেকর্ড মাস"
                    : "০ জন নতুন"}
                </p>
              </div>

              {/* Top Value Label & MoM Pill */}
              <div className="flex flex-col items-center gap-0.5 mb-2">
                {point.totalCount > 0 && point.previousMonthCount > 0 && (
                  <span
                    className={`text-[9px] font-mono px-1 py-0 rounded font-semibold hidden md:inline ${
                      point.momChangePercentage > 0
                        ? "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10"
                        : point.momChangePercentage < 0
                        ? "text-rose-600 dark:text-rose-400 bg-rose-500/10"
                        : "text-slate-500 bg-slate-500/10"
                    }`}
                  >
                    {point.momChangePercentage > 0 ? "+" : ""}
                    {toBanglaNums(point.momChangePercentage)}%
                  </span>
                )}
                <span className="text-[11px] sm:text-xs font-mono font-bold text-foreground group-hover:text-primary transition-colors">
                  {formatNum(point.totalCount)}
                </span>
              </div>

              {/* Segmented Bar (Free + Premium) */}
              <div className="w-full max-w-[48px] bg-muted/50 dark:bg-slate-800/80 rounded-t-2xl overflow-hidden flex flex-col justify-end h-full">
                <div
                  style={{ height: `${heightPercent}%` }}
                  className="w-full rounded-t-2xl transition-all duration-500 ease-out group-hover:brightness-110 flex flex-col justify-end overflow-hidden"
                >
                  {/* Premium portion on top */}
                  {point.premiumCount > 0 && (
                    <div
                      style={{ height: `${premiumRatio}%` }}
                      className="w-full bg-gradient-to-t from-indigo-600 to-purple-500 transition-all"
                      title={`প্রিমিয়াম: ${point.premiumCount}`}
                    />
                  )}
                  {/* Free portion on bottom */}
                  <div
                    style={{ height: point.premiumCount > 0 ? `${freeRatio}%` : "100%" }}
                    className="w-full bg-gradient-to-t from-emerald-600 to-teal-400 transition-all"
                    title={`ফ্রি: ${point.freeCount}`}
                  />
                </div>
              </div>

              {/* Month Label */}
              <div className="mt-2 text-center truncate max-w-full">
                <span className="text-[10px] sm:text-xs text-muted-foreground font-medium group-hover:text-foreground transition-colors block truncate">
                  {point.shortMonthBn}
                </span>
                {isPeak && (
                  <span className="text-[9px] font-bold text-amber-500 block">
                    ★
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart Legend & Insights */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-muted-foreground">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>ফ্রি মেম্বার</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            <span>প্রিমিয়াম মেম্বার</span>
          </span>
        </div>

        {peakMonthSummary && peakMonthSummary.count > 0 && (
          <div className="flex items-center gap-1.5 text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-xl border border-amber-500/20 text-xs">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>
              শীর্ষ মাস: {peakMonthSummary.monthLabelBn} ({toBanglaNums(peakMonthSummary.count)} জন)
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
