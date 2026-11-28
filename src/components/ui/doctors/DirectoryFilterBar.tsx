"use client";

import { useState } from "react";
import { Search, X, Sparkles, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  POPULAR_SYMPTOM_CHIPS,
  PopularSymptomChip,
} from "@/components/consultants/consultantData";
import { getUpazilaLabel } from "@/data/feniLocations";
import { toBanglaNums } from "@/lib/utils";
import { getDoctorDayFilterLabel } from "@/lib/dateUtils";
import { FilterChip } from "@/components/ui/FilterChip";
import { AllDepartmentsModal } from "./AllDepartmentsModal";
import { UnifiedFilterTabs } from "./UnifiedFilterTabs";
import { useDoctorDirectory } from "./DoctorDirectoryContext";

export interface DirectoryFilterBarProps {
  className?: string;
}

export function DirectoryFilterBar({ className = "" }: DirectoryFilterBarProps = {}) {
  const {
    searchQuery,
    onSearchChange,
    onClearSearch,
    selectedDay,
    onSelectDay,
    onToggleAvailableToday,
    availableTodayCount,
    todayNameBn,
    dayCounts,
    selectedDept,
    selectedUpazila,
    selectedChamber,
    onSelectChamber,
    totalFilteredCount,
    onResetAll,
    isFridayPage,
    activeDeptLabel,
    activeChamberLabel,
  } = useDoctorDirectory();

  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
  const isAvailableTodayOnly = selectedDay === "today";

  // Check if any filter is active
  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    (selectedDay ? selectedDay !== "all" : isAvailableTodayOnly) ||
    selectedDept !== "all" ||
    selectedUpazila !== "all" ||
    selectedChamber !== "all";

  return (
    <div className={`space-y-3 sm:space-y-4 ${className}`}>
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
                aria-label="অনুসন্ধান মুছুন"
                onClick={onClearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 rounded-full hover:bg-muted cursor-pointer transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Quick Real-Time Chamber Availability Action Group */}
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-0.5 sm:pb-0 scrollbar-none shrink-0">
            {/* Real-time "Available Today" Filter Chip */}
            <FilterChip
              label="আজ খোলা"
              active={isAvailableTodayOnly}
              count={availableTodayCount}
              onClick={onToggleAvailableToday}
              title={`আজ (${todayNameBn}) ফেনীতে চেম্বার খোলা রয়েছে এমন ডাক্তারগণ`}
              badge={
                isAvailableTodayOnly ? (
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                  </span>
                ) : (
                  <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                )
              }
              className="h-9 sm:h-auto"
            />

            {/* Friday Specialist Quick Filter Chip */}
            <FilterChip
              label="শুক্রবার স্পেশাল"
              active={selectedDay === 5}
              count={dayCounts ? dayCounts["5"] : undefined}
              href={isFridayPage || selectedDay === 5 ? "/consultants" : "/consultants/friday"}
              icon={Sparkles}
              title="ফেনীতে শুক্রবার চেম্বারে বসা চিকিৎসক ও ঢাকা-চট্টগ্রামের ভিজিটিং প্রফেসর তালিকা"
              className="h-9 sm:h-auto"
            />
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
              <FilterChip
                key={chip.id}
                size="sm"
                label={chip.labelBn}
                active={isActive}
                onClick={() => (isActive ? onClearSearch() : onSearchChange(chip.searchTerm))}
              />
            );
          })}
        </div>
      </div>

      {/* Unified Tabbed Filter Hub (বিভাগ, এলাকা ও চেম্বার দিন - Single Sleek Compact Bar) */}
      <UnifiedFilterTabs onOpenDeptModal={() => setIsDeptModalOpen(true)} />

      {/* Active Filters Summary & Results Counter */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 px-1 text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-bold text-foreground text-[11px] sm:text-xs">
            মোট <span className="text-primary font-extrabold text-xs sm:text-sm">{toBanglaNums(totalFilteredCount)}</span> জন ডাক্তার
          </span>

          {/* Active Filter Dismiss Chips */}
          {searchQuery && (
            <FilterChip
              size="sm"
              variant="outline"
              label={`অনুসন্ধান: "${searchQuery}"`}
              onDismiss={onClearSearch}
              className="rounded-full bg-primary/10 text-primary border-primary/20"
            />
          )}

          {selectedDay !== undefined && selectedDay !== "all" ? (
            <FilterChip
              size="sm"
              variant="outline"
              label={`দিন: ${getDoctorDayFilterLabel(selectedDay, todayNameBn)}`}
              onDismiss={isFridayPage ? undefined : () => onSelectDay("all")}
              href={isFridayPage ? "/consultants" : undefined}
              className="rounded-full bg-primary/10 text-primary border-primary/20"
            />
          ) : isAvailableTodayOnly ? (
            <FilterChip
              size="sm"
              variant="outline"
              label="আজ চেম্বার খোলা"
              onDismiss={onToggleAvailableToday}
              className="rounded-full bg-primary/10 text-primary border-primary/20"
            />
          ) : null}

          {selectedDept !== "all" && activeDeptLabel && (
            <FilterChip
              size="sm"
              variant="outline"
              label={`বিভাগ: ${activeDeptLabel}`}
              href="/consultants"
              className="rounded-full bg-secondary/10 text-secondary dark:text-white border-secondary/20"
            />
          )}

          {selectedUpazila !== "all" && (
            <FilterChip
              size="sm"
              variant="outline"
              label={`এলাকা: ${getUpazilaLabel(selectedUpazila)}`}
              href="/consultants"
              className="rounded-full bg-primary/10 text-primary border-primary/20"
            />
          )}

          {selectedChamber !== "all" && activeChamberLabel && (
            <FilterChip
              size="sm"
              variant="outline"
              label={`চেম্বার: ${activeChamberLabel}`}
              onDismiss={() => onSelectChamber("all")}
              className="rounded-full bg-primary/10 text-primary border-primary/20"
            />
          )}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1 text-xs font-bold text-destructive hover:underline cursor-pointer"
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
      />
    </div>
  );
}
