"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  X,
  Stethoscope,
  MapPin,
  Clock,
  PhoneCall,
  RotateCcw,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useDirectoryFilters } from "@/hooks/useDirectoryFilters";
import { useDirectorySearchTelemetry } from "@/hooks/useDirectorySearchTelemetry";
import {
  buildBilingualSearchIndex,
  scoreBilingualSearch,
} from "@/lib/search/bilingualSearchMatcher";
import type { EnDoctorCardItem } from "@/lib/seo/enConsultantsSeo";

export interface EnDepartmentOption {
  id: string;
  labelEn: string;
  slug: string;
}

interface EnDoctorsDirectoryProps {
  doctors: EnDoctorCardItem[];
  departments: EnDepartmentOption[];
  hideDepartmentFilter?: boolean;
}

export function EnDoctorCard({ doc }: { doc: EnDoctorCardItem }) {
  const cleanPhone = doc.serialPhone.split(/[,/|]+/)[0]?.trim() || "";
  const profileUrl = `/en/consultants/${encodeURIComponent(doc.slug)}`;

  return (
    <article className="h-full flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card hover:border-primary/50 hover:shadow-md transition-all duration-200 group">
      <div className="p-4 sm:p-5 pb-3 space-y-3 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <Link
              href={`/en/consultants/department/${doc.department}`}
              prefetch={false}
              className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold hover:bg-primary/20 transition-colors"
            >
              {doc.departmentNameEn}
            </Link>
            {doc.isPartnerChamber && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 font-bold text-[11px]">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                Partner Lab 10-30% Off
              </span>
            )}
          </div>

          <div>
            <h3 className="font-heading text-base font-bold text-secondary dark:text-white group-hover:text-primary transition-colors leading-snug">
              <Link href={profileUrl} prefetch={false}>
                {doc.nameEn}
              </Link>
            </h3>
            <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{doc.designationEn}</p>
          </div>
        </div>

        <div className="rounded-xl border border-border/60 bg-muted/30 dark:bg-muted/15 p-2.5 space-y-1.5 text-xs text-muted-foreground">
          <div className="flex items-start gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <span className="line-clamp-2">
              <strong className="text-foreground">{doc.chamberNameEn}</strong>
              {doc.chamberAddressEn ? ` — ${doc.chamberAddressEn}` : ""}
            </span>
          </div>
          <div className="flex items-start gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <span className="line-clamp-1">
              {doc.visitingDaysEn} • {doc.visitingHoursEn}
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 py-3 bg-muted/20 dark:bg-slate-900/50 border-t border-border/60 flex items-center justify-between gap-2 text-xs">
        {cleanPhone ? (
          <a
            href={`tel:${cleanPhone.replace(/[^0-9+]/g, "")}`}
            className="inline-flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{cleanPhone}</span>
          </a>
        ) : (
          <span className="text-muted-foreground inline-flex items-center gap-1">
            <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Feni Sadar</span>
          </span>
        )}
        <Link
          href={profileUrl}
          prefetch={false}
          className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
        >
          <span>Full Profile</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function EnDoctorsDirectory({
  doctors,
  departments,
  hideDepartmentFilter = false,
}: EnDoctorsDirectoryProps) {
  const searchParams = useSearchParams();
  const urlSearchQuery = (searchParams?.get("search") || searchParams?.get("q") || "").trim();

  const {
    searchQuery,
    setSearchQuery,
    clearSearch,
    deferredSearchQuery,
    loadMore,
    resetPagination,
    updateUrlParams,
    getDisplayedItems,
  } = useDirectoryFilters({
    initialVisibleCount: 18,
    pageSize: 18,
    initialSearchQuery: urlSearchQuery,
  });

  const [selectedDept, setSelectedDept] = useState<string>("all");

  const indexedDoctors = useMemo(
    () =>
      doctors.map((doc) => ({
        doc,
        searchIndex: buildBilingualSearchIndex({
          primary: [doc.nameEn, doc.nameBn],
          aliases: [doc.slug.replace(/-/g, " "), doc.departmentNameEn, doc.department],
          secondary: [
            doc.designationEn,
            doc.chamberNameEn,
            doc.chamberAddressEn,
            doc.visitingDaysEn,
          ],
        }),
      })),
    [doctors]
  );

  const filteredDoctors = useMemo(() => {
    const q = deferredSearchQuery.trim();
    const matched: Array<{ doc: EnDoctorCardItem; score: number }> = [];

    for (const { doc, searchIndex } of indexedDoctors) {
      if (!hideDepartmentFilter && selectedDept !== "all" && doc.department !== selectedDept) {
        continue;
      }
      if (!q) {
        matched.push({ doc, score: 1 });
        continue;
      }
      const score = scoreBilingualSearch(searchIndex, q);
      if (score > 0) {
        matched.push({ doc, score });
      }
    }

    if (q) {
      matched.sort((a, b) => b.score - a.score);
    }

    return matched.map((entry) => entry.doc);
  }, [indexedDoctors, deferredSearchQuery, selectedDept, hideDepartmentFilter]);

  const handleClear = useCallback(() => {
    clearSearch();
    if (urlSearchQuery) {
      updateUrlParams({ search: null, q: null });
    }
  }, [clearSearch, urlSearchQuery, updateUrlParams]);

  const handleReset = useCallback(() => {
    setSelectedDept("all");
    resetPagination();
    handleClear();
  }, [handleClear, resetPagination]);

  const displayedDoctors = getDisplayedItems(filteredDoctors);

  useDirectorySearchTelemetry({
    directory: "doctor",
    locale: "en",
    query: deferredSearchQuery,
    resultCount: filteredDoctors.length,
  });
  const hasFilters = searchQuery.trim() !== "" || (!hideDepartmentFilter && selectedDept !== "all");

  return (
    <div className="space-y-6">
      <div aria-live="polite" role="status" aria-atomic="true" className="sr-only">
        {`${filteredDoctors.length} specialists found`}
      </div>

      {/* Search & Specialty Filter Box */}
      <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs space-y-4">
        <div className="relative">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            aria-label="Search specialist doctors in Feni"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by doctor name, specialty (Cardiology, Gynecology, Medicine), or hospital chamber..."
            className="pl-10 pr-10 py-2.5 h-11 text-sm rounded-xl border-border/80 bg-background focus-visible:ring-primary/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear doctor search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {!hideDepartmentFilter && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={selectedDept === "all"}
              onClick={() => {
                setSelectedDept("all");
                resetPagination();
              }}
              className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                selectedDept === "all"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border/80 bg-background hover:border-primary/40 hover:text-primary text-foreground"
              }`}
            >
              All Specialties ({doctors.length})
            </button>
            {departments.map((dept) => (
              <button
                key={dept.id}
                type="button"
                aria-pressed={selectedDept === dept.id}
                onClick={() => {
                  setSelectedDept((prev) => (prev === dept.id ? "all" : dept.id));
                  resetPagination();
                }}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  selectedDept === dept.id
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border/80 bg-background hover:border-primary/40 hover:text-primary text-foreground"
                }`}
              >
                {dept.labelEn}
              </button>
            ))}
            {hasFilters && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="h-8 px-2.5 text-xs text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
                Reset
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Showing <strong className="text-foreground">{displayedDoctors.length}</strong> of{" "}
          <strong className="text-foreground">{filteredDoctors.length}</strong> specialists
        </span>
      </div>

      {displayedDoctors.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayedDoctors.map((doc) => (
              <EnDoctorCard key={doc.id} doc={doc} />
            ))}
          </div>

          {displayedDoctors.length < filteredDoctors.length && (
            <div className="text-center pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={loadMore}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold"
              >
                Load More Specialists ({filteredDoctors.length - displayedDoctors.length} remaining)
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-border/80 bg-card p-8 text-center space-y-3">
          <p className="text-sm font-semibold text-foreground">
            No specialists matched your current search or filter.
          </p>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Try searching by department name (Medicine, Cardiology, Pediatrics, Orthopedics) or reset filters to browse all {doctors.length} specialists.
          </p>
          <Button type="button" variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
            Reset Search &amp; Filters
          </Button>
        </div>
      )}
    </div>
  );
}
