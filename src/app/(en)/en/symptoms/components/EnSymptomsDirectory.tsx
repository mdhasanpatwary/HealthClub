"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  X,
  RotateCcw,
  ArrowRight,
  Sparkles,
  Filter,
  AlertCircle,
  ChevronDown,
  Stethoscope,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDirectoryFilters } from "@/hooks/useDirectoryFilters";
import { useDirectorySearchTelemetry } from "@/hooks/useDirectorySearchTelemetry";
import {
  buildBilingualSearchIndex,
  scoreBilingualSearch,
} from "@/lib/search/bilingualSearchMatcher";
import type { EnSymptomCardItem } from "@/lib/seo/enSymptomSeo";
import type { SymptomItem } from "@/data/symptoms/types";

export interface EnSymptomCategoryOption {
  id: SymptomItem["bodyPartCategory"];
  labelEn: string;
}

interface EnSymptomsDirectoryProps {
  symptoms: EnSymptomCardItem[];
  categories: EnSymptomCategoryOption[];
  categoryLabels: Record<SymptomItem["bodyPartCategory"], string>;
}

const PAGE_SIZE = 15;

const QUICK_EN_CHIPS = [
  { label: "Fever / jor", query: "fever" },
  { label: "Chest pain", query: "chest pain" },
  { label: "Headache / matha betha", query: "headache" },
  { label: "Stomach pain / pet betha", query: "pet betha" },
  { label: "Breathing / asthma", query: "breathing" },
  { label: "Diabetes signs", query: "diabetes" },
] as const;

