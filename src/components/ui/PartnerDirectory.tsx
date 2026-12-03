"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Hospital, X } from "lucide-react";
import { getPartnersAction } from "@/app/actions/partnerActions";
import { Partner } from "@/services/db";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { toBanglaNums } from "@/lib/utils";
import { PartnerCardSkeleton } from "@/components/ui/skeleton";
import { FENI_UPAZILAS, detectUpazilaFromText } from "@/data/feniLocations";
import PartnerCard from "@/components/ui/PartnerCard";
import { toast } from "sonner";
import { transliterateBengaliToEnglish, PARTNER_HOSPITAL_ALIASES } from "@/lib/transliteration";
import {
  buildBilingualSearchIndex,
  scoreBilingualSearch,
} from "@/lib/search/bilingualSearchMatcher";
import { useDirectoryFilters } from "@/hooks/useDirectoryFilters";
import { trackEvent } from "@/lib/analytics";
import { useDirectorySearchTelemetry } from "@/hooks/useDirectorySearchTelemetry";

interface PartnerDirectoryProps {
  partners?: Partner[];
  limit?: number;
  showFilters?: boolean;
  initialCategory?: string;
  isCategoryPage?: boolean;
  locale?: "bn" | "en";
}

export default function PartnerDirectory({
  partners: initialPartners,
  limit,
  showFilters = true,
  initialCategory = "all",
  isCategoryPage = false,
  locale = "bn",
}: PartnerDirectoryProps) {
  const isEn = locale === "en";
  const formatNum = (val: number) => (isEn ? String(val) : toBanglaNums(val));
  const router = useRouter();
  const hasInitialData = Boolean(initialPartners && initialPartners.length > 0);
  const [partners, setPartners] = useState<Partner[]>(initialPartners ?? []);
  const [loading, setLoading] = useState(!hasInitialData);
  const [prevInitialPartners, setPrevInitialPartners] = useState(initialPartners);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || "all");
  const [selectedUpazila, setSelectedUpazila] = useState<string>("all");

  const {
    searchQuery,
    setSearchQuery,
    clearSearch,
    deferredSearchQuery,
    resetPagination,
    loadMore,
    updateUrlParams,
    getDisplayedItems,
  } = useDirectoryFilters({
    initialVisibleCount: 18,
    pageSize: 18,
    limit,
  });

  if (initialPartners !== prevInitialPartners) {
    setPrevInitialPartners(initialPartners);
    if (initialPartners && initialPartners.length > 0) {
      setPartners(initialPartners);
      setLoading(false);
    } else {
      setLoading(true);
    }
  }

  // Sync with URL query parameters on initial client mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    const upz = params.get("upazila");
    if (cat && ["hospital", "diagnostic", "pharmacy"].includes(cat)) {
      queueMicrotask(() => setSelectedCategory(cat));
    }
    if (upz && upz !== "all") {
      queueMicrotask(() => setSelectedUpazila(upz));
    }
  }, []);

  const basePartnerPath = isEn ? "/en/partner-hospitals" : "/partner-hospitals";

  const handleCategoryChange = (cat: string) => {
    if (isCategoryPage) {
      if (cat === "all") {
        router.push(basePartnerPath);
      } else if (cat !== selectedCategory) {
        router.push(`${basePartnerPath}/category/${cat}`);
      }
      return;
    }
    setSelectedCategory(cat);
    resetPagination();
    updateUrlParams({ category: cat, upazila: selectedUpazila });
  };

  const handleUpazilaChange = (upz: string) => {
    setSelectedUpazila(upz);
    resetPagination();
    updateUrlParams({ category: selectedCategory, upazila: upz });
  };

  const handleResetFilters = () => {
    if (isCategoryPage) {
      router.push(basePartnerPath);
      return;
    }
    setSelectedCategory("all");
    setSelectedUpazila("all");
    clearSearch();
    updateUrlParams({ category: "all", upazila: "all" });
  };

  useEffect(() => {
    if (hasInitialData) return;

    let isMounted = true;
    getPartnersAction()
      .then((data) => {
        if (!isMounted) return;
        if (data && data.length > 0) {
          setPartners(data);
        }
      })
      .catch(() => {
        if (!isMounted) return;
        toast.error("পার্টনার তালিকা লোড করা যায়নি।");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [hasInitialData]);

  // Pre-resolve upazila and bilingual search index for each partner once
  const partnersWithUpazila = useMemo(() => {
    return partners.map((p) => {
      const transliteratedName = transliterateBengaliToEnglish(p.name);
      const partnerAliases = PARTNER_HOSPITAL_ALIASES[p.slug || ""] || PARTNER_HOSPITAL_ALIASES[p.id] || "";
      const categoryLabel =
        p.category === "hospital"
          ? "hospital হাসপাতাল"
          : p.category === "diagnostic"
          ? "diagnostic ডায়াগনস্টিক"
          : "pharmacy ফার্মেসি";

      return {
        ...p,
        resolvedUpazila: p.upazila || detectUpazilaFromText(p.address),
        searchIndex: buildBilingualSearchIndex({
          primary: [p.name, transliteratedName, p.logoText || ""],
          aliases: [p.slug || "", partnerAliases, categoryLabel],
          secondary: [p.address, p.facilities || "", p.departmentDiscounts || ""],
        }),
      };
    });
  }, [partners]);

  // Filter partners by unified bilingual/Banglish matcher, category, and upazila
  const filteredPartners = useMemo(() => {
    const q = deferredSearchQuery.trim();
    const matched: Array<{ partner: (typeof partnersWithUpazila)[number]; score: number }> = [];

    for (const p of partnersWithUpazila) {
      if (selectedCategory !== "all" && p.category !== selectedCategory) continue;
      if (selectedUpazila !== "all" && p.resolvedUpazila !== selectedUpazila) continue;

      if (!q) {
        matched.push({ partner: p, score: 1 });
        continue;
      }

      const score = scoreBilingualSearch(p.searchIndex, q);
      if (score > 0) {
        matched.push({ partner: p, score });
      }
    }

    if (q) {
      matched.sort((a, b) => b.score - a.score);
    }

    return matched.map((entry) => entry.partner);
  }, [partnersWithUpazila, deferredSearchQuery, selectedCategory, selectedUpazila]);

  // Apply limit or pagination slice via unified helper
  const displayedPartners = getDisplayedItems(filteredPartners);

  // Telemetry: track debounced hospital and diagnostic search/filter interactions
  useEffect(() => {
    const trimmed = deferredSearchQuery.trim();
    if (trimmed || selectedCategory !== "all" || selectedUpazila !== "all") {
      trackEvent("hospital_search", {
        search_term: trimmed || undefined,
        query: trimmed || undefined,
        category: selectedCategory !== "all" ? selectedCategory : undefined,
        upazila: selectedUpazila !== "all" ? selectedUpazila : undefined,
        result_count: filteredPartners.length,
      });
    }
  }, [deferredSearchQuery, selectedCategory, selectedUpazila, filteredPartners.length]);

  useDirectorySearchTelemetry({
    directory: "partner",
    locale: isEn ? "en" : "bn",
    query: deferredSearchQuery,
    resultCount: filteredPartners.length,
  });

  const categories = isEn
    ? [
        { value: "all", label: "All Facilities" },
        { value: "hospital", label: "Hospitals" },
        { value: "diagnostic", label: "Diagnostic Centers" },
        { value: "pharmacy", label: "Pharmacies" },
      ]
    : [
        { value: "all", label: "সব প্রতিষ্ঠান" },
        { value: "hospital", label: "হাসপাতাল" },
        { value: "diagnostic", label: "ডায়াগনস্টিক সেন্টার" },
        { value: "pharmacy", label: "ফার্মেসি" },
      ];

  return (
    <div className="space-y-6">
      {/* Screen Reader Live Announcement */}
      <div aria-live="polite" role="status" aria-atomic="true" className="sr-only">
        {isEn
          ? `${filteredPartners.length} partner facilities found`
          : `${toBanglaNums(filteredPartners.length)}টি পার্টনার প্রতিষ্ঠান পাওয়া গেছে`}
      </div>

      {/* Search and Filters Section */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              aria-label={
                isEn
                  ? "Search hospital, diagnostic lab or pharmacy..."
                  : "হাসপাতাল, ল্যাব বা প্রতিষ্ঠানের নাম (বাংলা বা English)..."
              }
              placeholder={
                isEn
                  ? "Search hospital, diagnostic lab or pharmacy..."
                  : "হাসপাতাল, ল্যাব বা প্রতিষ্ঠানের নাম (বাংলা বা English)..."
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 border-border bg-background text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label={isEn ? "Clear search" : "অনুসন্ধান মুছুন"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          {showFilters && (
            <div className="flex flex-wrap gap-2 overflow-x-auto pb-1 md:pb-0">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat.value}
                  aria-pressed={selectedCategory === cat.value}
                  onClick={() => handleCategoryChange(cat.value)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    selectedCategory === cat.value
                      ? "bg-primary text-white border-primary shadow-xs"
                      : "bg-background text-muted-foreground border-border hover:bg-muted"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Upazila / Area Pills Bar */}
        {showFilters && (
          <div className="space-y-1.5 pt-1 border-t border-border/50">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-primary" />
                <span>{isEn ? "Upazila / Area" : "উপজেলা"}</span>
              </span>
              {(selectedUpazila !== "all" || selectedCategory !== "all" || searchQuery) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs text-primary hover:underline font-semibold cursor-pointer"
                >
                  {isEn ? "Reset Filters" : "ফিল্টার মুছুন"}
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none sm:flex-wrap">
              {FENI_UPAZILAS.map((upz) => {
                const isSelected = selectedUpazila === upz.id;
                const count =
                  upz.id === "all"
                    ? partnersWithUpazila.length
                    : partnersWithUpazila.filter((p) => p.resolvedUpazila === upz.id).length;

                return (
                  <button
                    key={upz.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleUpazilaChange(upz.id)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? "bg-secondary text-white border-secondary shadow-2xs"
                        : "bg-background text-muted-foreground border-border/80 hover:bg-muted"
                    }`}
                  >
                    <span>{isEn ? upz.nameEn : upz.nameBn}</span>
                    {count > 0 && (
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                          isSelected ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {formatNum(count)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Directory Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {Array.from({ length: limit || 6 }).map((_, i) => (
            <PartnerCardSkeleton key={i} />
          ))}
        </div>
      ) : displayedPartners.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {displayedPartners.map((partner) => (
              <PartnerCard
                key={partner.id}
                partner={partner}
                locale={locale}
              />
            ))}
          </div>

          {/* Load More Button */}
          {!limit && displayedPartners.length < filteredPartners.length && (
            <div className="text-center pt-4">
              <Button
                variant="outline"
                onClick={loadMore}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold border-border hover:bg-muted cursor-pointer"
              >
                {isEn
                  ? `Load More Partners (${filteredPartners.length - displayedPartners.length} remaining)`
                  : `আরও পার্টনার দেখুন (${toBanglaNums(filteredPartners.length - displayedPartners.length)} টি বাকি)`}
              </Button>
            </div>
          )}
        </div>
      ) : (
        <Card className="p-8 sm:p-12 text-center rounded-2xl border-dashed border-2 border-border/80 bg-muted/10">
          <Hospital className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
          <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white mb-1">
            {isEn ? "No Partner Found" : "কোনো পার্টনার পাওয়া যায়নি"}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto mb-4">
            {isEn
              ? "No partner hospital or diagnostic center matched your search criteria."
              : "আপনার অনুসন্ধানের সাথে মিলে এমন কোনো পার্টনার হাসপাতাল বা ডায়াগনস্টিক পাওয়া যায়নি।"}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetFilters}
            className="rounded-xl cursor-pointer"
          >
            {isEn ? "View All Partners" : "সকল পার্টনার দেখুন"}
          </Button>
        </Card>
      )}
    </div>
  );
}
