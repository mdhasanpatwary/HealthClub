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
import type { EnMedicineCardItem } from "@/lib/seo/enMedicineSeo";
import type { MedicineGuideItem } from "@/types/medicineGuide";

export interface EnMedicineCategoryOption {
  id: MedicineGuideItem["category"];
  labelEn: string;
}

interface EnMedicinesDirectoryProps {
  medicines: EnMedicineCardItem[];
  categories: EnMedicineCategoryOption[];
  categoryLabels: Record<MedicineGuideItem["category"], string>;
}

const QUICK_EN_MED_CHIPS = [
  { label: "Napa / Paracetamol", query: "paracetamol" },
  { label: "Sergel / Gastric", query: "sergel" },
  { label: "Monas / Asthma", query: "monas" },
  { label: "Allergy / Fexo", query: "fexo" },
  { label: "Azithromycin", query: "azithromycin" },
  { label: "Diabetes", query: "diabetes" },
] as const;

function EnMedicineCard({ med }: { med: EnMedicineCardItem }) {
  return (
    <Link
      href={`/en/medicines/${med.slug}`}
      prefetch={false}
      className="group rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:shadow-xs p-5 flex flex-col justify-between gap-4 transition-all focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <Badge variant="outline" className="text-[10px] font-semibold">
            Pregnancy Cat: {med.pregnancyCategory}
          </Badge>
          <span
            className={`font-semibold ${
              med.prescriptionRequired
                ? "text-amber-700 dark:text-amber-400"
                : "text-emerald-700 dark:text-emerald-400"
            }`}
          >
            {med.prescriptionRequired ? "Rx Required" : "OTC / Advised"}
          </span>
        </div>

        <h3 className="font-heading text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
          {med.genericNameEn}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          <span className="font-semibold text-foreground/80">Brands:</span>{" "}
          {med.brandNamesEn.slice(0, 4).join(", ")}
        </p>
        <p className="text-[11px] text-muted-foreground">{med.therapeuticClassEn}</p>
      </div>

      <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary">
        <span>View Dosage &amp; Safety</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}

export function EnMedicinesDirectory({
  medicines,
  categories,
  categoryLabels,
}: EnMedicinesDirectoryProps) {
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
  const [otcFilter, setOtcFilter] = useState<"all" | "otc" | "rx">("all");

  const indexedMedicines = useMemo(
    () =>
      medicines.map((med) => ({
        med,
        searchIndex: buildBilingualSearchIndex({
          primary: [
            med.genericNameEn,
            med.genericNameBn,
            ...med.brandNamesEn,
            ...med.brandNamesBn,
          ],
          aliases: [
            med.slug.replace(/-/g, " "),
            med.therapeuticClassEn,
            categoryLabels[med.category] || "",
          ],
          secondary: [...med.indicationsBn],
        }),
      })),
    [medicines, categoryLabels]
  );

  const trimmedQuery = deferredSearchQuery.trim();
  const isFiltering =
    Boolean(trimmedQuery) || selectedCategory !== "all" || otcFilter !== "all";

  const { filteredMedicines, allCategoryMatchCount } = useMemo(() => {
    const scoredAll: Array<{ med: EnMedicineCardItem; score: number }> = [];
    for (const entry of indexedMedicines) {
      if (otcFilter === "otc" && entry.med.prescriptionRequired) continue;
      if (otcFilter === "rx" && !entry.med.prescriptionRequired) continue;

      const score = trimmedQuery ? scoreBilingualSearch(entry.searchIndex, trimmedQuery) : 1;
      if (score > 0) {
        scoredAll.push({ med: entry.med, score });
      }
    }

    if (trimmedQuery) {
      scoredAll.sort((a, b) => b.score - a.score);
    }

    const activeMatches =
      selectedCategory === "all"
        ? scoredAll.map((entry) => entry.med)
        : scoredAll
            .filter((entry) => entry.med.category === selectedCategory)
            .map((entry) => entry.med);

    return {
      filteredMedicines: activeMatches,
      allCategoryMatchCount: scoredAll.length,
    };
  }, [indexedMedicines, trimmedQuery, selectedCategory, otcFilter]);

  useDirectorySearchTelemetry({
    directory: "medicine",
    locale: "en",
    query: deferredSearchQuery,
    resultCount: filteredMedicines.length,
  });

  const groupedAll = useMemo(() => {
    const grouped = new Map<MedicineGuideItem["category"], EnMedicineCardItem[]>();
    for (const m of medicines) {
      const existing = grouped.get(m.category) || [];
      existing.push(m);
      grouped.set(m.category, existing);
    }
    return grouped;
  }, [medicines]);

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
    setOtcFilter("all");
    clearSearch();
    updateUrlParams({ search: null, q: null });
    resetPagination();
  }, [clearSearch, resetPagination, updateUrlParams]);

  return (
    <div className="space-y-8">
      {/* Search + Filters */}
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
              placeholder="Search generic or BD brand name (e.g. Napa, Sergel, Seclo, Monas, Azithromycin, নাপা, gastric)..."
              aria-label="Search Bangladesh medicine guide"
              className="pl-10 pr-10 h-11 rounded-xl bg-background/80 border-border/80 text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear medicine search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-muted-foreground font-medium mr-1">Popular medicines:</span>
            {QUICK_EN_MED_CHIPS.map((chip) => (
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
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 font-semibold">
                <Filter className="h-3.5 w-3.5 text-primary" />
                Category &amp; Rx Filter:
              </span>
              {(["all", "otc", "rx"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setOtcFilter(mode)}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                    otcFilter === mode
                      ? "bg-emerald-600 text-white"
                      : "bg-muted/70 text-foreground/80 hover:bg-muted"
                  }`}
                >
                  {mode === "all" ? "All" : mode === "otc" ? "OTC / Advised" : "Rx Required"}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>
                Showing <strong>{filteredMedicines.length}</strong> of{" "}
                <strong>{medicines.length}</strong> generics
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
              All Categories ({medicines.length})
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
        filteredMedicines.length > 0 ? (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-2.5">
              <h2 className="font-heading text-xl font-bold text-foreground">
                {selectedCategory === "all"
                  ? `Matching Medicines (${filteredMedicines.length})`
                  : `${categoryLabels[selectedCategory as MedicineGuideItem["category"]] || selectedCategory} (${filteredMedicines.length})`}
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
              {filteredMedicines.map((med) => (
                <EnMedicineCard key={med.slug} med={med} />
              ))}
            </div>
          </section>
        ) : (
          <div className="rounded-2xl border border-dashed border-border/80 bg-muted/20 p-8 text-center space-y-4">
            <AlertCircle className="h-6 w-6 text-amber-600 mx-auto" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">
                No medicines matched &ldquo;{searchQuery}&rdquo;
                {selectedCategory !== "all" ? " in this category." : "."}
              </p>
              {selectedCategory !== "all" && allCategoryMatchCount > 0 && (
                <p className="text-xs text-muted-foreground">
                  {allCategoryMatchCount} match{allCategoryMatchCount === 1 ? "" : "es"} found across all medicine categories.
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
                  Search All Categories ({allCategoryMatchCount})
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
                    {items.length} generics
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((med) => (
                    <EnMedicineCard key={med.slug} med={med} />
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
