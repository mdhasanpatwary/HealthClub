"use client";

import React from "react";
import Link from "next/link";
import { Stethoscope, MapPin, CalendarDays, Sparkles, LayoutGrid } from "lucide-react";
import { DEPARTMENTS } from "@/components/consultants/consultantData";
import { FENI_UPAZILAS } from "@/data/feniLocations";
import { toBanglaNums } from "@/lib/utils";
import { DoctorDayFilter, BD_WEEK_DAYS } from "@/lib/dateUtils";

interface UnifiedFilterTabsProps {
  activeFilterTab: "dept" | "upazila" | "day";
  setActiveFilterTab: (tab: "dept" | "upazila" | "day") => void;
  isDepartmentPage?: boolean;
  selectedDept: string;
  departmentCounts: Record<string, number>;
  selectedUpazila: string;
  onUpazilaChange: (upzId: string) => void;
  upazilaCounts: Record<string, number>;
  selectedDay?: DoctorDayFilter;
  onSelectDay?: (day: DoctorDayFilter) => void;
  dayCounts?: Record<string, number>;
  todayDayIndex?: number;
  isFridayPage?: boolean;
  onOpenDeptModal: () => void;
}

const PRIMARY_DEPT_IDS = [
  "all",
  "medicine",
  "gynecology",
  "pediatrics",
  "cardiology",
  "orthopedics",
  "diabetes",
];

