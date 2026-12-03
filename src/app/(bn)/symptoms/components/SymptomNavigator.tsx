"use client";

import { useState, useMemo, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  Filter,
  Sparkles,
  AlertCircle,
  ChevronDown,
  Search,
  X,
  RotateCcw,
} from "lucide-react";
import { SymptomCardItem, SYMPTOM_CATEGORIES } from "@/data/symptomsData";
import { SymptomCompactCard } from "./SymptomCompactCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDirectoryFilters } from "@/hooks/useDirectoryFilters";
import { useDirectorySearchTelemetry } from "@/hooks/useDirectorySearchTelemetry";
import {
  buildBilingualSearchIndex,
  scoreBilingualSearch,
} from "@/lib/search/bilingualSearchMatcher";

interface SymptomNavigatorProps {
  symptoms: SymptomCardItem[];
}

const PAGE_SIZE = 15;

const QUICK_SYMPTOM_CHIPS = [
  { label: "জ্বর (jor / fever)", query: "জ্বর" },
  { label: "বুকে ব্যথা (buke betha)", query: "buke betha" },
  { label: "মাথা ব্যথা (headache)", query: "headache" },
  { label: "পেট ব্যথা (pet betha)", query: "pet betha" },
  { label: "শ্বাসকষ্ট (asthma)", query: "শ্বাসকষ্ট" },
  { label: "ডায়াবেটিস (diabetes)", query: "diabetes" },
] as const;

