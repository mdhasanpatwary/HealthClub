"use client";

import React, { ElementType } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { cn, toBanglaNums } from "@/lib/utils";

export interface FilterChipProps {
  label: React.ReactNode;
  active?: boolean;
  count?: number;
  badge?: React.ReactNode;
  icon?: ElementType;
  onClick?: () => void;
  onDismiss?: () => void;
  href?: string;
  prefetch?: boolean;
  title?: string;
  variant?: "primary" | "secondary" | "subtle" | "outline";
  size?: "sm" | "md";
  className?: string;
}

export function FilterChip({
  label,
  active = false,
  count,
  badge,
  icon: Icon,
  onClick,
  onDismiss,
  href,
  prefetch = false,
  title,
  variant = "primary",
  size = "md",
  className,
}: FilterChipProps) {
  const isSm = size === "sm";

  // Semantic styles driven by Tailwind v4 theme tokens
  const activeStyles =
    variant === "secondary"
      ? "bg-secondary text-secondary-foreground shadow-2xs ring-2 ring-secondary/20"
      : "bg-primary text-primary-foreground shadow-2xs ring-2 ring-primary/20";

  const inactiveStyles =
    variant === "outline"
      ? "bg-background hover:bg-muted text-muted-foreground hover:text-foreground border border-border"
      : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground border border-border/60";

  const baseClasses = cn(
    "inline-flex items-center gap-1 sm:gap-1.5 font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer select-none",
    isSm
      ? "px-2.5 py-1 text-[11px] sm:text-xs rounded-lg sm:rounded-xl"
      : "px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm rounded-lg sm:rounded-xl",
    active ? activeStyles : inactiveStyles,
    className
  );

  const content = (
    <>
      {Icon && <Icon className={cn("shrink-0", isSm ? "h-3 w-3" : "h-3.5 w-3.5")} />}
      <span>{label}</span>

      {badge && <span className="shrink-0">{badge}</span>}

      {count !== undefined && count > 0 && (
        <span
          className={cn(
            "rounded-full font-bold shrink-0",
            isSm ? "text-[9px] px-1 py-0.2" : "text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.2",
            active ? "bg-white/20 text-white" : "bg-background text-muted-foreground border border-border/50"
          )}
        >
          {toBanglaNums(count)}
        </span>
      )}

      {onDismiss && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onDismiss();
          }}
          className="hover:opacity-80 p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer ml-0.5"
          aria-label="Remove filter"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} prefetch={prefetch} title={title} className={baseClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-pressed={active}
      className={baseClasses}
    >
      {content}
    </button>
  );
}
