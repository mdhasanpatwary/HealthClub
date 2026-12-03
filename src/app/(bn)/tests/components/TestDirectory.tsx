"use client";

import { useState, useMemo, useDeferredValue } from "react";
import {
  Search,
  X,
  Sparkles,
  AlertCircle,
  RotateCcw,
  Clock,
  Flame,
} from "lucide-react";
import {
  DiagnosticTestCardItem,
  getDiagnosticCategoryCounts,
} from "@/data/diagnosticTestsCatalog";
import {
  buildBilingualSearchIndex,
  scoreBilingualSearch,
} from "@/lib/search/bilingualSearchMatcher";
import { Input } from "@/components/ui/input";
import { useDirectorySearchTelemetry } from "@/hooks/useDirectorySearchTelemetry";
import { TestCategoryFilter } from "./TestCategoryFilter";
import { TestCard } from "./TestCard";

interface TestDirectoryProps {
  tests: DiagnosticTestCardItem[];
}

const INITIAL_VISIBLE_TESTS = 18;

export function TestDirectory({ tests }: TestDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [activeCategory, setActiveCategory] = useState("all");
  const [onlyFasting, setOnlyFasting] = useState(false);
  const [onlyPopular, setOnlyPopular] = useState(false);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_TESTS);

  // Compute category counts
  const categoryCounts = useMemo(() => {
    return getDiagnosticCategoryCounts();
  }, []);

  // Precompute bilingual + Banglish search index once per test list
  const indexedTests = useMemo(
    () =>
      tests.map((test) => ({
        test,
        searchIndex: buildBilingualSearchIndex({
          primary: [test.nameBn, test.nameEn],
          aliases: [test.slug.replace(/-/g, " "), ...test.aliases],
          secondary: [
            test.indicationBn,
            test.preparationBn,
            test.specimenTypeBn,
            test.categoryNameBn,
            test.relevantDepartmentSlug,
            test.relevantDepartmentNameBn,
          ],
        }),
      })),
    [tests]
  );

  // Filter & rank tests based on state using unified bilingual/Banglish matcher
  const filteredTests = useMemo(() => {
    const query = deferredSearchQuery.trim();
    const matched: Array<{ test: DiagnosticTestCardItem; score: number }> = [];

    for (const { test, searchIndex } of indexedTests) {
      if (activeCategory !== "all" && test.category !== activeCategory) {
        continue;
      }
      if (onlyFasting && !test.fastingRequired) {
        continue;
      }
      if (onlyPopular && !test.popular) {
        continue;
      }
      if (!query) {
        matched.push({ test, score: 1 });
        continue;
      }

      const score = scoreBilingualSearch(searchIndex, query);
      if (score > 0) {
        matched.push({ test, score });
      }
    }

    if (query) {
      matched.sort((a, b) => b.score - a.score);
    }

    return matched.map((entry) => entry.test);
  }, [indexedTests, deferredSearchQuery, activeCategory, onlyFasting, onlyPopular]);

  useDirectorySearchTelemetry({
    directory: "test",
    locale: "bn",
    query: deferredSearchQuery,
    resultCount: filteredTests.length,
  });

  const handleResetFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
    setOnlyFasting(false);
    setOnlyPopular(false);
    setVisibleCount(INITIAL_VISIBLE_TESTS);
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    activeCategory !== "all" ||
    onlyFasting ||
    onlyPopular;

  const displayedTests = filteredTests.slice(
    0,
    hasActiveFilters ? Math.max(visibleCount, INITIAL_VISIBLE_TESTS) : visibleCount
  );

  return (
    <div className="space-y-6">
      {/* Search and Filter Control Box */}
      <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-6 shadow-xs space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="পরীক্ষার নাম বা প্রচলিত নাম লিখে খুঁজুন (যেমন: CBC, ব্লাড সুগার, ক্রিয়েটিনিন, আল্ট্রাসনোগ্রাম, এমআরআই, থাইরয়েড)..."
            className="pl-10 pr-10 py-2.5 h-11 text-sm rounded-xl border-border/80 bg-background focus-visible:ring-primary/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 rounded-md cursor-pointer"
              aria-label="অনুসন্ধান মুছুন"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Pills Filter */}
        <TestCategoryFilter
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          categoryCounts={categoryCounts}
        />

        {/* Quick Attribute Toggles */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-border/50 text-xs">
          <span className="text-muted-foreground font-semibold">
            দ্রুত নির্বাচন:
          </span>

          <button
            type="button"
            onClick={() => setOnlyPopular(!onlyPopular)}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-xl font-bold transition-all cursor-pointer ${
              onlyPopular
                ? "bg-amber-500 text-white shadow-2xs"
                : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/60"
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            <span>জনপ্রিয় পরীক্ষাসমূহ</span>
          </button>

          <button
            type="button"
            onClick={() => setOnlyFasting(!onlyFasting)}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-xl font-bold transition-all cursor-pointer ${
              onlyFasting
                ? "bg-amber-600 text-white shadow-2xs"
                : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/60"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>ফাস্টিং প্রয়োজন (খালি পেট)</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors ml-auto cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>ফিল্টার রিসেট করুন</span>
            </button>
          )}
        </div>

        {/* Result Counter */}
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>
              মোট <strong>{tests.length}টি</strong> ডায়াগনস্টিক পরীক্ষার মধ্যে{" "}
              <strong className="text-foreground">{filteredTests.length}টি</strong>{" "}
              প্রদর্শিত হচ্ছে
            </span>
          </div>
        </div>
      </div>

      {/* Test Cards Grid */}
      {filteredTests.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {displayedTests.map((test) => (
              <TestCard key={test.id} test={test} />
            ))}
          </div>

          {filteredTests.length > displayedTests.length && (
            <div className="flex flex-col items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + INITIAL_VISIBLE_TESTS)}
                className="inline-flex items-center gap-2 rounded-2xl border border-primary/30 bg-card px-6 py-2.5 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-colors shadow-2xs cursor-pointer"
              >
                আরও পরীক্ষা দেখুন (বাকি {filteredTests.length - displayedTests.length}টি)
              </button>
              <p className="text-xs text-muted-foreground">
                {displayedTests.length} / {filteredTests.length}টি পরীক্ষা প্রদর্শিত হচ্ছে
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border p-8 text-center space-y-3 bg-card">
          <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center mx-auto text-muted-foreground">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h3 className="text-base font-bold text-foreground">
            কোনো টেস্ট পাওয়া যায়নি
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            আপনার অনুসন্ধানের সাথে মিলে এমন কোনো ডায়াগনস্টিক পরীক্ষা পাওয়া যায়নি। সঠিক বানান পরীক্ষা করুন অথবা ফিল্টার রিসেট করুন।
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary/90 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>সকল টেস্ট প্রদর্শন করুন</span>
          </button>
        </div>
      )}
    </div>
  );
}
