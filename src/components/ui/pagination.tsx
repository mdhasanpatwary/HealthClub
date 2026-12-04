"use client";

import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreHorizontal,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn, toBanglaNums } from "@/lib/utils";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
  itemLabel?: string;
  className?: string;
  disabled?: boolean;
  getPageUrl?: (page: number) => string;
  locale?: "bn" | "en";
}

export function Pagination({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50, 100],
  itemLabel,
  className,
  disabled = false,
  getPageUrl,
  locale = "bn",
}: PaginationProps) {
  const isEn = locale === "en";
  const fmt = (n: number) => (isEn ? String(n) : toBanglaNums(n));
  const safeTotalPages = Math.max(1, totalPages);
  const safeCurrentPage = Math.min(Math.max(1, currentPage), safeTotalPages);

  const startItem = totalItems === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1;
  const endItem = Math.min(safeCurrentPage * pageSize, totalItems);

  // Generate page numbers with ellipsis
  const getPageNumbers = (): (number | "ellipsis")[] => {
    if (safeTotalPages <= 7) {
      return Array.from({ length: safeTotalPages }, (_, i) => i + 1);
    }

    if (safeCurrentPage <= 4) {
      return [1, 2, 3, 4, 5, "ellipsis", safeTotalPages];
    }

    if (safeCurrentPage >= safeTotalPages - 3) {
      return [
        1,
        "ellipsis",
        safeTotalPages - 4,
        safeTotalPages - 3,
        safeTotalPages - 2,
        safeTotalPages - 1,
        safeTotalPages,
      ];
    }

    return [
      1,
      "ellipsis",
      safeCurrentPage - 1,
      safeCurrentPage,
      safeCurrentPage + 1,
      "ellipsis",
      safeTotalPages,
    ];
  };

  const pageNumbers = getPageNumbers();

  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border-t border-border bg-card/50 text-xs sm:text-sm select-none",
        className
      )}
    >
      {/* Left: Summary text & Page Size Selector */}
      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 w-full sm:w-auto text-muted-foreground">
        <div>
          {isEn ? (
            <span>
              Showing{" "}
              <span className="font-semibold text-foreground">{fmt(startItem)}</span>
              {" – "}
              <span className="font-semibold text-foreground">{fmt(endItem)}</span>{" "}
              of{" "}
              <span className="font-semibold text-foreground">{fmt(totalItems)}</span>{" "}
              {itemLabel || "entries"}
            </span>
          ) : (
            <span>
              মোট{" "}
              <span className="font-semibold text-foreground">
                {toBanglaNums(totalItems)}
              </span>{" "}
              {itemLabel || "টি এন্ট্রি"} এর মধ্যে{" "}
              <span className="font-semibold text-foreground">
                {toBanglaNums(startItem)}
              </span>
              –
              <span className="font-semibold text-foreground">
                {toBanglaNums(endItem)}
              </span>{" "}
              দেখাচ্ছে
            </span>
          )}
        </div>

        {onPageSizeChange && (
          <div className="flex items-center gap-1.5 pl-2 sm:border-l border-border">
            <span className="text-xs">{isEn ? "Per page:" : "প্রতি পেজে:"}</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              disabled={disabled}
              aria-label={isEn ? "Per page" : "প্রতি পেজে"}
              className="h-8 px-2 rounded-lg border border-border bg-background text-xs font-semibold text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer disabled:opacity-50"
            >
              {pageSizeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {fmt(opt)}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Right: Navigation Controls */}
      <div className="flex items-center justify-center gap-1 w-full sm:w-auto overflow-x-auto py-1">
        {/* First Page */}
        {safeCurrentPage <= 1 || disabled ? (
          <Button
            variant="outline"
            size="icon-xs"
            disabled
            aria-label={isEn ? "First page" : "প্রথম পেজ"}
            title={isEn ? "First page" : "প্রথম পেজ"}
            className="h-8 w-8 rounded-lg shrink-0 border-border text-muted-foreground opacity-40 cursor-not-allowed"
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
        ) : getPageUrl ? (
          <Link
            prefetch={false}
            scroll={false}
            href={getPageUrl(1)}
            onClick={(e) => {
              if (onPageChange && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                e.preventDefault();
                onPageChange(1);
              }
            }}
            aria-label={isEn ? "First page" : "প্রথম পেজ"}
            title={isEn ? "First page" : "প্রথম পেজ"}
            className={cn(
              buttonVariants({ variant: "outline", size: "icon-xs" }),
              "h-8 w-8 rounded-lg shrink-0 border-border text-muted-foreground hover:text-foreground"
            )}
          >
            <ChevronsLeft className="h-4 w-4" />
          </Link>
        ) : (
          <Button
            variant="outline"
            size="icon-xs"
            onClick={() => onPageChange?.(1)}
            aria-label={isEn ? "First page" : "প্রথম পেজ"}
            title={isEn ? "First page" : "প্রথম পেজ"}
            className="h-8 w-8 rounded-lg shrink-0 border-border text-muted-foreground hover:text-foreground"
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
        )}

        {/* Previous Page */}
        {safeCurrentPage <= 1 || disabled ? (
          <Button
            variant="outline"
            size="icon-xs"
            disabled
            aria-label={isEn ? "Previous page" : "পূর্ববর্তী পেজ"}
            title={isEn ? "Previous page" : "পূর্ববর্তী পেজ"}
            className="h-8 w-8 rounded-lg shrink-0 border-border text-muted-foreground opacity-40 cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        ) : getPageUrl ? (
          <Link
            prefetch={false}
            scroll={false}
            rel="prev"
            href={getPageUrl(safeCurrentPage - 1)}
            onClick={(e) => {
              if (onPageChange && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                e.preventDefault();
                onPageChange(safeCurrentPage - 1);
              }
            }}
            aria-label={isEn ? "Previous page" : "পূর্ববর্তী পেজ"}
            title={isEn ? "Previous page" : "পূর্ববর্তী পেজ"}
            className={cn(
              buttonVariants({ variant: "outline", size: "icon-xs" }),
              "h-8 w-8 rounded-lg shrink-0 border-border text-muted-foreground hover:text-foreground"
            )}
          >
            <ChevronLeft className="h-4 w-4" />
          </Link>
        ) : (
          <Button
            variant="outline"
            size="icon-xs"
            onClick={() => onPageChange?.(safeCurrentPage - 1)}
            aria-label={isEn ? "Previous page" : "পূর্ববর্তী পেজ"}
            title={isEn ? "Previous page" : "পূর্ববর্তী পেজ"}
            className="h-8 w-8 rounded-lg shrink-0 border-border text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        )}

        {/* Mobile Compact Page Indicator */}
        <div className="flex sm:hidden items-center px-2 font-medium text-xs text-foreground">
          <span>{isEn ? "Page" : "পেজ"}</span>&nbsp;
          <span className="font-bold text-primary">
            {fmt(safeCurrentPage)}
          </span>
          &nbsp;/&nbsp;
          <span>{fmt(safeTotalPages)}</span>
        </div>

        {/* Desktop Page Numbers */}
        <div className="hidden sm:flex items-center gap-1">
          {pageNumbers.map((page, idx) => {
            if (page === "ellipsis") {
              return (
                <span
                  key={`ellipsis-${idx}`}
                  className="h-8 w-8 flex items-center justify-center text-muted-foreground"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </span>
              );
            }

            const isActive = page === safeCurrentPage;

            if (getPageUrl && !disabled) {
              return (
                <Link
                  prefetch={false}
                  scroll={false}
                  key={page}
                  href={getPageUrl(page)}
                  onClick={(e) => {
                    if (onPageChange && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                      e.preventDefault();
                      onPageChange(page);
                    }
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    buttonVariants({
                      variant: isActive ? "default" : "outline",
                      size: "icon-xs",
                    }),
                    "h-8 w-8 rounded-lg font-semibold text-xs transition-all",
                    isActive
                      ? "bg-primary text-white hover:bg-primary-dark font-bold shadow-xs"
                      : "border-border text-foreground hover:bg-muted"
                  )}
                >
                  {fmt(page)}
                </Link>
              );
            }

            return (
              <Button
                key={page}
                variant={isActive ? "default" : "outline"}
                size="icon-xs"
                onClick={() => onPageChange?.(page)}
                disabled={disabled}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "h-8 w-8 rounded-lg font-semibold text-xs transition-all",
                  isActive
                    ? "bg-primary text-white hover:bg-primary-dark font-bold shadow-xs"
                    : "border-border text-foreground hover:bg-muted",
                  disabled && "opacity-50 cursor-not-allowed"
                )}
              >
                {fmt(page)}
              </Button>
            );
          })}
        </div>

        {/* Next Page */}
        {safeCurrentPage >= safeTotalPages || disabled ? (
          <Button
            variant="outline"
            size="icon-xs"
            disabled
            aria-label={isEn ? "Next page" : "পরবর্তী পেজ"}
            title={isEn ? "Next page" : "পরবর্তী পেজ"}
            className="h-8 w-8 rounded-lg shrink-0 border-border text-muted-foreground opacity-40 cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        ) : getPageUrl ? (
          <Link
            prefetch={false}
            scroll={false}
            rel="next"
            href={getPageUrl(safeCurrentPage + 1)}
            onClick={(e) => {
              if (onPageChange && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                e.preventDefault();
                onPageChange(safeCurrentPage + 1);
              }
            }}
            aria-label={isEn ? "Next page" : "পরবর্তী পেজ"}
            title={isEn ? "Next page" : "পরবর্তী পেজ"}
            className={cn(
              buttonVariants({ variant: "outline", size: "icon-xs" }),
              "h-8 w-8 rounded-lg shrink-0 border-border text-muted-foreground hover:text-foreground"
            )}
          >
            <ChevronRight className="h-4 w-4" />
          </Link>
        ) : (
          <Button
            variant="outline"
            size="icon-xs"
            onClick={() => onPageChange?.(safeCurrentPage + 1)}
            aria-label={isEn ? "Next page" : "পরবর্তী পেজ"}
            title={isEn ? "Next page" : "পরবর্তী পেজ"}
            className="h-8 w-8 rounded-lg shrink-0 border-border text-muted-foreground hover:text-foreground"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}

        {/* Last Page */}
        {safeCurrentPage >= safeTotalPages || disabled ? (
          <Button
            variant="outline"
            size="icon-xs"
            disabled
            aria-label={isEn ? "Last page" : "শেষ পেজ"}
            title={isEn ? "Last page" : "শেষ পেজ"}
            className="h-8 w-8 rounded-lg shrink-0 border-border text-muted-foreground opacity-40 cursor-not-allowed"
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        ) : getPageUrl ? (
          <Link
            prefetch={false}
            scroll={false}
            href={getPageUrl(safeTotalPages)}
            onClick={(e) => {
              if (onPageChange && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                e.preventDefault();
                onPageChange(safeTotalPages);
              }
            }}
            aria-label={isEn ? "Last page" : "শেষ পেজ"}
            title={isEn ? "Last page" : "শেষ পেজ"}
            className={cn(
              buttonVariants({ variant: "outline", size: "icon-xs" }),
              "h-8 w-8 rounded-lg shrink-0 border-border text-muted-foreground hover:text-foreground"
            )}
          >
            <ChevronsRight className="h-4 w-4" />
          </Link>
        ) : (
          <Button
            variant="outline"
            size="icon-xs"
            onClick={() => onPageChange?.(safeTotalPages)}
            aria-label={isEn ? "Last page" : "শেষ পেজ"}
            title={isEn ? "Last page" : "শেষ পেজ"}
            className="h-8 w-8 rounded-lg shrink-0 border-border text-muted-foreground hover:text-foreground"
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
