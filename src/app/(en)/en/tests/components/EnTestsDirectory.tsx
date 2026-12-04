"use client";

import { useState, useMemo, useCallback, useDeferredValue } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  X,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  RotateCcw,
  Clock,
  Flame,
  Layers,
  Calculator,
  BookOpen,
  Stethoscope,
  Building2,
  ArrowRight,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useDirectorySearchTelemetry } from "@/hooks/useDirectorySearchTelemetry";
import {
  buildBilingualSearchIndex,
  scoreBilingualSearch,
} from "@/lib/search/bilingualSearchMatcher";
import type { DiagnosticTestCategory } from "@/data/diagnosticTestsCatalog";
import type { EnDiagnosticTestCardItem } from "@/lib/seo/enTestReportSeo";
import { resolveCanonicalEnDepartmentSlug } from "@/lib/seo/enCrossLinkMesh";

export interface EnTestCategoryOption {
  id: DiagnosticTestCategory;
  labelEn: string;
}

interface EnTestsDirectoryProps {
  tests: EnDiagnosticTestCardItem[];
  categories: EnTestCategoryOption[];
}

const INITIAL_VISIBLE_TESTS = 18;

function buildTestSearchIndex(test: EnDiagnosticTestCardItem) {
  return buildBilingualSearchIndex({
    primary: [test.nameEn, test.nameBn],
    aliases: [test.slug.replace(/-/g, " "), ...test.aliases],
    secondary: [test.categoryNameEn, test.indicationEn, test.preparationEn],
  });
}

