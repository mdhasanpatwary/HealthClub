"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, X, Sparkles, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  DEPARTMENTS,
  POPULAR_SYMPTOM_CHIPS,
  PopularSymptomChip,
} from "@/components/consultants/consultantData";
import { getUpazilaLabel } from "@/data/feniLocations";
import { FENI_HOSPITALS_DIRECTORY } from "@/data/feniHospitalsData";
import { toBanglaNums } from "@/lib/utils";
import { DoctorDayFilter, getDoctorDayFilterLabel } from "@/lib/dateUtils";
import { AllDepartmentsModal } from "./AllDepartmentsModal";
import { UnifiedFilterTabs } from "./UnifiedFilterTabs";

interface DirectoryFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onClearSearch: () => void;
  isAvailableTodayOnly: boolean;
  onToggleAvailableToday: () => void;
  availableTodayCount: number;
  todayNameBn: string;
  selectedDept: string;
  onDeptChange?: (deptId: string) => void;
  departmentCounts: Record<string, number>;
  selectedUpazila: string;
  onUpazilaChange: (upzId: string) => void;
  upazilaCounts: Record<string, number>;
  selectedChamber: string;
  onSelectChamber: (chamberId: string) => void;
  selectedDay?: DoctorDayFilter;
  onSelectDay?: (day: DoctorDayFilter) => void;
  dayCounts?: Record<string, number>;
  todayDayIndex?: number;
  totalFilteredCount: number;
  totalDoctorsCount?: number;
  onResetAll: () => void;
  isDepartmentPage?: boolean;
  isLocationPage?: boolean;
  isFridayPage?: boolean;
}

