"use client";

import { useState } from "react";
import { Crown, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toBanglaNums } from "@/lib/utils";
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
  const [hoveredDay, setHoveredDay] = useState<DailyMemberGrowthItem | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
      {/* 1. Live Active Day Summary Banner (Uncropped & accessible on all devices) */}
      <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-muted/40 border border-border/60 transition-all text-xs min-h-[46px]">
        {hoveredDay ? (
          <div className="flex flex-wrap items-center justify-between w-full gap-2 animate-in fade-in duration-150">
            <div className="flex items-center gap-2">
              <span className="font-bold text-foreground font-heading">
                {hoveredDay.dateLabelBn} ({hoveredDay.dayOfWeekBn})
              </span>
              {hoveredDay.isToday && (
                <Badge className="bg-emerald-500 text-white text-[10px] px-1.5 py-0 font-semibold shadow-xs">
                  আজ
                </Badge>
              )}
              {peakDayKey === hoveredDay.dayKey && hoveredDay.totalCount > 0 && (
                <Badge
                  variant="outline"
                  className="text-amber-500 border-amber-500/30 text-[10px] font-semibold bg-amber-500/10"
                >
                  ★ পিক দিন
                </Badge>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                নতুন যোগ: {toBanglaNums(hoveredDay.totalCount)} জন
              </span>
              <span className="text-muted-foreground hidden sm:inline">•</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                প্রিমিয়াম: {toBanglaNums(hoveredDay.premiumCount)}
              </span>
              <span className="text-muted-foreground hidden sm:inline">•</span>
              <span className="text-emerald-600 dark:text-emerald-300 font-medium">
                ফ্রি: {toBanglaNums(hoveredDay.freeCount)}
              </span>
              <span className="text-muted-foreground hidden sm:inline">•</span>
              <span className="text-muted-foreground">
                মাসের মোট এ পর্যন্ত: {toBanglaNums(hoveredDay.cumulativeCount)} জন
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between w-full text-muted-foreground text-[11px]">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              যেকোনো বারের ওপর মাউস রাখুন বা ট্যাপ করে বিস্তারিত দেখুন
            </span>
            {peakDayKey && (
              <span className="hidden sm:inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                <Sparkles className="h-3 w-3 text-amber-500" />
                শীর্ষ দিন:{" "}
                {displayedDays.find((d) => d.dayKey === peakDayKey)?.dateLabelBn}{" "}
                ({toBanglaNums(displayedDays.find((d) => d.dayKey === peakDayKey)?.totalCount ?? 0)} জন)
              </span>
            )}
          </div>
        )}
      </div>

      {/* 2. Scrollable Chart Container with safe vertical headroom (pt-28) */}
      <div className="overflow-x-auto pb-2 scrollbar-thin">
        <div
          className="min-w-[720px] h-72 sm:h-80 w-full flex items-end justify-between gap-1 sm:gap-1.5 pt-28 pb-2 px-2 sm:px-3 border-b border-border/60 relative"
          onMouseLeave={() => {
            setHoveredDay(null);
            setHoveredIndex(null);
          }}
        >
          {/* Smart Floating Tooltip: Positioned inside the safe headroom at top-2 */}
          {hoveredDay && hoveredIndex !== null && (
            <div
              style={{
                left: `${((hoveredIndex + 0.5) / displayedDays.length) * 100}%`,
              }}
              className={`absolute top-2 transition-all duration-150 ease-out bg-slate-900 text-white text-[11px] py-2 px-3 rounded-xl shadow-2xl pointer-events-none whitespace-nowrap z-30 border border-slate-700 space-y-1 ${
                hoveredIndex < 4
                  ? "translate-x-0"
                  : hoveredIndex > displayedDays.length - 5
                  ? "-translate-x-full"
                  : "-translate-x-1/2"
              }`}
            >
              <div className="flex items-center justify-between gap-3 border-b border-slate-700/60 pb-1">
                <span className="font-bold text-white">
                  {hoveredDay.dateLabelBn} ({hoveredDay.dayOfWeekBn})
                </span>
                <div className="flex items-center gap-1">
                  {hoveredDay.isToday && (
                    <span className="text-[9px] bg-emerald-500 text-white px-1.5 py-0.2 rounded font-semibold">
                      আজ
                    </span>
                  )}
                  {peakDayKey === hoveredDay.dayKey && hoveredDay.totalCount > 0 && (
                    <span className="text-[9px] text-amber-400 font-semibold flex items-center gap-0.5">
                      ★ পিক দিন
                    </span>
                  )}
                </div>
              </div>
              <p className="text-emerald-400 font-mono font-bold">
                নতুন যোগ: {toBanglaNums(hoveredDay.totalCount)} জন
              </p>
              <div className="flex items-center gap-2 text-[10px] text-slate-300">
                <span className="flex items-center gap-1">
                  <Crown className="h-2.5 w-2.5 text-indigo-400" />
                  প্রিমিয়াম: {toBanglaNums(hoveredDay.premiumCount)}
                </span>
                <span>•</span>
                <span className="text-emerald-300">
                  ফ্রি: {toBanglaNums(hoveredDay.freeCount)}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 pt-0.5 border-t border-slate-700/40">
                মাসের মোট এ পর্যন্ত: {toBanglaNums(hoveredDay.cumulativeCount)} জন
              </p>
              {/* Caret arrow */}
              <div
                className={`absolute -bottom-1.5 w-3 h-3 bg-slate-900 border-r border-b border-slate-700 rotate-45 ${
                  hoveredIndex < 4
                    ? "left-4"
                    : hoveredIndex > displayedDays.length - 5
                    ? "right-4"
                    : "left-1/2 -translate-x-1/2"
                }`}
              />
            </div>
          )}

          {displayedDays.map((day, index) => {
            const heightPercent =
              maxDailyCount > 0 && day.totalCount > 0
                ? Math.max((day.totalCount / maxDailyCount) * 100, 8)
                : 3;
            const isPeak =
              peakDayKey === day.dayKey && day.totalCount > 0;
            const isHovered = hoveredIndex === index;
            const premiumRatio =
              day.totalCount > 0
                ? (day.premiumCount / day.totalCount) * 100
                : 0;
            const freeRatio = 100 - premiumRatio;

            return (
              <div
                key={day.dayKey}
                onMouseEnter={() => {
                  setHoveredDay(day);
                  setHoveredIndex(index);
                }}
                onClick={() => {
                  setHoveredDay(day);
                  setHoveredIndex(index);
                }}
                className={`flex-1 flex flex-col items-center h-full justify-end group cursor-pointer select-none transition-all ${
                  day.isFuture ? "opacity-40" : ""
                } ${isHovered ? "scale-[1.02]" : ""}`}
              >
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
                      : isHovered
                      ? "ring-2 ring-primary/80 bg-primary/10"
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

      {/* 3. Legend & Summary Insights */}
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
              ({toBanglaNums(displayedDays.find((d) => d.dayKey === peakDayKey)?.totalCount ?? 0)} জন)
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
