"use client";

import { useState, useMemo, useRef, useCallback, useEffect, useDeferredValue } from "react";
import { Search, X, PackageOpen, RotateCcw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ProductCard } from "./ProductCard";
import { Pagination } from "@/components/ui/pagination";
import { ProductItem, PRODUCT_CATEGORIES } from "@/lib/validations/product";
import { cn, toBanglaNums } from "@/lib/utils";

interface ShopProductCatalogProps {
  initialProducts: ProductItem[];
}

const DEFAULT_PAGE_SIZE = 12;

export function ShopProductCatalog({ initialProducts }: ShopProductCatalogProps) {
  const catalogRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  // Sync state with URL params on initial mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    const q = params.get("search");
    const p = parseInt(params.get("page") || "1", 10);
    const s = parseInt(params.get("size") || "", 10);

    queueMicrotask(() => {
      if (cat) setSelectedCategory(cat);
      if (q) setSearchQuery(q);
      if (p > 1) setCurrentPage(p);
      if (s && [12, 24, 48].includes(s)) setPageSize(s);
    });
  }, []);

  // Update URL search parameters without triggering server re-render
  const updateUrlParams = useCallback((p: number, cat: string, q: string, size: number) => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (p > 1) params.set("page", String(p));
    if (cat && cat !== "all") params.set("category", cat);
    if (q.trim()) params.set("search", q.trim());
    if (size !== DEFAULT_PAGE_SIZE) params.set("size", String(size));

    const qs = params.toString();
    const newPath = `/shop${qs ? `?${qs}` : ""}`;
    window.history.replaceState(null, "", newPath);
  }, []);

  // Count products by category for category filter pills
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: initialProducts.length };
    initialProducts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [initialProducts]);

  // List of active categories to show in filter pills
  const availableCategories = useMemo(() => {
    return PRODUCT_CATEGORIES.filter(
      (cat) => (categoryCounts[cat.value] || 0) > 0
    );
  }, [categoryCounts]);

  // Filtered products based on search and category
  const filteredProducts = useMemo(() => {
    const q = deferredSearchQuery.toLowerCase().trim();
    return initialProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesSearch =
        !q ||
        product.nameBn.toLowerCase().includes(q) ||
        product.nameEn.toLowerCase().includes(q) ||
        (product.descriptionBn && product.descriptionBn.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [initialProducts, selectedCategory, deferredSearchQuery]);

  const totalItems = filteredProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safeCurrentPage = Math.min(Math.max(1, currentPage), totalPages);

  // Paginated slice
  const paginatedProducts = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return filteredProducts.slice(start, start + pageSize);
  }, [filteredProducts, safeCurrentPage, pageSize]);

  // Handlers
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    updateUrlParams(page, selectedCategory, searchQuery, pageSize);
    if (catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setCurrentPage(1);
    updateUrlParams(1, selectedCategory, searchQuery, size);
    if (catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCategorySelect = (cat: string) => {
    if (cat === selectedCategory) return;
    setSelectedCategory(cat);
    setCurrentPage(1);
    updateUrlParams(1, cat, searchQuery, pageSize);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
    updateUrlParams(1, selectedCategory, val, pageSize);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setCurrentPage(1);
    updateUrlParams(1, "all", "", pageSize);
  };

  return (
    <div ref={catalogRef} className="space-y-6 sm:space-y-8 scroll-mt-20">
      {/* Search and Category Filter Section */}
      <div className="space-y-4 bg-card rounded-2xl border border-border/80 p-4 sm:p-5 shadow-xs">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="প্রোডাক্ট খুঁজুন (যেমন: বিপি মেশিন, নেবুলাইজার, গ্লুকোমিটার...)"
            className="pl-10 pr-10 h-11 bg-background text-sm rounded-xl border-border/80 focus-visible:ring-primary"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => handleSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 rounded-md transition-colors"
              aria-label="সার্চ ক্লিয়ার করুন"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            type="button"
            onClick={() => handleCategorySelect("all")}
            className={cn(
              "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 border",
              selectedCategory === "all"
                ? "bg-primary text-primary-foreground border-primary shadow-xs"
                : "bg-background text-muted-foreground border-border/80 hover:bg-muted hover:text-foreground"
            )}
          >
            <span>সকল পণ্য</span>
            <span
              className={cn(
                "px-1.5 py-0.2 rounded-full text-[10px] font-bold",
                selectedCategory === "all"
                  ? "bg-primary-foreground/20 text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {toBanglaNums(categoryCounts.all || 0)}
            </span>
          </button>

          {availableCategories.map((cat) => {
            const count = categoryCounts[cat.value] || 0;
            const isSelected = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => handleCategorySelect(cat.value)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer shrink-0 border",
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-background text-muted-foreground border-border/80 hover:bg-muted hover:text-foreground"
                )}
              >
                <span>{cat.labelBn}</span>
                <span
                  className={cn(
                    "px-1.5 py-0.2 rounded-full text-[10px] font-bold",
                    isSelected
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {toBanglaNums(count)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-muted-foreground px-1">
        <div>
          মোট{" "}
          <span className="font-bold text-foreground">
            {toBanglaNums(totalItems)}
          </span>{" "}
          টি প্রোডাক্ট পাওয়া গেছে
          {selectedCategory !== "all" && (
            <span className="ml-1">
              (ফিল্টার:{" "}
              <span className="font-medium text-foreground">
                {PRODUCT_CATEGORIES.find((c) => c.value === selectedCategory)?.labelBn}
              </span>
              )
            </span>
          )}
        </div>

        {(searchQuery || selectedCategory !== "all") && (
          <Button
            variant="ghost"
            size="xs"
            onClick={handleResetFilters}
            className="text-xs text-primary hover:text-primary/80 gap-1 h-7"
          >
            <RotateCcw className="h-3 w-3" />
            <span>ফিল্টার রিসেট</span>
          </Button>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {paginatedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {paginatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center bg-card rounded-3xl border border-dashed border-border/80 p-8 max-w-md mx-auto space-y-4">
          <div className="h-14 w-14 rounded-2xl bg-muted/60 text-muted-foreground flex items-center justify-center mx-auto">
            <PackageOpen className="h-7 w-7" />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground">
              কোনো প্রোডাক্ট পাওয়া যায়নি
            </h3>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              আপনার অনুসন্ধানের সাথে মিলে এমন কোনো মেডিকেল পণ্য খুঁজে পাওয়া যায়নি।
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetFilters}
            className="rounded-xl text-xs gap-1.5"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>সকল প্রোডাক্ট দেখুন</span>
          </Button>
        </div>
      )}

      {/* Pagination Footer */}
      {totalItems > 0 && (
        <div className="pt-2">
          <Pagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={totalItems}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            pageSizeOptions={[12, 24, 48]}
            itemLabel="টি প্রোডাক্ট"
            className="rounded-2xl border border-border/80 bg-card shadow-xs"
          />
        </div>
      )}
    </div>
  );
}

