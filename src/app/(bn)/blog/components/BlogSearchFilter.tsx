"use client";

import { useState, useEffect, useRef, useMemo, useCallback, useDeferredValue } from "react";
import { Search, SlidersHorizontal, BookOpen, X, AlertCircle, RefreshCw, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  BlogFilterPill,
  BLOG_FILTER_PILLS,
  getBlogHubPathForCategory,
  getBlogCategoryHubBySlug,
} from "@/data/blog/blogCategories";
import { Pagination } from "@/components/ui/pagination";
import { toBanglaNums } from "@/lib/utils";
import { BlogPostCardItem } from "@/types/blog";
import { paginateBlogPosts, DEFAULT_BLOG_PAGE_SIZE } from "../utils/blogPagination";
import { BlogCard } from "./BlogCard";
import { toast } from "sonner";
import { logger } from "@/lib/logger";
import { useDirectorySearchTelemetry } from "@/hooks/useDirectorySearchTelemetry";

interface BlogSearchFilterProps {
  allPosts?: BlogPostCardItem[];
  initialPosts?: BlogPostCardItem[];
  children?: React.ReactNode;
  totalItems?: number;
  totalPages?: number;
  currentPage?: number;
  pageSize?: number;
  currentCategory?: string;
  currentSearch?: string;
  basePath?: string;
  filterPills?: BlogFilterPill[];
  locale?: "bn" | "en";
}

