"use client";

import { useState, useEffect, useMemo, useDeferredValue } from "react";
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

interface PartnerDirectoryProps {
  partners?: Partner[];
  limit?: number;
  mobileLimit?: number;
  showFilters?: boolean;
  initialCategory?: string;
  isCategoryPage?: boolean;
}

export default function PartnerDirectory({
  partners: initialPartners,
  limit,
  mobileLimit,
  showFilters = true,
  initialCategory = "all",
  isCategoryPage = false,
}: PartnerDirectoryProps) {
  const router = useRouter();
  const hasInitialData = Boolean(initialPartners && initialPartners.length > 0);
  const [partners, setPartners] = useState<Partner[]>(initialPartners ?? []);
  const [loading, setLoading] = useState(!hasInitialData);
  const [prevInitialPartners, setPrevInitialPartners] = useState(initialPartners);
  const [searchQuery, setSearchQuery] = useState("");
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || "all");
  const [selectedUpazila, setSelectedUpazila] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState(18);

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

  // Update browser URL query params without full page reload
  const updateUrlParams = (cat: string, upz: string) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (cat && cat !== "all") url.searchParams.set("category", cat);
    else url.searchParams.delete("category");
    if (upz && upz !== "all") url.searchParams.set("upazila", upz);
    else url.searchParams.delete("upazila");
    window.history.replaceState(null, "", `${url.pathname}${url.search}`);
  };

  const handleCategoryChange = (cat: string) => {
    if (isCategoryPage) {
      if (cat === "all") {
        router.push("/partner-hospitals");
      } else if (cat !== selectedCategory) {
        router.push(`/partner-hospitals/category/${cat}`);
      }
      return;
    }
    setSelectedCategory(cat);
    setVisibleCount(18);
    updateUrlParams(cat, selectedUpazila);
  };

  const handleUpazilaChange = (upz: string) => {
    setSelectedUpazila(upz);
    setVisibleCount(18);
    updateUrlParams(selectedCategory, upz);
  };

  const handleResetFilters = () => {
    if (isCategoryPage) {
      router.push("/partner-hospitals");
      return;
    }
    setSelectedCategory("all");
    setSelectedUpazila("all");
    setSearchQuery("");
    setVisibleCount(18);
    updateUrlParams("all", "all");
  };

  useEffect(() => {
    // If initial partners were already provided from SSR/SSG, skip client-side re-fetch
    // to eliminate redundant network round-trips and speed up Time-to-Interactive.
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

  // Pre-resolve upazila for each partner once
  const partnersWithUpazila = useMemo(() => {
    return partners.map((p) => ({
      ...p,
      resolvedUpazila: p.upazila || detectUpazilaFromText(p.address),
    }));
  }, [partners]);

  // Filter partners by search, category, and upazila
  const filteredPartners = useMemo(() => {
    return partnersWithUpazila.filter((p) => {
      const q = deferredSearchQuery.toLowerCase().trim();
      let matchesSearch = true;

      if (q) {
        const transliteratedName = transliterateBengaliToEnglish(p.name);
        const partnerAliases = PARTNER_HOSPITAL_ALIASES[p.slug || ""] || PARTNER_HOSPITAL_ALIASES[p.id] || "";
        const categoryLabel = p.category === "hospital" ? "hospital হাসপাতাল" : p.category === "diagnostic" ? "diagnostic ডায়াগনস্টিক" : "pharmacy ফার্মেসি";
        const searchableText = `${p.name} ${transliteratedName} ${p.logoText || ""} ${p.slug || ""} ${partnerAliases} ${categoryLabel} ${p.address} ${p.facilities || ""} ${p.departmentDiscounts || ""}`.toLowerCase();
        matchesSearch = searchableText.includes(q);

        if (!matchesSearch) {
          const cleaned = q.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, " ").replace(/\s+/g, " ").trim();
          const tokens = cleaned.split(" ").filter((t) => t.length > 1);
          if (tokens.length > 0) {
            matchesSearch = tokens.every((token) => searchableText.includes(token));
          }
        }
      }

      const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
      const matchesUpazila = selectedUpazila === "all" || p.resolvedUpazila === selectedUpazila;

      return matchesSearch && matchesCategory && matchesUpazila;
    });
  }, [partnersWithUpazila, deferredSearchQuery, selectedCategory, selectedUpazila]);

  // Apply limit or pagination slice
  const displayedPartners = limit ? filteredPartners.slice(0, limit) : filteredPartners.slice(0, visibleCount);

  const categories = [
    { value: "all", label: "সব প্রতিষ্ঠান" },
    { value: "hospital", label: "হাসপাতাল" },
    { value: "diagnostic", label: "ডায়াগনস্টিক সেন্টার" },
    { value: "pharmacy", label: "ফার্মেসি" },
  ];

  return (
    <div className="space-y-6">
      {/* Screen Reader Live Announcement */}
      <div aria-live="polite" role="status" aria-atomic="true" className="sr-only">
        {`${toBanglaNums(filteredPartners.length)}টি পার্টনার প্রতিষ্ঠান পাওয়া গেছে`}
      </div>

      {/* Search and Filters Section */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              aria-label="হাসপাতাল, ল্যাব বা প্রতিষ্ঠানের নাম (বাংলা বা English)..."
              placeholder="হাসপাতাল, ল্যাব বা প্রতিষ্ঠানের নাম (বাংলা বা English)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(18);
              }}
              className="pl-10 pr-10 border-border bg-background text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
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
                <span>উপজেলা</span>
              </span>
              {(selectedUpazila !== "all" || selectedCategory !== "all" || searchQuery) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs text-primary hover:underline font-semibold cursor-pointer"
                >
                  ফিল্টার মুছুন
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
                    <span>{upz.nameBn}</span>
                    {count > 0 && (
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                          isSelected ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {toBanglaNums(count)}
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
            <PartnerCardSkeleton
              key={i}
              className={mobileLimit && i >= mobileLimit ? "hidden sm:flex" : undefined}
            />
          ))}
        </div>
      ) : displayedPartners.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
            {displayedPartners.map((partner, index) => (
              <PartnerCard
                key={partner.id}
                partner={partner}
                className={mobileLimit && index >= mobileLimit ? "hidden sm:flex" : undefined}
              />
            ))}
          </div>

          {/* Load More Button */}
          {!limit && displayedPartners.length < filteredPartners.length && (
            <div className="text-center pt-4">
              <Button
                variant="outline"
                onClick={() => setVisibleCount((prev) => prev + 18)}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold border-border hover:bg-muted cursor-pointer"
              >
                আরও পার্টনার দেখুন ({toBanglaNums(filteredPartners.length - displayedPartners.length)} টি বাকি)
              </Button>
            </div>
          )}
        </div>
      ) : (
        <Card className="p-8 sm:p-12 text-center rounded-2xl border-dashed border-2 border-border/80 bg-muted/10">
          <Hospital className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
          <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white mb-1">
            কোনো পার্টনার পাওয়া যায়নি
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto mb-4">
            আপনার অনুসন্ধানের সাথে মিলে এমন কোনো পার্টনার হাসপাতাল বা ডায়াগনস্টিক পাওয়া যায়নি।
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
              setSelectedUpazila("all");
            }}
            className="rounded-xl cursor-pointer"
          >
            সকল পার্টনার দেখুন
          </Button>
        </Card>
      )}
    </div>
  );
}