export function UnifiedFilterTabs({
  activeFilterTab,
  setActiveFilterTab,
  isDepartmentPage = false,
  selectedDept,
  departmentCounts,
  selectedUpazila,
  onUpazilaChange,
  upazilaCounts,
  selectedDay,
  onSelectDay,
  dayCounts,
  todayDayIndex,
  isFridayPage = false,
  onOpenDeptModal,
}: UnifiedFilterTabsProps) {
  const nonFridayDays = BD_WEEK_DAYS.filter((d) => d.index !== 5);

  return (
    <div className="bg-card/90 border border-border/80 rounded-2xl sm:rounded-3xl p-2.5 sm:p-3.5 shadow-2xs space-y-2.5 sm:space-y-3">
      {/* Tab Switcher Headers */}
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2 border-b border-border/60 pb-2 sm:pb-2.5">
        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          {!isDepartmentPage && (
            <button
              type="button"
              onClick={() => setActiveFilterTab("dept")}
              aria-pressed={activeFilterTab === "dept"}
              className={`flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${activeFilterTab === "dept"
                ? "bg-primary text-white shadow-2xs"
                : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
                }`}
            >
              <Stethoscope className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>বিভাগ</span>
              {selectedDept !== "all" && (
                <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-400" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setActiveFilterTab("upazila")}
            aria-pressed={activeFilterTab === "upazila"}
            className={`flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${activeFilterTab === "upazila"
              ? "bg-primary text-white shadow-2xs"
              : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
              }`}
          >
            <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>উপজেলা<span className="hidden sm:inline"> / এলাকা</span></span>
            {selectedUpazila !== "all" && (
              <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-400" />
            )}
          </button>

          {selectedDay !== undefined && onSelectDay && dayCounts && (
            <button
              type="button"
              onClick={() => setActiveFilterTab("day")}
              aria-pressed={activeFilterTab === "day"}
              className={`flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${activeFilterTab === "day"
                ? "bg-primary text-white shadow-2xs"
                : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
                }`}
            >
              <CalendarDays className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>চেম্বার দিন</span>
              {selectedDay !== "all" && (
                <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-400" />
              )}
            </button>
          )}
        </div>

        {/* Contextual Action on Right */}
        {activeFilterTab === "dept" && !isDepartmentPage && (
          <button
            type="button"
            onClick={onOpenDeptModal}
            className="text-[11px] sm:text-xs font-bold text-primary hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0 ml-auto"
          >
            <LayoutGrid className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>সকল বিভাগ ({DEPARTMENTS.length - 1})</span>
          </button>
        )}
        {activeFilterTab === "upazila" && selectedUpazila !== "all" && (
          <button
            type="button"
            onClick={() => onUpazilaChange("all")}
            className="text-[11px] sm:text-xs text-primary hover:underline font-semibold cursor-pointer shrink-0 ml-auto"
          >
            সকল এলাকা
          </button>
        )}
        {activeFilterTab === "day" && selectedDay !== "all" && onSelectDay && (
          <button
            type="button"
            onClick={() => onSelectDay("all")}
            className="text-[11px] sm:text-xs text-primary hover:underline font-semibold cursor-pointer shrink-0 ml-auto"
          >
            সকল দিন
          </button>
        )}
      </div>

      {/* Tab 1: Departments */}
      {activeFilterTab === "dept" && !isDepartmentPage && (
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none sm:flex-wrap">
          {PRIMARY_DEPT_IDS.map((deptId) => {
            const dept = DEPARTMENTS.find((d) => d.id === deptId);
            if (!dept) return null;
            const isSelected = selectedDept === deptId;
            const count = departmentCounts[deptId] || 0;
            const href =
              deptId === "all" || deptId === "other"
                ? "/consultants"
                : `/consultants/department/${deptId}`;

            return (
              <Link
                key={deptId}
                href={href}
                prefetch={false}
                className={`flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${isSelected
                  ? "bg-secondary text-white shadow-xs ring-2 ring-secondary/20"
                  : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60"
                  }`}
              >
                <span>{dept.labelBn}</span>
                {count > 0 && (
                  <span
                    className={`text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.2 rounded-full font-bold ${isSelected
                      ? "bg-white/20 text-white"
                      : "bg-background text-muted-foreground"
                      }`}
                  >
                    {toBanglaNums(count)}
                  </span>
                )}
              </Link>
            );
          })}

          <button
            type="button"
            onClick={onOpenDeptModal}
            className="flex items-center gap-1 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20 border border-primary/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LayoutGrid className="h-3 w-3" />
            <span>আরও বিভাগ...</span>
          </button>
        </div>
      )}

      {/* Tab 2: Upazilas */}
      {activeFilterTab === "upazila" && (
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none sm:flex-wrap">
          {FENI_UPAZILAS.map((upz) => {
            const isSelected = selectedUpazila === upz.id;
            const count = upazilaCounts[upz.id] || 0;
            const href =
              upz.id === "all" ? "/consultants" : `/consultants/location/${upz.id}`;
            const pillClass = `flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${isSelected
              ? "bg-primary text-white shadow-xs ring-2 ring-primary/20"
              : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60"
              }`;

            if (isDepartmentPage) {
              return (
                <button
                  key={upz.id}
                  type="button"
                  onClick={() => onUpazilaChange(upz.id)}
                  className={pillClass}
                >
                  <MapPin className={`h-3 w-3 ${isSelected ? "text-white" : "text-primary"}`} />
                  <span>{upz.nameBn}</span>
                  {count > 0 && (
                    <span className={`text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.2 rounded-full font-bold ${isSelected ? "bg-white/30 text-white" : "bg-background text-muted-foreground"}`}>
                      {toBanglaNums(count)}
                    </span>
                  )}
                </button>
              );
            }

            return (
              <Link key={upz.id} href={href} prefetch={false} className={pillClass}>
                <MapPin className={`h-3 w-3 ${isSelected ? "text-white" : "text-primary"}`} />
                <span>{upz.nameBn}</span>
                {count > 0 && (
                  <span className={`text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.2 rounded-full font-bold ${isSelected ? "bg-white/30 text-white" : "bg-background text-muted-foreground"}`}>
                    {toBanglaNums(count)}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      )}

      {/* Tab 3: Chamber Days */}
      {activeFilterTab === "day" && selectedDay !== undefined && onSelectDay && dayCounts && (
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none sm:flex-wrap">
          {isFridayPage ? (
            <Link
              href="/consultants"
              prefetch={false}
              className={`flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60`}
            >
              <span>সকল দিন</span>
              {dayCounts["all"] > 0 && (
                <span className="text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.2 rounded-full font-bold bg-background text-muted-foreground">
                  {toBanglaNums(dayCounts["all"])}
                </span>
              )}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => onSelectDay("all")}
              aria-pressed={selectedDay === "all"}
              className={`flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${selectedDay === "all"
                ? "bg-secondary text-white shadow-xs ring-2 ring-secondary/20"
                : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60"
                }`}
            >
              <span>সকল দিন</span>
              {dayCounts["all"] > 0 && (
                <span
                  className={`text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.2 rounded-full font-bold ${selectedDay === "all" ? "bg-white/20 text-white" : "bg-background text-muted-foreground"
                    }`}
                >
                  {toBanglaNums(dayCounts["all"])}
                </span>
              )}
            </button>
          )}

          <Link
            href={isFridayPage || selectedDay === 5 ? "/consultants" : "/consultants/friday"}
            prefetch={false}
            title="ফেনীতে শুক্রবার চেম্বারে বসা চিকিৎসক ও ঢাকা-চট্টগ্রামের ভিজিটিং প্রফেসর তালিকা"
            className={`flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${selectedDay === 5
              ? "bg-primary text-white shadow-xs ring-2 ring-primary/20"
              : "bg-primary/10 hover:bg-primary/20 text-emerald-800 dark:text-emerald-300 border border-primary/30"
              }`}
          >
            <Sparkles className="h-3 w-3 shrink-0" />
            <span>শুক্রবার (ছুটির দিন / ভিজিটিং)</span>
            {dayCounts["5"] > 0 && (
              <span
                className={`text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.2 rounded-full font-bold ${selectedDay === 5 ? "bg-white/20 text-white" : "bg-background text-primary border border-primary/30"
                  }`}
              >
                {toBanglaNums(dayCounts["5"])}
              </span>
            )}
          </Link>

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
                className={`flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${isSelected
                  ? "bg-secondary text-white shadow-xs ring-2 ring-secondary/20"
                  : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60"
                  }`}
              >
                <span>{day.nameBn}</span>
                {isToday && (
                  <span className={`text-[9px] sm:text-[10px] px-1 py-0.1 rounded font-semibold ${isSelected ? "bg-white/25 text-white" : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                    }`}>
                    আজ
                  </span>
                )}
                {count > 0 && (
                  <span
                    className={`text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.2 rounded-full font-bold ${isSelected ? "bg-white/20 text-white" : "bg-background text-muted-foreground"
                      }`}
                  >
                    {toBanglaNums(count)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
