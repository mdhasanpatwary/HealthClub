"use client";

import Link from "next/link";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

export interface AdminNavItemProps {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  title: string;
  description: string;
  badge?: string | number | null;
  badgeVariant?: "primary" | "amber" | "muted";
  active: boolean;
}

export function AdminNavDropdownItem({
  href,
  icon: Icon,
  iconBg,
  iconColor,
  title,
  description,
  badge,
  badgeVariant = "muted",
  active,
}: AdminNavItemProps) {
  return (
    <DropdownMenuItem className="p-0 rounded-xl focus:bg-transparent cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary">
      <Link
        prefetch={false}
        href={href}
        className={`flex items-center gap-3 w-full p-2.5 rounded-xl transition-colors duration-150 group ${
          active
            ? "bg-primary/10 text-primary font-bold"
            : "hover:bg-muted/70 text-foreground"
        }`}
      >
        <div
          className={`h-8 w-8 rounded-xl ${iconBg} ${iconColor} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
        >
          <Icon className="h-4 w-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-1">
            <span className="block text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
              {title}
            </span>
            {badge !== undefined && badge !== null && (
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full font-bold ${
                  badgeVariant === "amber"
                    ? "bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                    : badgeVariant === "primary"
                    ? "bg-primary/15 text-primary border border-primary/20"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {badge}
              </span>
            )}
          </div>
          <span className="block text-[11px] text-muted-foreground font-normal transition-colors truncate">
            {description}
          </span>
        </div>
      </Link>
    </DropdownMenuItem>
  );
}