function EnTestCard({ test }: { test: EnDiagnosticTestCardItem }) {
  const deptSlug = resolveCanonicalEnDepartmentSlug(test.relevantDepartmentSlug);

  return (
    <article
      id={`test-${test.slug}`}
      className="group rounded-2xl border border-border/70 bg-card hover:border-primary/50 transition-all duration-200 shadow-2xs hover:shadow-md p-4 sm:p-5 flex flex-col justify-between space-y-4"
    >
      {/* Header Badges & Popular Indicator */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-primary/10 text-primary border border-primary/20">
              {test.categoryNameEn}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {test.popular && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                <Sparkles className="h-3 w-3" />
                <span>Popular Test</span>
              </span>
            )}
          </div>
        </div>

        {/* Test Name */}
        <div>
          <Link href={`/en/tests/${test.slug}`} prefetch={false} className="block group/title">
            <h3 className="text-base sm:text-lg font-bold text-foreground group-hover/title:text-primary transition-colors leading-snug">
              {test.nameEn}
            </h3>
          </Link>
          <p className="text-xs text-muted-foreground font-mono mt-0.5">
            {test.nameBn}
          </p>
        </div>
      </div>

      {/* Clinical Indication */}
      <div className="text-xs text-muted-foreground leading-relaxed space-y-1">
        <span className="font-semibold text-foreground">Clinical Purpose:</span>
        <p>{test.indicationEn}</p>
      </div>

      {/* Patient Preparation Callout */}
      <div
        className={`rounded-xl p-3 border text-xs space-y-1.5 ${
          test.fastingRequired
            ? "border-amber-500/30 bg-amber-500/5 dark:bg-amber-950/20 text-foreground"
            : "border-emerald-500/25 bg-emerald-500/5 dark:bg-emerald-950/20 text-foreground"
        }`}
      >
        <div className="flex items-center gap-1.5 font-bold">
          {test.fastingRequired ? (
            <>
              <AlertCircle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span className="text-amber-700 dark:text-amber-400">
                Preparation: Fasting Required
              </span>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="text-emerald-700 dark:text-emerald-400">
                Preparation: Standard (No Fasting)
              </span>
            </>
          )}
        </div>
        <p className="text-[11px] text-muted-foreground leading-normal">
          {test.preparationEn}
        </p>
      </div>

      {/* Pricing & Benefit Section */}
      <div className="pt-2 border-t border-border/60 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Regular Rate (Feni Sadar):</span>
          <span className="font-bold text-foreground font-mono text-sm">
            {test.regularPriceEn}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Health Club Benefit:</span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 shadow-2xs">
            10-30% Member Discount
          </span>
        </div>

        <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-0.5">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3 text-primary" />
            <span>Same-Day / 24h Report</span>
          </span>
          <span className="truncate max-w-[150px]">Feni Sadar Partner Labs</span>
        </div>
      </div>

      {/* Direct Linking & Actions */}
      <div className="space-y-2 pt-1">
        <Link
          href={`/en/tests/${test.slug}`}
          prefetch={false}
          className="w-full inline-flex items-center justify-between px-3 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 font-bold text-xs transition-colors group/report"
          title={`${test.nameEn} Normal Range & Report Guide`}
        >
          <span className="inline-flex items-center gap-1.5 truncate">
            <Calculator className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">Normal Range &amp; Report Guide</span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 group-hover/report:translate-x-0.5 transition-transform" />
        </Link>

        {test.guideSlug && (
          <Link
            href={`/blog/${test.guideSlug}`}
            prefetch={false}
            className="w-full inline-flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25 font-bold text-xs transition-colors group/guide"
            title={`Read ${test.nameEn} Interpretation Guide`}
          >
            <span className="inline-flex items-center gap-1.5 truncate">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="truncate">Read Interpretation Guide</span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 group-hover/guide:translate-x-0.5 transition-transform" />
          </Link>
        )}

        <div className="grid grid-cols-2 gap-2 text-xs">
          <Link
            href={`/en/consultants/department/${deptSlug}`}
            prefetch={false}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary font-bold transition-colors text-center"
          >
            <Stethoscope className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Consult Specialist</span>
          </Link>

          <Link
            href="/en/partner-hospitals"
            prefetch={false}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl border border-border/80 hover:bg-muted text-foreground font-semibold transition-colors text-center"
          >
            <Building2 className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <span className="truncate">Partner Labs</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

/**
 * Interactive diagnostic test directory for `/en/tests` matching the `(bn)` TestDirectory layout:
 * search bar, category pills, quick attribute toggles, and a 3-column card grid with pagination.
 */
export function EnTestsDirectory({ tests, categories }: EnTestsDirectoryProps) {
  const searchParams = useSearchParams();
  const urlSearchQuery = (searchParams?.get("search") || searchParams?.get("q") || "").trim();

  const [searchQuery, setSearchQuery] = useState(urlSearchQuery);
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [activeCategory, setActiveCategory] = useState("all");
  const [onlyFasting, setOnlyFasting] = useState(false);
  const [onlyPopular, setOnlyPopular] = useState(false);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_TESTS);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: tests.length };
    for (const t of tests) {
      counts[t.category] = (counts[t.category] || 0) + 1;
    }
    return counts;
  }, [tests]);

  const indexedTests = useMemo(
    () =>
      tests.map((test) => ({
        test,
        searchIndex: buildTestSearchIndex(test),
      })),
    [tests]
  );

  const filteredTests = useMemo(() => {
    const query = deferredSearchQuery.trim();
    const matched: Array<{ test: EnDiagnosticTestCardItem; score: number }> = [];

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
    locale: "en",
    query: deferredSearchQuery,
    resultCount: filteredTests.length,
  });

  const handleResetFilters = useCallback(() => {
    setSearchQuery("");
    setActiveCategory("all");
    setOnlyFasting(false);
    setOnlyPopular(false);
    setVisibleCount(INITIAL_VISIBLE_TESTS);
  }, [setSearchQuery, setActiveCategory, setOnlyFasting]);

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
              onClick={() => setSearchQuery("")}
              aria-label="Clear search query"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 rounded-md cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Category Pills Filter */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Layers className="h-3.5 w-3.5 text-primary" />
            <span>Filter by Category:</span>
          </div>

          <div
            role="tablist"
            aria-label="Diagnostic test categories"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCategory === "all"
                  ? "bg-primary text-primary-foreground shadow-xs scale-102"
                  : "bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/60"
              }`}
            >
              <span>All Tests</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  activeCategory === "all"
                    ? "bg-white/20 text-white"
                    : "bg-background/80 text-foreground"
                }`}
              >
                {categoryCounts.all || 0}
              </span>
            </button>

            {categories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(isSelected ? "all" : cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-xs scale-102"
                      : "bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/60"
                  }`}
                >
                  <span>{cat.labelEn}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-background/80 text-foreground"
                    }`}
                  >
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Attribute Toggles */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-border/50 text-xs">
          <span className="text-muted-foreground font-semibold">
            Quick Filters:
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
            <span>Popular Tests</span>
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
            <span>Fasting Required</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors ml-auto cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Result Counter */}
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>
              Showing <strong className="text-foreground">{filteredTests.length}</strong> of{" "}
              <strong>{tests.length}</strong> diagnostic tests
            </span>
          </div>
        </div>
      </div>

      {/* Test Cards Grid */}
      {filteredTests.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {displayedTests.map((test) => (
              <EnTestCard key={test.id} test={test} />
            ))}
          </div>

          {filteredTests.length > displayedTests.length && (
            <div className="flex flex-col items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + INITIAL_VISIBLE_TESTS)}
                className="inline-flex items-center gap-2 rounded-2xl border border-primary/30 bg-card px-6 py-2.5 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground transition-colors shadow-2xs cursor-pointer"
              >
                Show More Tests ({filteredTests.length - displayedTests.length} remaining)
              </button>
              <p className="text-xs text-muted-foreground">
                Showing {displayedTests.length} of {filteredTests.length} tests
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
            No Diagnostic Tests Found
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            Try searching by short test code (CBC, TSH, HbA1c, ECG, MRI) or reset your active filters to browse all {tests.length} tests.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary/90 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Show All Tests</span>
          </button>
        </div>
      )}
    </div>
  );
}
