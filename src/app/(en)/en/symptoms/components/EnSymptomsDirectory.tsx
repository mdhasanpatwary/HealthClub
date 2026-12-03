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

const QUICK_EN_CHIPS = [
  { label: "Fever / jor", query: "fever" },
  { label: "Chest pain", query: "chest pain" },
  { label: "Headache / matha betha", query: "headache" },
  { label: "Stomach pain / pet betha", query: "pet betha" },
  { label: "Breathing / asthma", query: "breathing" },
  { label: "Diabetes signs", query: "diabetes" },
] as const;

function EnSymptomCard({ symptom }: { symptom: EnSymptomCardItem }) {
  return (
    <Link
      href={`/en/symptoms/${symptom.slug}`}
      prefetch={false}
      className="group rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:shadow-xs p-5 flex flex-col justify-between gap-3 transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div className="space-y-2">
        <Badge variant="outline" className="text-[10px] font-semibold">
          {symptom.specialtyNameEn}
        </Badge>
        <h3 className="font-heading text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
          {symptom.titleEn}
        </h3>
        {symptom.blufAnswerEn && (
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {symptom.blufAnswerEn}
          </p>
        )}
      </div>
      <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary">
        <span>View Red Flags &amp; Doctor</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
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
    resetPagination,
    updateUrlParams,
  } = useDirectoryFilters({
    initialVisibleCount: 24,
    pageSize: 24,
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
  const isFiltering = Boolean(trimmedQuery) || selectedCategory !== "all";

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

  const groupedAll = useMemo(() => {
    const grouped = new Map<SymptomItem["bodyPartCategory"], EnSymptomCardItem[]>();
    for (const s of symptoms) {
      const existing = grouped.get(s.bodyPartCategory) || [];
      existing.push(s);
      grouped.set(s.bodyPartCategory, existing);
    }
    return grouped;
  }, [symptoms]);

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

  return (
    <div className="space-y-8">
      {/* Search + Body System Filter Box */}
      <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 space-y-4 shadow-2xs">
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
            <span className="text-muted-foreground font-medium mr-1">Common searches:</span>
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
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5 font-semibold">
              <Filter className="h-3.5 w-3.5 text-primary" />
              <span>Filter by Body System:</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>
                Showing <strong>{filteredSymptoms.length}</strong> of{" "}
                <strong>{symptoms.length}</strong> guides
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === "all"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/50"
              }`}
            >
              All Systems ({symptoms.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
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

      {/* Results View */}
      {isFiltering ? (
        filteredSymptoms.length > 0 ? (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5">
              <h2 className="font-heading text-xl font-bold text-foreground">
                {selectedCategory === "all"
                  ? `Matching Symptom Guides (${filteredSymptoms.length})`
                  : `${categoryLabels[selectedCategory as SymptomItem["bodyPartCategory"]] || selectedCategory} (${filteredSymptoms.length})`}
              </h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleResetAll}
                className="rounded-xl text-xs gap-1.5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSymptoms.map((item) => (
                <EnSymptomCard key={item.slug} symptom={item} />
              ))}
            </div>
          </section>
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
        )
      ) : (
        <div className="space-y-10">
          {categories.map((cat) => {
            const items = groupedAll.get(cat.id) || [];
            return (
              <section key={cat.id} id={`cat-${cat.id}`} className="scroll-mt-24 space-y-4">
                <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                    {cat.labelEn}
                  </h2>
                  <span className="text-xs font-medium text-muted-foreground">
                    {items.length} guides
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((item) => (
                    <EnSymptomCard key={item.slug} symptom={item} />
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
