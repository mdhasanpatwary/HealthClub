"use client";

import { useState, useDeferredValue, useCallback } from "react";

export interface UseDirectoryFiltersOptions {
  initialVisibleCount?: number;
  pageSize?: number;
  limit?: number;
  initialSearchQuery?: string;
}

export interface UseDirectoryFiltersReturn {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  clearSearch: () => void;
  deferredSearchQuery: string;
  visibleCount: number;
  setVisibleCount: React.Dispatch<React.SetStateAction<number>>;
  resetPagination: () => void;
  loadMore: () => void;
  updateUrlParams: (params: Record<string, string | null | undefined>) => void;
  getDisplayedItems: <T>(items: T[]) => T[];
}

/**
 * Universal custom hook for directory components (Doctors, Partners, etc.)
 * managing debounced search, responsive pagination, and URL query synchronization.
 */
export function useDirectoryFilters({
  initialVisibleCount = 18,
  pageSize = 18,
  limit,
  initialSearchQuery = "",
}: UseDirectoryFiltersOptions = {}): UseDirectoryFiltersReturn {
  const [searchOverride, setSearchOverride] = useState<{
    base: string;
    value: string;
  } | null>(null);
  const searchQuery =
    searchOverride && searchOverride.base === initialSearchQuery
      ? searchOverride.value
      : initialSearchQuery;
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount);

  const setSearchQuery = useCallback(
    (query: string) => {
      setSearchOverride({ base: initialSearchQuery, value: query });
      setVisibleCount(initialVisibleCount);
    },
    [initialSearchQuery, initialVisibleCount]
  );

  const clearSearch = useCallback(() => {
    setSearchOverride({ base: initialSearchQuery, value: "" });
    setVisibleCount(initialVisibleCount);
  }, [initialSearchQuery, initialVisibleCount]);

  const resetPagination = useCallback(() => {
    setVisibleCount(initialVisibleCount);
  }, [initialVisibleCount]);

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => prev + pageSize);
  }, [pageSize]);

  const updateUrlParams = useCallback(
    (params: Record<string, string | null | undefined>) => {
      if (typeof window === "undefined") return;
      const url = new URL(window.location.href);
      Object.entries(params).forEach(([key, val]) => {
        if (val && val !== "all") {
          url.searchParams.set(key, val);
        } else {
          url.searchParams.delete(key);
        }
      });
      window.history.replaceState(null, "", `${url.pathname}${url.search}`);
    },
    []
  );

  const getDisplayedItems = useCallback(
    <T>(items: T[]): T[] => {
      if (limit) return items.slice(0, limit);
      return items.slice(0, visibleCount);
    },
    [limit, visibleCount]
  );

  return {
    searchQuery,
    setSearchQuery,
    clearSearch,
    deferredSearchQuery,
    visibleCount,
    setVisibleCount,
    resetPagination,
    loadMore,
    updateUrlParams,
    getDisplayedItems,
  };
}
