"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search, X, MapPin, Stethoscope,
  Sparkles, ChevronRight, RotateCcw, LayoutGrid
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  DEPARTMENTS,
  POPULAR_SYMPTOM_CHIPS,
  PopularSymptomChip,
} from "@/components/consultants/consultantData";
import { FENI_UPAZILAS, getUpazilaLabel } from "@/data/feniLocations";
import { FENI_HOSPITALS_DIRECTORY } from "@/data/feniHospitalsData";
import { toBanglaNums } from "@/lib/utils";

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
  totalFilteredCount: number;
  totalDoctorsCount?: number;
  onResetAll: () => void;
  isDepartmentPage?: boolean;
  isLocationPage?: boolean;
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
  totalFilteredCount,
  onResetAll,
  isDepartmentPage = false,
}: DirectoryFilterBarProps) {
  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);

  // Check if any filter is active
  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    isAvailableTodayOnly ||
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
    <div className="space-y-4">
      {/* Search Input & Today Toggle Card */}
      <div className="bg-card border border-border/80 rounded-3xl p-3 sm:p-4 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          {/* Main Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              aria-label="ডাক্তারের নাম, লক্ষণ, রোগ, হাসপাতাল বা বিশেষজ্ঞতা দিয়ে খুঁজুন"
              placeholder="ডাক্তারের নাম, বিশেষজ্ঞতা (মেডিসিন, গাইনী), লক্ষণ বা হাসপাতাল..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-12 pr-10 py-3 sm:py-5 text-sm sm:text-base rounded-2xl border-border/80 bg-background shadow-none focus-visible:ring-primary"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={onClearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1.5 rounded-full hover:bg-muted cursor-pointer transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Real-time "Available Today" Switch Button */}
          <button
            type="button"
            onClick={onToggleAvailableToday}
            aria-pressed={isAvailableTodayOnly}
            className={`flex items-center justify-center gap-2 px-4 py-3 sm:py-3.5 rounded-2xl text-xs sm:text-sm font-bold transition-all shrink-0 cursor-pointer ${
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
            <span>আজ ({todayNameBn}) চেম্বার খোলা</span>
            {availableTodayCount > 0 && (
              <span
                className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-bold ${
                  isAvailableTodayOnly
                    ? "bg-white/20 text-white"
                    : "bg-background text-muted-foreground border border-border/60"
                }`}
              >
                {toBanglaNums(availableTodayCount)}
              </span>
            )}
          </button>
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

      {/* Specialty Department Crawlable Links Bar */}
      {!isDepartmentPage && (
        <div className="bg-card/70 border border-border/70 rounded-2xl p-3 sm:p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2 px-1">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
              <Stethoscope className="h-3.5 w-3.5 text-primary" />
              <span>বিভাগ অনুযায়ী ডাক্তার তালিকা</span>
            </span>
            <button
              type="button"
              onClick={() => setIsDeptModalOpen(true)}
              className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>সকল বিভাগ ({DEPARTMENTS.length - 1})</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 sm:pb-0 scrollbar-none sm:flex-wrap">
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
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? "bg-secondary text-white shadow-xs ring-2 ring-secondary/20"
                      : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60"
                  }`}
                >
                  <span>{dept.labelBn}</span>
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
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => setIsDeptModalOpen(true)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20 border border-primary/25 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LayoutGrid className="h-3 w-3" />
              <span>আরও বিভাগ...</span>
            </button>
          </div>
        </div>
      )}

      {/* Upazila / Location Crawlable Links Bar */}
      <div className="bg-card/70 border border-border/70 rounded-2xl p-3 sm:p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2 px-1">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            <span>উপজেলা / এলাকা অনুযায়ী খুঁজুন</span>
          </span>
          {selectedUpazila !== "all" && (
            <Link
              href="/consultants"
              prefetch={false}
              className="text-xs text-primary hover:underline font-semibold"
            >
              সকল এলাকা
            </Link>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 sm:pb-0 scrollbar-none sm:flex-wrap">
          {FENI_UPAZILAS.map((upz) => {
            const isSelected = selectedUpazila === upz.id;
            const count = upazilaCounts[upz.id] || 0;
            const href =
              upz.id === "all" ? "/consultants" : `/consultants/location/${upz.id}`;
            const pillClass = `flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              isSelected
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
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${isSelected ? "bg-white/30 text-white" : "bg-background text-muted-foreground"}`}>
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
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${isSelected ? "bg-white/30 text-white" : "bg-background text-muted-foreground"}`}>
                    {toBanglaNums(count)}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Active Filters Summary & Results Counter */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-bold text-foreground">
            মোট <span className="text-primary font-extrabold text-sm">{toBanglaNums(totalFilteredCount)}</span> জন ডাক্তার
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

          {isAvailableTodayOnly && (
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
          )}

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
      {isDeptModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dept-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-2xl bg-card border border-border rounded-3xl p-5 sm:p-7 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-border/70">
              <div className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="dept-modal-title" className="font-heading font-bold text-base sm:text-lg text-foreground">
                    সকল বিশেষজ্ঞ ডাক্তার বিভাগ
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    বিভাগ অনুযায়ী ডাক্তার তালিকা ও চেম্বার শিডিউল দেখুন
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsDeptModalOpen(false)}
                className="p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 overflow-y-auto pr-1">
              {DEPARTMENTS.filter((d) => d.id !== "all").map((dept) => {
                const Icon = dept.icon;
                const count = departmentCounts[dept.id] || 0;
                const href =
                  dept.id === "other"
                    ? "/consultants"
                    : `/consultants/department/${dept.id}`;
                const isSelected = selectedDept === dept.id;

                return (
                  <Link
                    key={dept.id}
                    href={href}
                    prefetch={false}
                    onClick={() => setIsDeptModalOpen(false)}
                    className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                      isSelected
                        ? "bg-primary text-white border-primary shadow-xs"
                        : "bg-muted/30 hover:bg-muted border-border/60 text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 ${isSelected ? "bg-white/20 text-white" : "bg-primary/10 text-primary"}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-bold text-xs sm:text-sm truncate">
                        {dept.labelBn}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {count > 0 && (
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${isSelected ? "bg-white/20 text-white" : "bg-primary/10 text-primary"}`}>
                          {toBanglaNums(count)} জন
                        </span>
                      )}
                      <ChevronRight className={`h-4 w-4 ${isSelected ? "text-white" : "text-muted-foreground"}`} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
