"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  X,
  AlertCircle,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDirectoryFilters } from "@/hooks/useDirectoryFilters";
import { useDirectorySearchTelemetry } from "@/hooks/useDirectorySearchTelemetry";
import {
  buildBilingualSearchIndex,
  scoreBilingualSearch,
} from "@/lib/search/bilingualSearchMatcher";
import type { DiagnosticTestCategory } from "@/data/diagnosticTestsCatalog";
import type { EnDiagnosticTestCardItem } from "@/lib/seo/enTestReportSeo";

export interface EnTestCategoryOption {
  id: DiagnosticTestCategory;
  labelEn: string;
}

interface EnTestsDirectoryProps {
  tests: EnDiagnosticTestCardItem[];
  categories: EnTestCategoryOption[];
}

function buildTestSearchIndex(test: EnDiagnosticTestCardItem) {
  return buildBilingualSearchIndex({
    primary: [test.nameEn, test.nameBn],
    aliases: [test.slug.replace(/-/g, " "), ...test.aliases],
    secondary: [test.categoryNameEn, test.indicationEn],
  });
}

function EnTestCard({ test }: { test: EnDiagnosticTestCardItem }) {
  return (
    <Link
      href={`/en/tests/${test.slug}`}
      prefetch={false}
      className="group rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:shadow-xs p-5 flex flex-col justify-between gap-4 transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="px-2 py-0.5 rounded-md bg-muted text-muted-foreground font-medium">
            {test.categoryNameEn}
          </span>
          {test.fastingRequired ? (
            <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-semibold">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Fasting Required
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              No Fasting
            </span>
          )}
        </div>

        <h3 className="font-heading text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
          {test.nameEn}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {test.indicationEn}
        </p>
      </div>

      <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-2 text-xs">
        <div>
          <span className="text-xs text-muted-foreground block">Regular Rate (Feni)</span>
          <span className="font-mono font-bold text-foreground">
            {test.regularPriceEn}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 font-bold text-xs">
          10-30% Member Discount
        </span>
      </div>
    </Link>
  );
}

/**
 * Interactive diagnostic test directory for `/en/tests` supporting `?search=` & `?q=` URL queries,
 * category filters, fasting filter, and bilingual/transliterated matching.
 */
export function EnTestsDirectory({ tests, categories }: EnTestsDirectoryProps) {
  const searchParams = useSearchParams();
  const urlSearchQuery = (searchParams?.get("search") || searchParams?.get("q") || "").trim();

  const {
    searchQuery,
    setSearchQuery,
    clearSearch,
    deferredSearchQuery,
    updateUrlParams,
  } = useDirectoryFilters({
    initialVisibleCount: tests.length,
    pageSize: tests.length,
    initialSearchQuery: urlSearchQuery,
  });

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [onlyFasting, setOnlyFasting] = useState(false);

  const indexedTests = useMemo(
    () => tests.map((test) => ({ test, searchIndex: buildTestSearchIndex(test) })),
    [tests]
  );

  const filteredTests = useMemo(() => {
    const trimmed = deferredSearchQuery.trim();
    const matched: Array<{ test: EnDiagnosticTestCardItem; score: number }> = [];

    for (const { test, searchIndex } of indexedTests) {
      if (activeCategory !== "all" && test.category !== activeCategory) {
        continue;
      }
      if (onlyFasting && !test.fastingRequired) {
        continue;
      }
      if (!trimmed) {
        matched.push({ test, score: 1 });
        continue;
      }

      const score = scoreBilingualSearch(searchIndex, trimmed);
      if (score > 0) {
        matched.push({ test, score });
      }
    }

    if (trimmed) {
      matched.sort((a, b) => b.score - a.score);
    }

    return matched.map((entry) => entry.test);
  }, [indexedTests, deferredSearchQuery, activeCategory, onlyFasting]);

  useDirectorySearchTelemetry({
    directory: "test",
    locale: "en",
    query: deferredSearchQuery,
    resultCount: filteredTests.length,
  });

  const handleClearSearch = useCallback(() => {
    clearSearch();
    if (urlSearchQuery) {
      updateUrlParams({ search: null, q: null });
    }
  }, [clearSearch, urlSearchQuery, updateUrlParams]);

  const handleResetAll = useCallback(() => {
    setActiveCategory("all");
    setOnlyFasting(false);
    handleClearSearch();
  }, [handleClearSearch]);

  const hasActiveFilters =
    searchQuery.trim() !== "" || activeCategory !== "all" || onlyFasting;

  return (
    <div className="space-y-8">
      <div aria-live="polite" role="status" aria-atomic="true" className="sr-only">
        {`${filteredTests.length} diagnostic tests shown`}
      </div>

      {/* Search & Filter Control Box */}
      <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs space-y-4">
        <div className="relative">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search diagnostic lab tests"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search diagnostic tests (e.g. CBC, Thyroid TSH, HbA1c, Lipid Profile, MRI, Ultrasound)..."
            className="pl-10 pr-10 py-2.5 h-11 text-sm rounded-xl border-border/80 bg-background focus-visible:ring-primary/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Category & Prep Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              activeCategory === "all"
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border/80 bg-background hover:border-primary/40 hover:text-primary text-foreground"
            }`}
          >
            All Categories ({tests.length})
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={activeCategory === cat.id}
              onClick={() =>
                setActiveCategory((prev) => (prev === cat.id ? "all" : cat.id))
              }
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border/80 bg-background hover:border-primary/40 hover:text-primary text-foreground"
              }`}
            >
              {cat.labelEn}
            </button>
          ))}

          <button
            type="button"
            aria-pressed={onlyFasting}
            onClick={() => setOnlyFasting((prev) => !prev)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
              onlyFasting
                ? "bg-amber-600 text-white border-amber-600"
                : "border-border/80 bg-background hover:border-amber-500/40 text-foreground"
            }`}
          >
            Fasting Only
          </button>

          {hasActiveFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleResetAll}
              className="h-8 px-2.5 text-xs text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Filtered View vs Full Categorized View */}
      {hasActiveFilters ? (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5">
            <h2 className="font-heading text-lg sm:text-xl font-bold text-foreground">
              {searchQuery.trim()
                ? `Search Results for "${searchQuery.trim()}"`
                : "Filtered Diagnostic Tests"}
            </h2>
            <span className="text-xs font-medium text-muted-foreground">
              {filteredTests.length} {filteredTests.length === 1 ? "test" : "tests"} found
            </span>
          </div>

          {filteredTests.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTests.map((test) => (
                <EnTestCard key={test.id} test={test} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border/80 bg-card p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-foreground">
                No diagnostic tests matched your search query.
              </p>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                Try searching by short test code (CBC, TSH, HbA1c, ECG, MRI) or reset active filters to browse all {tests.length} tests.
              </p>
              <Button type="button" variant="outline" size="sm" onClick={handleResetAll}>
                <RotateCcw className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                Reset Search &amp; Filters
              </Button>
            </div>
          )}
        </section>
      ) : (
        <div className="space-y-10">
          {categories.map((cat) => {
            const catTests = tests.filter((t) => t.category === cat.id);
            if (catTests.length === 0) return null;

            return (
              <section key={cat.id} id={`cat-${cat.id}`} className="scroll-mt-24 space-y-4">
                <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                    {cat.labelEn}
                  </h2>
                  <span className="text-xs font-medium text-muted-foreground">
                    {catTests.length} tests
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {catTests.map((test) => (
                    <EnTestCard key={test.id} test={test} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
