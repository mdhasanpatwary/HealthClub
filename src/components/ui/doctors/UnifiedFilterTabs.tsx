"use client";

import { useState } from "react";
import { Stethoscope, MapPin, CalendarDays, Sparkles, LayoutGrid } from "lucide-react";
import { DEPARTMENTS } from "@/components/consultants/consultantData";
import { FENI_UPAZILAS } from "@/data/feniLocations";
import { DoctorDayFilter, BD_WEEK_DAYS } from "@/lib/dateUtils";
import { FilterChip } from "@/components/ui/FilterChip";
import { useDoctorDirectory } from "./DoctorDirectoryContext";

export interface UnifiedFilterTabsProps {
  onOpenDeptModal: () => void;
  className?: string;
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
  onOpenDeptModal,
  className = "",
}: UnifiedFilterTabsProps) {
  const {
    isDepartmentPage,
    selectedDept,
    departmentCounts,
    selectedUpazila,
    onUpazilaChange,
    upazilaCounts,
    selectedDay,
    onSelectDay,
    dayCounts,
    todayDayIndex,
    isFridayPage,
  } = useDoctorDirectory();

  const [activeFilterTab, setActiveFilterTab] = useState<"dept" | "upazila" | "day">(
    isDepartmentPage ? "upazila" : "dept"
  );
  const effectiveFilterTab =
    isDepartmentPage && activeFilterTab === "dept" ? "upazila" : activeFilterTab;

  const nonFridayDays = BD_WEEK_DAYS.filter((d) => d.index !== 5);

  return (
    <div className={`bg-card/90 border border-border/80 rounded-2xl sm:rounded-3xl p-2.5 sm:p-3.5 shadow-2xs space-y-2.5 sm:space-y-3 ${className}`}>
      {/* Tab Switcher Headers */}
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2 border-b border-border/60 pb-2 sm:pb-2.5">
        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          {!isDepartmentPage && (
            <FilterChip
              size="sm"
              icon={Stethoscope}
              label="বিভাগ"
              active={effectiveFilterTab === "dept"}
              onClick={() => setActiveFilterTab("dept")}
              badge={selectedDept !== "all" ? <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-400" /> : undefined}
            />
          )}

          <FilterChip
            size="sm"
            icon={MapPin}
            label={<span>উপজেলা<span className="hidden sm:inline"> / এলাকা</span></span>}
            active={effectiveFilterTab === "upazila"}
            onClick={() => setActiveFilterTab("upazila")}
            badge={selectedUpazila !== "all" ? <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-400" /> : undefined}
          />

          {selectedDay !== undefined && dayCounts && (
            <FilterChip
              size="sm"
              icon={CalendarDays}
              label="চেম্বার দিন"
              active={effectiveFilterTab === "day"}
              onClick={() => setActiveFilterTab("day")}
              badge={selectedDay !== "all" ? <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-400" /> : undefined}
            />
          )}
        </div>

        {/* Contextual Action on Right */}
        {effectiveFilterTab === "dept" && !isDepartmentPage && (
          <button
            type="button"
            onClick={onOpenDeptModal}
            className="text-[11px] sm:text-xs font-bold text-primary hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0 ml-auto"
          >
            <LayoutGrid className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>সকল বিভাগ ({DEPARTMENTS.length - 1})</span>
          </button>
        )}
        {effectiveFilterTab === "upazila" && selectedUpazila !== "all" && (
          <button
            type="button"
            onClick={() => onUpazilaChange("all")}
            className="text-[11px] sm:text-xs text-primary hover:underline font-semibold cursor-pointer shrink-0 ml-auto"
          >
            সকল এলাকা
          </button>
        )}
        {effectiveFilterTab === "day" && selectedDay !== "all" && (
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
      {effectiveFilterTab === "dept" && !isDepartmentPage && (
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
              <FilterChip
                key={deptId}
                href={href}
                label={dept.labelBn}
                active={isSelected}
                variant="secondary"
                count={count}
              />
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
      {effectiveFilterTab === "upazila" && (
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none sm:flex-wrap">
          {FENI_UPAZILAS.map((upz) => {
            const isSelected = selectedUpazila === upz.id;
            const count = upazilaCounts[upz.id] || 0;
            const href =
              upz.id === "all" ? "/consultants" : `/consultants/location/${upz.id}`;

            if (isDepartmentPage) {
              return (
                <FilterChip
                  key={upz.id}
                  icon={MapPin}
                  label={upz.nameBn}
                  active={isSelected}
                  count={count}
                  onClick={() => onUpazilaChange(upz.id)}
                />
              );
            }

            return (
              <FilterChip
                key={upz.id}
                icon={MapPin}
                href={href}
                label={upz.nameBn}
                active={isSelected}
                count={count}
              />
            );
          })}
        </div>
      )}

      {/* Tab 3: Chamber Days */}
      {effectiveFilterTab === "day" && selectedDay !== undefined && dayCounts && (
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none sm:flex-wrap">
          {isFridayPage ? (
            <FilterChip
              href="/consultants"
              label="সকল দিন"
              count={dayCounts["all"]}
            />
          ) : (
            <FilterChip
              label="সকল দিন"
              active={selectedDay === "all"}
              variant="secondary"
              count={dayCounts["all"]}
              onClick={() => onSelectDay("all")}
            />
          )}

          <FilterChip
            href={isFridayPage || selectedDay === 5 ? "/consultants" : "/consultants/friday"}
            icon={Sparkles}
            label="শুক্রবার (ছুটির দিন / ভিজিটিং)"
            active={selectedDay === 5}
            count={dayCounts["5"]}
            title="ফেনীতে শুক্রবার চেম্বারে বসা চিকিৎসক ও ঢাকা-চট্টগ্রামের ভিজিটিং প্রফেসর তালিকা"
          />

          {nonFridayDays.map((day) => {
            const isSelected = selectedDay === day.index;
            const isToday = day.index === todayDayIndex;
            const count = dayCounts[String(day.index)] || 0;

            return (
              <FilterChip
                key={day.index}
                label={day.nameBn}
                active={isSelected}
                variant="secondary"
                count={count}
                badge={
                  isToday ? (
                    <span
                      className={`text-[9px] sm:text-[10px] px-1 py-0.1 rounded font-semibold ${
                        isSelected
                          ? "bg-white/25 text-white"
                          : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      }`}
                    >
                      আজ
                    </span>
                  ) : undefined
                }
                onClick={() => onSelectDay(isSelected ? "all" : (day.index as DoctorDayFilter))}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