export function BlogSearchFilter({
  allPosts,
  initialPosts,
  children,
  totalItems: initialTotalItems,
  totalPages: initialTotalPages,
  currentPage: initialCurrentPage = 1,
  pageSize = DEFAULT_BLOG_PAGE_SIZE,
  currentCategory = "all",
  currentSearch = "",
  basePath = "/blog",
  filterPills = BLOG_FILTER_PILLS,
  locale = "bn",
}: BlogSearchFilterProps) {
  const isEn = locale === "en";
  const containerRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState(currentSearch);
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [selectedCategory, setSelectedCategory] = useState(currentCategory);
  const [currentPage, setCurrentPage] = useState(initialCurrentPage);
  const [fetchedPosts, setFetchedPosts] = useState<BlogPostCardItem[] | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [isLoadingFullIndex, setIsLoadingFullIndex] = useState(false);
  const isFetchingRef = useRef(false);

  const effectiveAllPosts = allPosts ?? fetchedPosts;

  const ensureFullIndexLoaded = useCallback(() => {
    if (effectiveAllPosts || isFetchingRef.current || typeof window === "undefined") return;

    // Check sessionStorage to eliminate duplicate Fast Origin Transfer across tab navigation
    try {
      sessionStorage.removeItem("hc_blog_cards_v1");
      const cached = sessionStorage.getItem("hc_blog_cards_v2");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // If cached items are fewer than server total (e.g. new articles added), purge stale session cache
          if (initialTotalItems && parsed.length < initialTotalItems) {
            sessionStorage.removeItem("hc_blog_cards_v2");
          } else {
            setFetchedPosts(parsed);
            setFetchError(null);
            return;
          }
        }
      }
    } catch {
      // sessionStorage unavailable or restricted
    }

    setIsLoadingFullIndex(true);
    setFetchError(null);
    isFetchingRef.current = true;
    fetch("/api/blog-cards")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data: BlogPostCardItem[] | null) => {
        if (Array.isArray(data) && data.length > 0) {
          setFetchedPosts(data);
          setFetchError(null);
          try {
            sessionStorage.setItem("hc_blog_cards_v2", JSON.stringify(data));
          } catch {
            // quota limit or disabled
          }
        } else {
          throw new Error("ব্লগ ডেটা সঠিকভাবে পাওয়া যায়নি।");
        }
      })
      .catch((err: unknown) => {
        logger.warn("[BlogSearchFilter] Failed to load full blog cards index:", err);
        setFetchError("ব্লগ নিবন্ধের সম্পূর্ণ তালিকা লোড করতে সমস্যা হয়েছে। ইন্টারনেট সংযোগ পরীক্ষা করে পুনরায় চেষ্টা করুন।");
        toast.error("ব্লগ তালিকা লোড করা যায়নি। আবার চেষ্টা করুন।");
      })
      .finally(() => {
        setIsLoadingFullIndex(false);
        isFetchingRef.current = false;
      });
  }, [effectiveAllPosts, initialTotalItems]);

  // Sync state with URL path (/blog/category/[slug]) and query parameters on client mount & popstate
  useEffect(() => {
    if (typeof window === "undefined") return;

    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const hash = window.location.hash;
      const pathname = window.location.pathname;
      let p = parseInt(params.get("page") || "1", 10);

      // Support legacy hash if someone accesses /blog#page-5 or /blog?page=5#page-5
      if (hash && hash.startsWith("#page-")) {
        const hashPage = parseInt(hash.replace("#page-", ""), 10);
        if (!isNaN(hashPage) && hashPage > 0 && !params.get("page")) {
          p = hashPage;
        }
      }

      const categoryMatch = pathname.match(/^\/blog\/category\/([^/?#]+)/);
      const pathHub = categoryMatch ? getBlogCategoryHubBySlug(categoryMatch[1]) : undefined;
      const legacyParamCat = params.get("category");
      const resolvedCat =
        pathHub?.id ||
        (legacyParamCat && legacyParamCat !== "all"
          ? getBlogCategoryHubBySlug(legacyParamCat)?.id || legacyParamCat
          : currentCategory);
      const q = params.get("search") || params.get("q");

      if (resolvedCat) setSelectedCategory(resolvedCat);
      if (q) setSearchQuery(q);
      if (p > 0) setCurrentPage(p);

      if ((resolvedCat && resolvedCat !== currentCategory) || (legacyParamCat && legacyParamCat !== "all") || (q && q.trim()) || p > 1) {
        ensureFullIndexLoaded();
      }

      // Normalize legacy /blog?category=... or #page-* into clean /blog/category/[slug] or /blog?page=N URL
      if ((hash && hash.startsWith("#page-")) || (legacyParamCat && legacyParamCat !== "all" && !categoryMatch)) {
        const cleanParams = new URLSearchParams();
        if (p > 1) cleanParams.set("page", String(p));
        if (q && q.trim()) cleanParams.set("search", q.trim());
        const targetPath = getBlogHubPathForCategory(resolvedCat);
        const qs = cleanParams.toString();
        window.history.replaceState(null, "", `${targetPath}${qs ? `?${qs}` : ""}`);
      }
    };

    queueMicrotask(syncFromUrl);
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [ensureFullIndexLoaded, currentCategory]);

  // In-memory pagination result when full index is available
  const clientResult = useMemo(() => {
    if (!effectiveAllPosts) return null;
    return paginateBlogPosts(effectiveAllPosts, {
      page: currentPage,
      pageSize,
      category: selectedCategory,
      search: deferredSearchQuery,
      filterPills,
    });
  }, [effectiveAllPosts, currentPage, pageSize, selectedCategory, deferredSearchQuery, filterPills]);

  const totalItems = clientResult ? clientResult.totalItems : initialTotalItems ?? 0;
  const totalPages = clientResult ? clientResult.totalPages : initialTotalPages ?? 1;
  const cardPosts = clientResult ? clientResult.posts : initialPosts ?? [];

  useDirectorySearchTelemetry({
    directory: "blog",
    locale: "bn",
    query: deferredSearchQuery,
    resultCount: totalItems,
    enabled: Boolean(effectiveAllPosts) && !isLoadingFullIndex,
  });

  // Sync clean category/pagination URL in address bar without triggering Next.js RSC reloads
  const updateUrlParams = useCallback(
    (p: number, cat: string, q: string, replace = true) => {
      if (typeof window === "undefined") return;
      const targetBase =
        cat && cat !== "all" ? getBlogHubPathForCategory(cat) : basePath.startsWith("/blog/category/") ? "/blog" : basePath;
      const params = new URLSearchParams();
      if (p > 1) params.set("page", String(p));
      if (q.trim()) params.set("search", q.trim());
      const qs = params.toString();
      const newPath = `${targetBase}${qs ? `?${qs}` : ""}`;
      if (replace) {
        window.history.replaceState(null, "", newPath);
      } else {
        window.history.pushState(null, "", newPath);
      }
    },
    [basePath]
  );

  const getPageUrl = useCallback(
    (page: number) => {
      const targetBase =
        selectedCategory && selectedCategory !== "all"
          ? getBlogHubPathForCategory(selectedCategory)
          : basePath.startsWith("/blog/category/")
          ? "/blog"
          : basePath;
      const params = new URLSearchParams();
      if (page > 1) params.set("page", String(page));
      if (searchQuery.trim()) {
        params.set("search", searchQuery.trim());
      }
      const qs = params.toString();
      return `${targetBase}${qs ? `?${qs}` : ""}`;
    },
    [selectedCategory, searchQuery, basePath]
  );

  const handleCategorySelect = (categoryId: string) => {
    if (categoryId === selectedCategory) return;
    ensureFullIndexLoaded();
    setSelectedCategory(categoryId);
    setCurrentPage(1);
    updateUrlParams(1, categoryId, searchQuery);
  };

  const handleSearchChange = (val: string) => {
    ensureFullIndexLoaded();
    setSearchQuery(val);
    setCurrentPage(1);
    updateUrlParams(1, selectedCategory, val);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setCurrentPage(1);
    updateUrlParams(1, selectedCategory, "");
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setCurrentPage(1);
    updateUrlParams(1, "all", "");
  };

  const handlePageChange = (page: number) => {
    ensureFullIndexLoaded();
    setCurrentPage(page);
    updateUrlParams(page, selectedCategory, searchQuery, false);
    if (containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div ref={containerRef} className="space-y-6 sm:space-y-8 scroll-mt-20">
      {/* Search & Category Filter Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border/70 shadow-xs space-y-3.5">
        {/* Full-Width Search Input */}
        <div className="relative w-full">
          {isLoadingFullIndex ? (
            <Loader2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-primary animate-spin pointer-events-none" />
          ) : (
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          )}
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={
              isEn
                ? "Search hospitals, specialist doctors, or lab tests... (e.g., feni gynae doctor, diabetes, cbc cost)"
                : "হাসপাতাল, বিশেষজ্ঞ ডাক্তার বা টেস্ট খুঁজুন... (যেমন: feni gynae doctor, ডায়াবেটিস, cbc cost)"
            }
            className="w-full pl-10 pr-10 h-11 bg-background rounded-xl border-border/80 focus-visible:ring-primary text-sm shadow-2xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label={isEn ? "Clear search" : "সার্চ মুছুন"}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer p-0.5 rounded-full hover:bg-muted transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Categories Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground mr-1 shrink-0 hidden sm:block" />
          {filterPills.map((pill) => {
            const isSelected = selectedCategory === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => handleCategorySelect(pill.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 ${
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-xs shadow-primary/20 scale-102"
                    : "bg-muted/70 text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {isEn ? pill.nameEn || pill.nameBn : pill.nameBn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Resilient Error & Retry Banner */}
      {fetchError && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-destructive/10 border border-destructive/20 text-destructive dark:text-rose-400 text-sm">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{fetchError}</span>
          </div>
          <button
            type="button"
            disabled={isLoadingFullIndex}
            onClick={() => ensureFullIndexLoaded()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-destructive/30 hover:bg-destructive/15 text-xs font-semibold cursor-pointer shrink-0 transition-colors"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isLoadingFullIndex ? "animate-spin" : ""}`} />
            {isEn ? "Retry" : "পুনরায় চেষ্টা করুন (Retry)"}
          </button>
        </div>
      )}

      {/* Results Header / Count */}
      <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
        <div className="flex items-center gap-2">
          <span>
            {isEn ? (
              <>
                Showing <strong>{Math.min(pageSize, totalItems)}</strong> of{" "}
                <strong>{totalItems}</strong> guides
              </>
            ) : (
              <>
                মোট <strong>{toBanglaNums(totalItems)}</strong>টি নিবন্ধের মধ্যে{" "}
                <strong>{toBanglaNums(Math.min(pageSize, totalItems))}</strong>টি প্রদর্শিত হচ্ছে
              </>
            )}
          </span>
        </div>

        {(searchQuery || selectedCategory !== "all") && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-primary hover:underline font-medium cursor-pointer"
          >
            {isEn ? "Reset Filters" : "ফিল্টার রিসেট করুন"}
          </button>
        )}
      </div>

      {/* Grid of Articles */}
      <div>
        {effectiveAllPosts || initialPosts ? (
          cardPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cardPosts.map((post, idx) => (
                <BlogCard key={post.slug} post={post} priority={idx < 3} locale={locale} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border/80 bg-card/50 p-12 text-center space-y-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-foreground">
                {isEn ? "No Guides Found" : "কোনো নিবন্ধ পাওয়া যায়নি"}
              </h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                {isEn
                  ? "Please try searching with a different keyword or select another category."
                  : "অনুগ্রহ করে ভিন্ন কোনো শব্দ দিয়ে খুঁজুন অথবা অন্য ক্যাটাগরি নির্বাচন করুন।"}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all cursor-pointer"
                >
                  {isEn ? "View All Guides" : "সকল নিবন্ধ দেখুন"}
                </button>
              </div>
            </div>
          )
        ) : totalItems > 0 ? (
          children
        ) : (
          <div className="rounded-2xl border border-dashed border-border/80 bg-card/50 p-12 text-center space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="font-heading text-lg font-bold text-foreground">
              {isEn ? "No Guides Found" : "কোনো নিবন্ধ পাওয়া যায়নি"}
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              {isEn
                ? "Please try searching with a different keyword or select another category."
                : "অনুগ্রহ করে ভিন্ন কোনো শব্দ দিয়ে খুঁজুন অথবা অন্য ক্যাটাগরি নির্বাচন করুন।"}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all cursor-pointer"
              >
                {isEn ? "View All Guides" : "সকল নিবন্ধ দেখুন"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={totalItems}
            getPageUrl={getPageUrl}
            onPageChange={(page) => handlePageChange(page)}
            className="rounded-2xl border border-border/70 bg-card shadow-xs"
          />
        </div>
      )}
    </div>
  );
}