export function DirectoryFilterBar({
  searchQuery,
  onSearchChange,
  onClearSearch,
  isAvailableTodayOnly,
  onToggleAvailableToday,
  availableTodayCount,
  todayNameBn,
  selectedDept,
  departmentCounts,
  selectedUpazila,
  onUpazilaChange,
  upazilaCounts,
  selectedChamber,
  onSelectChamber,
  selectedDay,
  onSelectDay,
  dayCounts,
  todayDayIndex,
  totalFilteredCount,
  onResetAll,
  isDepartmentPage = false,
  isFridayPage = false,
}: DirectoryFilterBarProps) {
  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
  const [activeFilterTab, setActiveFilterTab] = useState<"dept" | "upazila" | "day">(
    isDepartmentPage ? "upazila" : "dept"
  );

  // Check if any filter is active
  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    (selectedDay ? selectedDay !== "all" : isAvailableTodayOnly) ||
    selectedDept !== "all" ||
    selectedUpazila !== "all" ||
    selectedChamber !== "all";

  // Label resolvers
  const activeDeptObj = useMemo(
    () => DEPARTMENTS.find((d) => d.id === selectedDept),
    [selectedDept]
  );
  const activeHospitalObj = useMemo(
    () => FENI_HOSPITALS_DIRECTORY.find((h) => h.id === selectedChamber),
    [selectedChamber]
  );

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Search Input & Today Toggle Card */}
      <div className="bg-card border border-border/80 rounded-2xl sm:rounded-3xl p-2 sm:p-3.5 shadow-xs space-y-2 sm:space-y-2.5">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-2.5">
          {/* Main Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
            <Input
              type="text"
              aria-label="ডাক্তারের নাম, লক্ষণ, রোগ, হাসপাতাল বা বিশেষজ্ঞতা দিয়ে খুঁজুন"
              placeholder="ডাক্তারের নাম, বিশেষজ্ঞতা (মেডিসিন, গাইনী), লক্ষণ..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 sm:pl-12 pr-9 py-2.5 sm:py-4 text-xs sm:text-base rounded-xl sm:rounded-2xl border-border/80 bg-background shadow-none focus-visible:ring-primary h-10 sm:h-auto"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={onClearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 rounded-full hover:bg-muted cursor-pointer transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Quick Real-Time Chamber Availability Action Group */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0.5 sm:pb-0 scrollbar-none shrink-0">
            {/* Real-time "Available Today" Switch Button */}
            <button
              type="button"
              onClick={onToggleAvailableToday}
              aria-pressed={isAvailableTodayOnly}
              title={`আজ (${todayNameBn}) ফেনীতে চেম্বার খোলা রয়েছে এমন ডাক্তারগণ`}
              className={`flex items-center justify-center gap-1.5 px-3 py-2 sm:px-3.5 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer h-9 sm:h-auto ${
                isAvailableTodayOnly
                  ? "bg-emerald-600 text-white shadow-md ring-2 ring-emerald-500/30"
                  : "bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/70"
              }`}
            >
              {isAvailableTodayOnly ? (
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                </span>
              ) : (
                <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
              )}
              <span>আজ খোলা</span>
              {availableTodayCount > 0 && (
                <span
                  className={`text-[10px] sm:text-xs px-1.5 py-0.2 sm:px-2 sm:py-0.5 rounded-full font-bold ${
                    isAvailableTodayOnly
                      ? "bg-white/20 text-white"
                      : "bg-background text-muted-foreground border border-border/60"
                  }`}
                >
                  {toBanglaNums(availableTodayCount)}
                </span>
              )}
            </button>

            {/* Friday Specialist Quick Filter Tab */}
            {onSelectDay && (
              <Link
                href={isFridayPage || selectedDay === 5 ? "/consultants" : "/consultants/friday"}
                prefetch={false}
                aria-pressed={selectedDay === 5}
                title="ফেনীতে শুক্রবার চেম্বারে বসা চিকিৎসক ও ঢাকা-চট্টগ্রামের ভিজিটিং প্রফেসর তালিকা"
                className={`flex items-center justify-center gap-1.5 px-3 py-2 sm:px-3.5 sm:py-3 rounded-xl sm:rounded-2xl text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer h-9 sm:h-auto ${
                  selectedDay === 5
                    ? "bg-primary text-white shadow-md ring-2 ring-primary/30"
                    : "bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/70"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                <span>শুক্রবার স্পেশাল</span>
                {dayCounts && (dayCounts["5"] || 0) > 0 && (
                  <span
                    className={`text-[10px] sm:text-xs px-1.5 py-0.2 sm:px-2 sm:py-0.5 rounded-full font-bold ${
                      selectedDay === 5
                        ? "bg-white/20 text-white"
                        : "bg-background text-muted-foreground border border-border/60"
                    }`}
                  >
                    {toBanglaNums(dayCounts["5"])}
                  </span>
                )}
              </Link>
            )}
          </div>
        </div>

        {/* Quick Symptom Suggestion Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none pt-1">
          <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1 shrink-0 mr-1">
            <Sparkles className="h-3 w-3 text-primary" />
            <span>লক্ষণ:</span>
          </span>
          {POPULAR_SYMPTOM_CHIPS.slice(0, 6).map((chip: PopularSymptomChip) => {
            const isActive = searchQuery.toLowerCase().includes(chip.searchTerm.toLowerCase());
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => (isActive ? onClearSearch() : onSearchChange(chip.searchTerm))}
                className={`text-[11px] sm:text-xs px-2.5 py-1 rounded-xl font-medium transition-colors shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-primary text-white font-bold"
                    : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/50"
                }`}
              >
                {chip.labelBn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Unified Tabbed Filter Hub (বিভাগ, এলাকা ও চেম্বার দিন - Single Sleek Compact Bar) */}
      <UnifiedFilterTabs
        activeFilterTab={activeFilterTab}
        setActiveFilterTab={setActiveFilterTab}
        isDepartmentPage={isDepartmentPage}
        selectedDept={selectedDept}
        departmentCounts={departmentCounts}
        selectedUpazila={selectedUpazila}
        onUpazilaChange={onUpazilaChange}
        upazilaCounts={upazilaCounts}
        selectedDay={selectedDay}
        onSelectDay={onSelectDay}
        dayCounts={dayCounts}
        todayDayIndex={todayDayIndex}
        isFridayPage={isFridayPage}
        onOpenDeptModal={() => setIsDeptModalOpen(true)}
      />

      {/* Active Filters Summary & Results Counter */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 px-1 text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-bold text-foreground text-[11px] sm:text-xs">
            মোট <span className="text-primary font-extrabold text-xs sm:text-sm">{toBanglaNums(totalFilteredCount)}</span> জন ডাক্তার
          </span>

          {/* Active Filter Dismiss Chips */}
          {searchQuery && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-semibold">
              <span>{`অনুসন্ধান: "${searchQuery}"`}</span>
              <button
                type="button"
                onClick={onClearSearch}
                className="hover:text-foreground cursor-pointer"
                aria-label="Clear search term"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}

          {selectedDay !== undefined && onSelectDay && selectedDay !== "all" ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 font-semibold">
              <span>{`দিন: ${getDoctorDayFilterLabel(selectedDay, todayNameBn)}`}</span>
              {isFridayPage ? (
                <Link
                  href="/consultants"
                  prefetch={false}
                  className="hover:text-foreground cursor-pointer"
                  aria-label="Clear day filter"
                >
                  <X className="h-3 w-3" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectDay("all")}
                  className="hover:text-foreground cursor-pointer"
                  aria-label="Clear day filter"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </span>
          ) : isAvailableTodayOnly ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 font-semibold">
              <span>আজ চেম্বার খোলা</span>
              <button
                type="button"
                onClick={onToggleAvailableToday}
                className="hover:text-foreground cursor-pointer"
                aria-label="Clear today filter"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ) : null}

          {selectedDept !== "all" && activeDeptObj && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary dark:text-white border border-secondary/20 font-semibold">
              <span>{`বিভাগ: ${activeDeptObj.labelBn}`}</span>
              <Link
                href="/consultants"
                prefetch={false}
                className="hover:text-foreground cursor-pointer"
                aria-label="Clear department filter"
              >
                <X className="h-3 w-3" />
              </Link>
            </span>
          )}

          {selectedUpazila !== "all" && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-semibold">
              <span>{`এলাকা: ${getUpazilaLabel(selectedUpazila)}`}</span>
              <Link
                href="/consultants"
                prefetch={false}
                className="hover:text-foreground cursor-pointer"
                aria-label="Clear upazila filter"
              >
                <X className="h-3 w-3" />
              </Link>
            </span>
          )}

          {selectedChamber !== "all" && activeHospitalObj && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-semibold">
              <span>{`চেম্বার: ${activeHospitalObj.shortNameBn}`}</span>
              <button
                type="button"
                onClick={() => onSelectChamber("all")}
                className="hover:text-foreground cursor-pointer"
                aria-label="Clear chamber filter"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>সকল ফিল্টার মুছুন</span>
          </button>
        )}
      </div>

      {/* Accessible All-Departments Crawlable Modal / Dialog */}
      <AllDepartmentsModal
        isOpen={isDeptModalOpen}
        onClose={() => setIsDeptModalOpen(false)}
        selectedDept={selectedDept}
        departmentCounts={departmentCounts}
      />
    </div>
  );
}
