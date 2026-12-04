"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Link from "next/link";
import { AMBULANCE_TYPES, AmbulanceService } from "@/data/emergencyData";
import { paginateAmbulances, DEFAULT_AMBULANCE_PAGE_SIZE } from "../utils/ambulancePagination";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import { Truck, Search, PlusCircle, Activity, Wind, Snowflake, X, Share2, MessageCircle } from "lucide-react";
import { AmbulanceRegisterDialog } from "./AmbulanceRegisterDialog";
import { AmbulanceCard } from "./AmbulanceCard";
import { toBanglaNums } from "@/lib/utils";
import { toast } from "sonner";
import { SITE_URL } from "@/lib/siteConfig";

interface AmbulanceDirectoryProps {
  ambulances?: AmbulanceService[];
  initialAmbulances?: AmbulanceService[];
  pageSize?: number;
  locale?: "bn" | "en";
}

export function AmbulanceDirectory({
  ambulances: passedAmbulances,
  initialAmbulances,
  pageSize = DEFAULT_AMBULANCE_PAGE_SIZE,
  locale = "bn",
}: AmbulanceDirectoryProps) {
  const isEn = locale === "en";
  const basePath = isEn ? "/en/emergency/ambulances" : "/emergency/ambulances";
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAmbulanceRegisterOpen, setIsAmbulanceRegisterOpen] = useState(false);
  const allAmbulances = useMemo(
    () => passedAmbulances ?? initialAmbulances ?? [],
    [passedAmbulances, initialAmbulances]
  );

  const [ambulanceSearch, setAmbulanceSearch] = useState("");
  const [selectedAmbulanceType, setSelectedAmbulanceType] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  // Sync with URL query parameters on initial client mount & browser popstate
  useEffect(() => {
    if (typeof window === "undefined") return;

    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const hash = window.location.hash;
      const t = params.get("type");
      const q = params.get("search");
      let p = parseInt(params.get("page") || "1", 10);

      if (hash && hash.startsWith("#page-")) {
        const hashPage = parseInt(hash.replace("#page-", ""), 10);
        if (!isNaN(hashPage) && hashPage > 0 && !params.get("page")) {
          p = hashPage;
        }
      }

      if (t) setSelectedAmbulanceType(t);
      if (q) setAmbulanceSearch(q);
      if (p > 0) setCurrentPage(p);

      if (window.location.hash && window.location.hash.startsWith("#page-")) {
        const cleanParams = new URLSearchParams(window.location.search);
        if (p > 1) cleanParams.set("page", String(p));
        if (t && t !== "all") cleanParams.set("type", t);
        if (q && q.trim()) cleanParams.set("search", q.trim());
        const qs = cleanParams.toString();
        window.history.replaceState(null, "", `${basePath}${qs ? `?${qs}` : ""}`);
      }
    };

    queueMicrotask(syncFromUrl);
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [basePath]);

  const paginatedResult = useMemo(() => {
    return paginateAmbulances(allAmbulances, {
      page: currentPage,
      pageSize,
      type: selectedAmbulanceType,
      search: ambulanceSearch,
    });
  }, [allAmbulances, currentPage, pageSize, selectedAmbulanceType, ambulanceSearch]);

  const displayedAmbulances = paginatedResult.ambulances;
  const totalItems = paginatedResult.totalItems;
  const totalPages = paginatedResult.totalPages;
  const counts = paginatedResult.counts;

  // Sync URL in address bar without triggering Next.js server actions / RSC
  const updateUrlParams = useCallback((p: number, t: string, q: string) => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (p > 1) params.set("page", String(p));
    if (t && t !== "all") params.set("type", t);
    if (q.trim()) params.set("search", q.trim());
    const qs = params.toString();
    const newPath = `${basePath}${qs ? `?${qs}` : ""}`;
    window.history.replaceState(null, "", newPath);
  }, [basePath]);

  const getPageUrl = useCallback(
    (page: number) => {
      const params = new URLSearchParams();
      if (page > 1) params.set("page", String(page));
      if (selectedAmbulanceType && selectedAmbulanceType !== "all") {
        params.set("type", selectedAmbulanceType);
      }
      if (ambulanceSearch.trim()) {
        params.set("search", ambulanceSearch.trim());
      }
      const qs = params.toString();
      return `${basePath}${qs ? `?${qs}` : ""}`;
    },
    [basePath, selectedAmbulanceType, ambulanceSearch]
  );

  const handleTypeSelect = (typeId: string) => {
    if (typeId === selectedAmbulanceType) return;
    setSelectedAmbulanceType(typeId);
    setCurrentPage(1);
    updateUrlParams(1, typeId, ambulanceSearch);
  };

  const handleSearchChange = (val: string) => {
    setAmbulanceSearch(val);
    setCurrentPage(1);
    updateUrlParams(1, selectedAmbulanceType, val);
  };

  const handleClearSearch = () => {
    setAmbulanceSearch("");
    setCurrentPage(1);
    updateUrlParams(1, selectedAmbulanceType, "");
  };

  const handleResetFilters = () => {
    setAmbulanceSearch("");
    setSelectedAmbulanceType("all");
    setCurrentPage(1);
    updateUrlParams(1, "all", "");
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    updateUrlParams(page, selectedAmbulanceType, ambulanceSearch);
    if (containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);
  const isFiltered = ambulanceSearch !== "" || selectedAmbulanceType !== "all";

  const handleShareDirectory = async () => {
    const typeLabel =
      selectedAmbulanceType !== "all"
        ? isEn
          ? `(${selectedAmbulanceType} Ambulance)`
          : `(${selectedAmbulanceType} অ্যাম্বুলেন্স)`
        : "";
    const shareUrl = `${SITE_URL}${basePath}`;
    const shareText = isEn
      ? `Need an emergency ambulance in Feni? Contact verified drivers directly ${typeLabel}:\n${shareUrl}`
      : `জরুরি অ্যাম্বুলেন্স প্রয়োজন? ফেনী অ্যাম্বুলেন্স ডিরেক্টরি ${typeLabel} থেকে সরাসরি ড্রাইভারের সাথে যোগাযোগ করুন:\n${shareUrl}`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: isEn
            ? "Feni 24/7 Ambulance Directory - Health Club"
            : "ফেনী ২৪/৭ অ্যাম্বুলেন্স ডিরেক্টরি ২০২৬ - হেলথ ক্লাব",
          text: shareText,
          url: shareUrl,
        });
        toast.success(
          isEn
            ? "Ambulance directory shared successfully"
            : "অ্যাম্বুলেন্স ডিরেক্টরি সফলভাবে শেয়ার করা হয়েছে"
        );
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }
    }

    const waShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(waShareUrl, "_blank", "noopener,noreferrer");
    toast.success(
      isEn ? "Opening WhatsApp to share..." : "হোয়াটসঅ্যাপে শেয়ারের জন্য খোলা হচ্ছে..."
    );
  };

  return (
    <div ref={containerRef} className="space-y-4 scroll-mt-20">
      {/* Screen Reader Live Announcement */}
      <div aria-live="polite" role="status" aria-atomic="true" className="sr-only">
        {isEn ? `${totalItems} ambulance services found` : `${totalItems}টি অ্যাম্বুলেন্স সেবা পাওয়া গেছে`}
      </div>

      {/* Header Action Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-linear-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20">
        <div className="space-y-1">
          <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white flex items-center gap-2">
            <Truck className="h-4 w-4 text-primary" />
            {isEn ? (
              <span>24/7 Feni Emergency Ambulance Service</span>
            ) : (
              <>
                <span>২৪/৭ ফেনী জরুরি অ্যাম্বুলেন্স সেবা</span>
                <span className="text-xs font-semibold text-primary hidden sm:inline">(Ambulance in Feni)</span>
              </>
            )}
          </h3>
          <p className="text-xs text-muted-foreground">
            {isEn
              ? "Direct contact numbers for ICU, AC, Non-AC, and freezing ambulances across Feni and highways."
              : "ফেনী ও মহাসড়কে জরুরি রোগীর জন্য আইসিইউ, এসি, নন-এসি ও ফ্রিজিং অ্যাম্বুলেন্সের সরাসরি যোগাযোগ নম্বর।"}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            prefetch={false}
            href="/emergency/ambulances/register"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-xs transition-colors cursor-pointer"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span>{isEn ? "Register Ambulance" : "অ্যাম্বুলেন্স যুক্ত করুন"}</span>
          </Link>
          <Button
            variant="outline"
            onClick={() => setIsAmbulanceRegisterOpen(true)}
            className="text-xs font-semibold rounded-xl cursor-pointer"
            size="sm"
          >
            {isEn ? "Quick Form" : "দ্রুত ফরম"}
          </Button>
        </div>
      </div>

      {/* 1-Tap Emergency WhatsApp Share Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 rounded-2xl bg-primary/10 border border-primary/20 text-xs text-foreground">
        <div className="flex items-center gap-2">
          <MessageCircle className="h-4 w-4 text-primary shrink-0" />
          <span className="font-medium">
            {isEn
              ? "For urgent patient transfers, share direct driver and ICU ambulance numbers with your family or WhatsApp group."
              : "জরুরি রোগী স্থানান্তরের জন্য সরাসরি চালক ও আইসিইউ অ্যাম্বুলেন্স নম্বর আপনার পরিবার বা WhatsApp গ্রুপে পাঠান।"}
          </span>
        </div>
        <button
          type="button"
          onClick={handleShareDirectory}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold shrink-0 transition-colors cursor-pointer shadow-2xs"
        >
          <Share2 className="h-3.5 w-3.5" />
          <span>{isEn ? "Share on WhatsApp" : "WhatsApp-এ শেয়ার করুন"}</span>
        </button>
      </div>

      {/* Vehicle Type Filter Chips */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1.5 scrollbar-none">
          <button
            type="button"
            role="button"
            aria-pressed={selectedAmbulanceType === "all"}
            onClick={() => handleTypeSelect("all")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer ${
              selectedAmbulanceType === "all"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-muted text-muted-foreground hover:text-foreground border border-border/50"
            }`}
          >
            <Truck className="h-3.5 w-3.5" />
            <span>{isEn ? "All Ambulances" : "সকল অ্যাম্বুলেন্স"}</span>
            {counts.all !== undefined && (
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-black/15 dark:bg-white/15">
                {counts.all}
              </span>
            )}
          </button>

          {AMBULANCE_TYPES.map((typeObj) => {
            const isSelected = selectedAmbulanceType === typeObj.id;
            const TypeIcon =
              typeObj.id === "ICU"
                ? Activity
                : typeObj.id === "AC"
                ? Wind
                : typeObj.id === "Freezer"
                ? Snowflake
                : Truck;

            return (
              <button
                type="button"
                role="button"
                key={typeObj.id}
                aria-pressed={isSelected}
                onClick={() => handleTypeSelect(typeObj.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer ${
                  isSelected
                    ? typeObj.id === "ICU"
                      ? "bg-rose-600 text-white shadow-xs"
                      : typeObj.id === "AC"
                      ? "bg-emerald-600 text-white shadow-xs"
                      : typeObj.id === "Freezer"
                      ? "bg-cyan-600 text-white shadow-xs"
                      : "bg-slate-700 text-white shadow-xs"
                    : "bg-muted text-muted-foreground hover:text-foreground border border-border/50"
                }`}
              >
                <TypeIcon className="h-3.5 w-3.5" />
                <span>{isEn ? typeObj.nameEn : typeObj.nameBn}</span>
                {counts[typeObj.id] !== undefined && (
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-black/15 dark:bg-white/15">
                    {counts[typeObj.id]}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Ambulance Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            type="search"
            aria-label={
              isEn
                ? "Search by ambulance name, driver, area, or phone"
                : "অ্যাম্বুলেন্সের নাম, চালক, এলাকা বা ফোন নম্বর দিয়ে খুঁজুন"
            }
            placeholder={
              isEn
                ? "Search by ambulance name, driver, area, or phone..."
                : "অ্যাম্বুলেন্সের নাম, চালক, এলাকা বা ফোন নম্বর দিয়ে খুঁজুন..."
            }
            value={ambulanceSearch}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-9.5 pr-9 h-10 bg-background text-sm rounded-xl border-border"
          />
          {ambulanceSearch && (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label={isEn ? "Clear search" : "সার্চ মুছুন"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer p-0.5 rounded-full hover:bg-muted transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Ambulance Count Summary */}
      <div className="flex items-center justify-between px-1 text-xs">
        <div className="flex items-center gap-2 text-muted-foreground font-semibold">
          <span>
            {isEn ? (
              totalItems > 0 ? (
                <>Showing {startItem}–{endItem} of {totalItems} services</>
              ) : (
                "0 services found"
              )
            ) : (
              <>
                মোট {toBanglaNums(totalItems)}টি সেবার মধ্যে{" "}
                {totalItems > 0 ? (
                  <>
                    {toBanglaNums(startItem)}–{toBanglaNums(endItem)}টি প্রদর্শিত
                  </>
                ) : (
                  "০টি"
                )}
              </>
            )}
          </span>
        </div>

        {isFiltered && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-primary hover:underline font-bold cursor-pointer"
          >
            {isEn ? "Reset Filters" : "ফিল্টার রিসেট করুন"}
          </button>
        )}
      </div>

      {/* Ambulances Grid */}
      <div>
        {displayedAmbulances.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayedAmbulances.map((amb) => (
              <AmbulanceCard key={amb.id} ambulance={amb} locale={locale} />
            ))}
          </div>
        ) : (
          <div className="p-8 sm:p-12 text-center bg-muted/40 rounded-2xl border border-dashed border-border space-y-3">
            <Truck className="h-8 w-8 text-muted-foreground mx-auto" />
            <h4 className="text-base font-bold text-foreground font-heading">
              {isEn ? "No ambulance services found" : "কোনো অ্যাম্বুলেন্স সেবা পাওয়া যায়নি"}
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
              {isEn
                ? "No ambulances matched your search. Try a different vehicle type or keyword."
                : "আপনার অনুসন্ধানের সাথে মিলে এমন কোনো অ্যাম্বুলেন্স পাওয়া যায়নি। ভিন্ন ক্যাটাগরি বা শব্দ দিয়ে আবার চেষ্টা করুন।"}
            </p>
            <div className="pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleResetFilters}
                className="rounded-xl border-border/80 text-xs font-semibold cursor-pointer"
              >
                {isEn ? "Show All Ambulances" : "সকল অ্যাম্বুলেন্স দেখুন"}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pt-2">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={totalItems}
            getPageUrl={getPageUrl}
            onPageChange={(page) => handlePageChange(page)}
            itemLabel={isEn ? "ambulance services" : "টি অ্যাম্বুলেন্স সেবা"}
            locale={locale}
            className="rounded-2xl border border-border/70 bg-card shadow-xs"
          />
        </div>
      )}

      {/* Registration Dialog */}
      <AmbulanceRegisterDialog open={isAmbulanceRegisterOpen} onOpenChange={setIsAmbulanceRegisterOpen} />
    </div>
  );
}
