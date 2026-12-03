"use client";

import { useState, useMemo, useDeferredValue } from "react";
import { MedicineCardItem } from "@/types/medicineGuide";
import { MEDICINE_CATEGORIES } from "@/data/medicineGuideData";
import { POPULAR_SEARCH_PILLS } from "@/data/medicinesData";
import {
  buildBilingualSearchIndex,
  scoreBilingualSearch,
} from "@/lib/search/bilingualSearchMatcher";
import { MedicineCard } from "./MedicineCard";
import { MedicineTableView } from "./MedicineTableView";
import { Pill, LayoutGrid, List, ChevronDown, Search, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDirectorySearchTelemetry } from "@/hooks/useDirectorySearchTelemetry";

const PAGE_SIZE = 18;

interface MedicineDirectoryClientProps {
  initialMedicines: MedicineCardItem[];
}

export function MedicineDirectoryClient({ initialMedicines }: MedicineDirectoryClientProps) {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  // Compute medicine count per category for UX transparency
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: initialMedicines.length };
    for (const med of initialMedicines) {
      counts[med.category] = (counts[med.category] || 0) + 1;
    }
    return counts;
  }, [initialMedicines]);

  const indexedMedicines = useMemo(
    () =>
      initialMedicines.map((med) => ({
        med,
        searchIndex: buildBilingualSearchIndex({
          primary: [
            med.genericNameBn,
            med.genericNameEn,
            ...med.brandNamesBn,
            ...med.brandNamesEn,
          ],
          aliases: [med.slug.replace(/-/g, " "), med.therapeuticClassBn, med.therapeuticClassEn],
          secondary: [med.categoryNameBn, ...med.indicationsBn, med.blufAnswerBn],
        }),
      })),
    [initialMedicines]
  );

  const filteredMedicines = useMemo(() => {
    const q = deferredSearchQuery.trim();
    const matched: Array<{ med: MedicineCardItem; score: number }> = [];

    for (const { med, searchIndex } of indexedMedicines) {
      if (selectedCategory !== "all" && med.category !== selectedCategory) {
        continue;
      }
      if (!q) {
        matched.push({ med, score: 1 });
        continue;
      }

      const score = scoreBilingualSearch(searchIndex, q);
      if (score > 0) {
        matched.push({ med, score });
      }
    }

    if (q) {
      matched.sort((a, b) => b.score - a.score);
    }

    return matched.map((entry) => entry.med);
  }, [indexedMedicines, selectedCategory, deferredSearchQuery]);

  useDirectorySearchTelemetry({
    directory: "medicine",
    locale: "bn",
    query: deferredSearchQuery,
    resultCount: filteredMedicines.length,
  });

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChipClick = (query: string) => {
    setSearchQuery(query);
    setSelectedCategory("all");
    setVisibleCount(PAGE_SIZE);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setVisibleCount(PAGE_SIZE);
  };

  const visibleMedicines = filteredMedicines.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredMedicines.length - visibleCount);

  return (
    <div className="space-y-6">
      {/* High-Search Real-Time Search Box */}
      <div className="max-w-2xl mx-auto space-y-3">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="ওষুধ বা ব্র্যান্ড খুঁজুন (যেমন: নাপা এক্সট্রা, সারজেল, মোনাস, ফ্লেক্সি, ফেক্সো, আলাট্রল)..."
            className="pl-11 pr-10 py-6 text-sm sm:text-base rounded-2xl border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm focus-visible:ring-primary"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="অনুসন্ধান মুছুন"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Popular Daily Search Intent Chips */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-slate-500">
          <span className="font-semibold text-slate-600 dark:text-slate-400 inline-flex items-center gap-1">
            <Sparkles className="h-3 w-3 text-primary" />
            জনপ্রিয় সার্চ:
          </span>
          {POPULAR_SEARCH_PILLS.slice(0, 8).map((pill) => (
            <button
              key={pill.slug}
              type="button"
              onClick={() => handleSearchChipClick(pill.query)}
              className={`px-2.5 py-1 rounded-lg border transition-all text-[11px] sm:text-xs font-medium ${
                searchQuery.toLowerCase() === pill.query.toLowerCase()
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-primary/50 hover:text-primary"
              }`}
            >
              {pill.labelBn}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Pills with Item Counts */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {MEDICINE_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          const count = categoryCounts[cat.id] ?? 0;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-1.5 ${
                isSelected
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              <span>{cat.nameBn}</span>
              <span
                className={`text-[11px] px-1.5 py-0.2 rounded-full font-mono ${
                  isSelected
                    ? "bg-white/20 text-white"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Controls Bar: Total Results & View Switcher */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 px-1 pt-2 border-t border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center gap-2 flex-wrap">
          <span>
            {filteredMedicines.length > 0 ? (
              <>
                মোট <strong className="text-slate-900 dark:text-slate-100">{filteredMedicines.length}</strong> টির মধ্যে{" "}
                <strong className="text-primary">{visibleMedicines.length}</strong> টি ওষুধ প্রদর্শিত
              </>
            ) : (
              "কোনো ওষুধ পাওয়া যায়নি"
            )}
          </span>
          {(selectedCategory !== "all" || searchQuery) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
                setVisibleCount(PAGE_SIZE);
              }}
              className="h-7 text-xs text-primary px-2"
            >
              ফিল্টার মুছুন
            </Button>
          )}
        </div>

        {/* View Switcher: Card View vs Compact Table */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/90 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
          <Button
            variant={viewMode === "grid" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("grid")}
            className={`h-7 px-2.5 text-xs font-semibold gap-1.5 rounded-lg ${
              viewMode === "grid" ? "shadow-xs" : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>কার্ড ভিউ</span>
          </Button>
          <Button
            variant={viewMode === "table" ? "default" : "ghost"}
            size="sm"
            onClick={() => setViewMode("table")}
            className={`h-7 px-2.5 text-xs font-semibold gap-1.5 rounded-lg ${
              viewMode === "table" ? "shadow-xs" : "text-slate-600 dark:text-slate-400"
            }`}
          >
            <List className="h-3.5 w-3.5" />
            <span>দ্রুত তালিকা</span>
          </Button>
        </div>
      </div>

      {/* Main Content: Grid vs Table */}
      {filteredMedicines.length > 0 ? (
        <>
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleMedicines.map((med) => (
                <MedicineCard key={med.slug} medicine={med} />
              ))}
            </div>
          ) : (
            <MedicineTableView medicines={visibleMedicines} />
          )}

          {/* Load More Controls */}
          {remainingCount > 0 && (
            <div className="pt-8 pb-4 text-center space-y-3 border-t border-slate-100 dark:border-slate-800">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button
                  onClick={() =>
                    setVisibleCount((prev) =>
                      Math.min(prev + PAGE_SIZE, filteredMedicines.length)
                    )
                  }
                  size="lg"
                  className="px-6 py-2.5 rounded-xl font-bold gap-2 shadow-xs hover:shadow-md transition-all"
                >
                  <span>
                    আরও ওষুধ দেখুন (+{Math.min(PAGE_SIZE, remainingCount)})
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
                {remainingCount > PAGE_SIZE && (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setVisibleCount(filteredMedicines.length)}
                    className="rounded-xl text-xs font-semibold border-slate-300 dark:border-slate-700"
                  >
                    একসাথে সব দেখুন ({filteredMedicines.length}টি)
                  </Button>
                )}
              </div>
              <p className="text-xs text-slate-500">
                বাকি রয়েছে আরও {remainingCount}টি ওষুধের পূর্ণাঙ্গ গাইড
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-muted/20 space-y-3">
          <Pill className="h-10 w-10 text-slate-400 mx-auto" />
          <h4 className="font-heading text-lg font-bold text-slate-800 dark:text-slate-200">
            কোনো ওষুধ পাওয়া যায়নি
          </h4>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            &ldquo;{searchQuery}&rdquo; দিয়ে কোনো ওষুধ বা ব্র্যান্ড পাওয়া যায়নি। বানান চেক করুন অথবা ক্যাটাগরি ফিল্টার দেখুন।
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={clearSearch}
            className="rounded-xl"
          >
            সার্চ মুছুন
          </Button>
        </div>
      )}
    </div>
  );
}