export function SymptomNavigator({ symptoms }: SymptomNavigatorProps) {
  const searchParams = useSearchParams();
  const urlSearchQuery = (searchParams?.get("search") || searchParams?.get("q") || "").trim();

  const {
    searchQuery,
    setSearchQuery,
    clearSearch,
    deferredSearchQuery,
    visibleCount,
    loadMore,
    resetPagination,
    updateUrlParams,
  } = useDirectoryFilters({
    initialVisibleCount: PAGE_SIZE,
    pageSize: PAGE_SIZE,
    initialSearchQuery: urlSearchQuery,
  });

  const [activeCategory, setActiveCategory] = useState("all");

  const indexedSymptoms = useMemo(
    () =>
      symptoms.map((item) => ({
        item,
        searchIndex: buildBilingualSearchIndex({
          primary: [item.titleBn, item.titleEn, item.popularQueryBn],
          aliases: item.queryAliases || [],
          secondary: [item.bodyPartBn, item.specialtyNameBn, item.slug.replace(/-/g, " ")],
        }),
      })),
    [symptoms]
  );

  const trimmedQuery = deferredSearchQuery.trim();

  const { filteredSymptoms, allCategoryMatchCount } = useMemo(() => {
    const scoredAll: Array<{ item: SymptomCardItem; score: number }> = [];
    for (const entry of indexedSymptoms) {
      const score = trimmedQuery ? scoreBilingualSearch(entry.searchIndex, trimmedQuery) : 1;
      if (score > 0) {
        scoredAll.push({ item: entry.item, score });
      }
    }

    if (trimmedQuery) {
      scoredAll.sort((a, b) => b.score - a.score);
    }

    const inActiveCategory =
      activeCategory === "all"
        ? scoredAll.map((entry) => entry.item)
        : scoredAll
            .filter((entry) => entry.item.bodyPartCategory === activeCategory)
            .map((entry) => entry.item);

    return {
      filteredSymptoms: inActiveCategory,
      allCategoryMatchCount: scoredAll.length,
    };
  }, [indexedSymptoms, trimmedQuery, activeCategory]);

  useDirectorySearchTelemetry({
    directory: "symptom",
    locale: "bn",
    query: deferredSearchQuery,
    resultCount: filteredSymptoms.length,
  });

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchQuery(value);
      updateUrlParams({ search: value.trim() || null, q: null });
    },
    [setSearchQuery, updateUrlParams]
  );

  const handleClearSearch = useCallback(() => {
    clearSearch();
    updateUrlParams({ search: null, q: null });
  }, [clearSearch, updateUrlParams]);

  const handleCategoryChange = useCallback(
    (catId: string) => {
      setActiveCategory(catId);
      resetPagination();
    },
    [resetPagination]
  );

  const handleResetAll = useCallback(() => {
    setActiveCategory("all");
    clearSearch();
    updateUrlParams({ search: null, q: null });
    resetPagination();
  }, [clearSearch, resetPagination, updateUrlParams]);

  const showAll = visibleCount >= filteredSymptoms.length;
  const effectiveVisibleCount = trimmedQuery ? filteredSymptoms.length : visibleCount;
  const visibleSymptoms = useMemo(
    () => filteredSymptoms.slice(0, effectiveVisibleCount),
    [filteredSymptoms, effectiveVisibleCount]
  );
  const remainingCount = Math.max(0, filteredSymptoms.length - effectiveVisibleCount);

  return (
    <div className="space-y-6">
      {/* Search + Category Navigation Controls */}
      <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5 shadow-2xs space-y-4">
        {/* Bilingual & Banglish Search Input */}
        <div className="space-y-2.5">
          <div className="relative">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="লক্ষণ খুঁজুন বাংলা, ইংরেজি বা বাংলিশে... (যেমন: জ্বর, jor, fever, buke betha)"
              aria-label="লক্ষণ অনুসন্ধান করুন"
              className="pl-10 pr-10 h-11 rounded-xl bg-background/80 border-border/80 text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="সার্চ মুছুন"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Quick Banglish / Bengali / English Example Chips */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-muted-foreground font-medium mr-1">জনপ্রিয় সার্চ:</span>
            {QUICK_SYMPTOM_CHIPS.map((chip) => (
              <button
                key={chip.query}
                type="button"
                onClick={() => handleSearchChange(chip.query)}
                className="px-2.5 py-1 rounded-lg bg-muted/60 hover:bg-primary/10 hover:text-primary border border-border/60 text-muted-foreground font-medium transition-colors"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-border/60 pt-3 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <Filter className="h-3.5 w-3.5 text-primary" />
              <span>শারীরিক অঙ্গ বা বিষয়ভিত্তিক বিভাগ অনুযায়ী বেছে নিন:</span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>
                মোট <strong>{filteredSymptoms.length}টি</strong> লক্ষণের মধ্যে{" "}
                <strong>{Math.min(effectiveVisibleCount, filteredSymptoms.length)}টি</strong> প্রদর্শিত হচ্ছে
              </span>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {SYMPTOM_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/50"
                  }`}
                >
                  <span>{cat.labelBn}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Symptoms Grid */}
      {visibleSymptoms.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {visibleSymptoms.map((symptom) => (
              <SymptomCompactCard key={symptom.id} symptom={symptom} />
            ))}
          </div>

          {/* Load More Controls (when not actively filtering via search query) */}
          {!trimmedQuery && !showAll && remainingCount > 0 && (
            <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5 text-center flex flex-col sm:flex-row items-center justify-center gap-3 shadow-2xs">
              <Button
                type="button"
                onClick={loadMore}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:bg-primary/90 transition-all shadow-xs"
              >
                <ChevronDown className="h-4 w-4" />
                <span>আরও ১৫টি লক্ষণ দেখুন (বাকি {remainingCount}টি)</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  const steps = Math.ceil(remainingCount / PAGE_SIZE);
                  for (let i = 0; i < steps; i++) loadMore();
                }}
                className="w-full sm:w-auto text-xs font-semibold rounded-xl border-border hover:bg-muted"
              >
                <span>আরও বেশি দেখুন</span>
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border/80 bg-muted/20 p-8 text-center space-y-4">
          <AlertCircle className="h-6 w-6 text-amber-600 mx-auto" />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              {trimmedQuery
                ? `"${searchQuery}" এর জন্য নির্বাচিত বিভাগে কোনো লক্ষণ পাওয়া যায়নি।`
                : "এই বিভাগে কোনো লক্ষণ পাওয়া যায়নি।"}
            </p>
            {activeCategory !== "all" && allCategoryMatchCount > 0 && (
              <p className="text-xs text-muted-foreground">
                তবে সব বিভাগ মিলিয়ে মোট {allCategoryMatchCount}টি লক্ষণ পাওয়া গেছে।
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {activeCategory !== "all" && allCategoryMatchCount > 0 && (
              <Button
                type="button"
                size="sm"
                onClick={() => handleCategoryChange("all")}
                className="rounded-xl text-xs font-bold"
              >
                সব বিভাগে ({allCategoryMatchCount}টি) দেখুন
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleResetAll}
              className="rounded-xl text-xs font-semibold gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>ফিল্টার রিসেট করুন</span>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
