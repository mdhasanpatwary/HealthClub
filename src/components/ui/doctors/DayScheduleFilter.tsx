"use client";

import React from "react";
import { CalendarDays, Sparkles } from "lucide-react";
import { toBanglaNums } from "@/lib/utils";
import { DoctorDayFilter, BD_WEEK_DAYS } from "@/lib/dateUtils";

interface DayScheduleFilterProps {
  selectedDay: DoctorDayFilter;
  onSelectDay: (day: DoctorDayFilter) => void;
  dayCounts: Record<string, number>;
  todayDayIndex: number;
  todayNameBn: string;
}

export function DayScheduleFilter({
  selectedDay,
  onSelectDay,
  dayCounts,
  todayDayIndex,
  todayNameBn,
}: DayScheduleFilterProps) {
  // Days of week excluding Friday (index 5) because Friday has a dedicated primary highlight button
  const nonFridayDays = BD_WEEK_DAYS.filter((d) => d.index !== 5);

  return (
    <div
      role="region"
      aria-label="চেম্বার শিডিউল ও দিন অনুযায়ী ডাক্তার ফিল্টার"
      className="bg-card/70 border border-border/70 rounded-2xl p-3 sm:p-3.5 space-y-2.5"
    >
      {/* Header with Title and Reset */}
      <div className="flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <CalendarDays className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
            চেম্বার শিডিউল ও দিন অনুযায়ী ডাক্তার
          </span>
          <span className="hidden sm:inline-flex items-center text-[10px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
            আজ ও সাপ্তাহিক সময়সূচী
          </span>
        </div>

        {selectedDay !== "all" && (
          <button
            type="button"
            onClick={() => onSelectDay("all")}
            className="text-xs text-primary hover:underline font-semibold cursor-pointer"
          >
            সকল দিন দেখুন
          </button>
        )}
      </div>

      {/* Horizontally Scrollable Day Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 sm:pb-0 scrollbar-none sm:flex-wrap">
        {/* 1. All Days */}
        <button
          type="button"
          onClick={() => onSelectDay("all")}
          aria-pressed={selectedDay === "all"}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
            selectedDay === "all"
              ? "bg-secondary text-white shadow-xs ring-2 ring-secondary/20"
              : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60"
          }`}
        >
          <span>সকল দিন</span>
          {dayCounts["all"] > 0 && (
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                selectedDay === "all"
                  ? "bg-white/20 text-white"
                  : "bg-background text-muted-foreground"
              }`}
            >
              {toBanglaNums(dayCounts["all"])}
            </span>
          )}
        </button>

        {/* 2. Today's Available Doctors */}
        <button
          type="button"
          onClick={() => onSelectDay(selectedDay === "today" ? "all" : "today")}
          aria-pressed={selectedDay === "today"}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
            selectedDay === "today"
              ? "bg-emerald-600 text-white shadow-xs ring-2 ring-emerald-500/30"
              : "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30"
          }`}
        >
          {selectedDay === "today" ? (
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
            </span>
          ) : (
            <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
          )}
          <span>আজ ({todayNameBn}) চেম্বার খোলা</span>
          {dayCounts["today"] > 0 && (
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                selectedDay === "today"
                  ? "bg-white/20 text-white"
                  : "bg-background text-emerald-800 dark:text-emerald-300 border border-emerald-500/30"
              }`}
            >
              {toBanglaNums(dayCounts["today"])}
            </span>
          )}
        </button>

        {/* 3. Friday (High-Intent Visiting Specialists Day in Feni) */}
        <button
          type="button"
          onClick={() => onSelectDay(selectedDay === 5 ? "all" : 5)}
          aria-pressed={selectedDay === 5}
          title="ফেনীতে শুক্রবার চেম্বারে বসা চিকিৎসক ও ঢাকা-চট্টগ্রামের ভিজিটিং প্রফেসর তালিকা"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
            selectedDay === 5
              ? "bg-primary text-white shadow-xs ring-2 ring-primary/20"
              : "bg-primary/10 hover:bg-primary/20 text-emerald-800 dark:text-emerald-300 border border-primary/30"
          }`}
        >
          <Sparkles className="h-3 w-3 shrink-0" />
          <span>শুক্রবার (ছুটির দিন / ভিজিটিং)</span>
          {dayCounts["5"] > 0 && (
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                selectedDay === 5
                  ? "bg-white/20 text-white"
                  : "bg-background text-primary border border-primary/30"
              }`}
            >
              {toBanglaNums(dayCounts["5"])}
            </span>
          )}
        </button>

        {/* 4. Rest of Week: Saturday, Sunday, Monday, Tuesday, Wednesday, Thursday */}
        {nonFridayDays.map((day) => {
          const isSelected = selectedDay === day.index;
          const isToday = day.index === todayDayIndex;
          const count = dayCounts[String(day.index)] || 0;

          return (
            <button
              key={day.index}
              type="button"
              onClick={() => onSelectDay(isSelected ? "all" : (day.index as DoctorDayFilter))}
              aria-pressed={isSelected}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? "bg-secondary text-white shadow-xs ring-2 ring-secondary/20"
                  : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60"
              }`}
            >
              <span>{day.nameBn}</span>
              {isToday && (
                <span className={`text-[10px] px-1 py-0.1 rounded font-semibold ${
                  isSelected ? "bg-white/25 text-white" : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                }`}>
                  আজ
                </span>
              )}
              {count > 0 && (
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-background text-muted-foreground"
                  }`}
                >
                  {toBanglaNums(count)}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