function EnSymptomCard({
  symptom,
  bodyPartLabel,
}: {
  symptom: EnSymptomCardItem;
  bodyPartLabel: string;
}) {
  return (
    <article className="group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-2xs hover:shadow-md hover:border-primary/40 transition-all duration-200">
      <Link
        href={`/en/symptoms/${symptom.slug}`}
        prefetch={false}
        className="absolute inset-0 z-0 rounded-2xl focus:outline-hidden focus:ring-2 focus:ring-primary/40"
        aria-label={`${symptom.titleEn} - View Red Flags & Specialist`}
        tabIndex={-1}
      />

      <div className="relative z-10 space-y-3 pointer-events-auto">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge
            variant="outline"
            className="bg-primary/10 text-primary border-primary/20 text-[11px] font-semibold px-2 py-0.5"
          >
            {bodyPartLabel}
          </Badge>
        </div>

        <h3 className="text-base font-bold tracking-tight text-foreground group-hover:text-primary transition-colors leading-snug">
          <Link
            href={`/en/symptoms/${symptom.slug}`}
            prefetch={false}
            className="hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
          >
            {symptom.titleEn}
          </Link>
        </h3>

        {symptom.blufAnswerEn && (
          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {symptom.blufAnswerEn}
          </p>
        )}

        <div className="pt-0.5 flex items-center gap-1.5 text-xs text-primary font-semibold">
          <Stethoscope className="h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-1">{symptom.specialtyNameEn}</span>
        </div>
      </div>

      <div className="relative z-10 pt-3 mt-3 border-t border-border/60 flex items-center justify-between gap-2 text-xs">
        <Link
          href={`/en/symptoms/${symptom.slug}`}
          prefetch={false}
          className="inline-flex items-center gap-1 font-bold text-primary hover:text-primary/80 group-hover:translate-x-0.5 transition-all py-0.5"
        >
          <span>View Red Flags &amp; Doctor</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}

export function EnSymptomsDirectory({
  symptoms,
  categories,
  categoryLabels,
}: EnSymptomsDirectoryProps) {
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

  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const indexedSymptoms = useMemo(
    () =>
      symptoms.map((item) => ({
        item,
        searchIndex: buildBilingualSearchIndex({
          primary: [item.titleEn, item.titleBn, item.popularQueryBn],
          aliases: item.queryAliases || [],
          secondary: [
            item.specialtyNameEn,
            categoryLabels[item.bodyPartCategory] || "",
            item.slug.replace(/-/g, " "),
          ],
        }),
      })),
    [symptoms, categoryLabels]
  );

  const trimmedQuery = deferredSearchQuery.trim();

  const { filteredSymptoms, allCategoryMatchCount } = useMemo(() => {
    const scoredAll: Array<{ item: EnSymptomCardItem; score: number }> = [];
    for (const entry of indexedSymptoms) {
      const score = trimmedQuery ? scoreBilingualSearch(entry.searchIndex, trimmedQuery) : 1;
      if (score > 0) {
        scoredAll.push({ item: entry.item, score });
      }
    }

    if (trimmedQuery) {
      scoredAll.sort((a, b) => b.score - a.score);
    }

    const activeMatches =
      selectedCategory === "all"
        ? scoredAll.map((entry) => entry.item)
        : scoredAll
            .filter((entry) => entry.item.bodyPartCategory === selectedCategory)
            .map((entry) => entry.item);

    return {
      filteredSymptoms: activeMatches,
      allCategoryMatchCount: scoredAll.length,
    };
  }, [indexedSymptoms, trimmedQuery, selectedCategory]);

  useDirectorySearchTelemetry({
    directory: "symptom",
    locale: "en",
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
      setSelectedCategory(catId);
      resetPagination();
    },
    [resetPagination]
  );

  const handleResetAll = useCallback(() => {
    setSelectedCategory("all");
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
      {/* Search + Body System Filter Box (matches SymptomNavigator) */}
      <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5 shadow-2xs space-y-4">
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
              placeholder="Search symptoms in English, Bangla, or Banglish (e.g., fever, jor, জ্বর, chest pain, buke betha)..."
              aria-label="Search clinical symptoms"
              className="pl-10 pr-10 h-11 rounded-xl bg-background/80 border-border/80 text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear symptom search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-muted-foreground font-medium mr-1">Popular searches:</span>
            {QUICK_EN_CHIPS.map((chip) => (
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
              <span>Filter by Body System or Category:</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>
                Showing <strong>{Math.min(effectiveVisibleCount, filteredSymptoms.length)}</strong> of{" "}
                <strong>{filteredSymptoms.length}</strong> symptoms
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === "all"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/50"
              }`}
            >
              All Systems
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/50"
                }`}
              >
                {cat.labelEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Symptoms Grid (matches SymptomNavigator 15-per-page flat grid) */}
      {visibleSymptoms.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {visibleSymptoms.map((item) => (
              <EnSymptomCard
                key={item.slug}
                symptom={item}
                bodyPartLabel={categoryLabels[item.bodyPartCategory] || "Clinical Symptoms"}
              />
            ))}
          </div>

          {!trimmedQuery && !showAll && remainingCount > 0 && (
            <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5 text-center flex flex-col sm:flex-row items-center justify-center gap-3 shadow-2xs">
              <Button
                type="button"
                onClick={loadMore}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:bg-primary/90 transition-all shadow-xs"
              >
                <ChevronDown className="h-4 w-4" />
                <span>Show 15 More Symptoms ({remainingCount} remaining)</span>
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
                <span>Show All</span>
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border/80 bg-muted/20 p-8 text-center space-y-4">
          <AlertCircle className="h-6 w-6 text-amber-600 mx-auto" />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">
              No matching symptoms found for &ldquo;{searchQuery}&rdquo;
              {selectedCategory !== "all" ? " in this body system." : "."}
            </p>
            {selectedCategory !== "all" && allCategoryMatchCount > 0 && (
              <p className="text-xs text-muted-foreground">
                {allCategoryMatchCount} match{allCategoryMatchCount === 1 ? "" : "es"} found across other body systems.
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {selectedCategory !== "all" && allCategoryMatchCount > 0 && (
              <Button
                type="button"
                size="sm"
                onClick={() => handleCategoryChange("all")}
                className="rounded-xl text-xs font-bold"
              >
                Search All Systems ({allCategoryMatchCount})
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleResetAll}
              className="rounded-xl text-xs gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
