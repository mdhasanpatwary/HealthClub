"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ChevronDown, ShoppingBag, ExternalLink } from "lucide-react";
import { AdminRole } from "@/services/db";
import { useAdminCounts } from "@/app/(bn)/admin/hooks/useAdminCounts";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AdminNavDropdownItem } from "./AdminNavDropdownItem";
import { ADMIN_NAV_CATEGORIES } from "./adminNavConfig";

interface AdminHeaderNavProps {
  adminRole?: AdminRole;
}

export default function AdminHeaderNav({ adminRole }: AdminHeaderNavProps = {}) {
  const pathname = usePathname();
  const counts = useAdminCounts();

  if (adminRole === "shop_owner") {
    const isShopActive = pathname.startsWith("/admin/products");
    return (
      <nav aria-label="শপ নেভিগেশন" className="hidden min-[992px]:flex items-center space-x-2">
        <Link
          prefetch={false}
          href="/admin/products"
          aria-current={isShopActive ? "page" : undefined}
          className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 ${
            isShopActive
              ? "text-primary font-bold bg-primary/10"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
          }`}
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>প্রোডাক্ট শপ</span>
          {isShopActive && (
            <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary" />
          )}
        </Link>
        <Link
          prefetch={false}
          href="/shop"
          target="_blank"
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all"
        >
          <span>পাবলিক শপ</span>
          <ExternalLink className="h-3 w-3 opacity-60" />
        </Link>
      </nav>
    );
  }

  const isDashboardActive = pathname === "/admin";

  return (
    <nav aria-label="অ্যাডমিন নেভিগেশন" className="hidden min-[992px]:flex items-center space-x-1">
      {/* 1. Dashboard Link */}
      <Link
        prefetch={false}
        href="/admin"
        aria-current={isDashboardActive ? "page" : undefined}
        className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 ${
          isDashboardActive
            ? "text-primary font-bold bg-primary/10"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        <LayoutDashboard className="h-3.5 w-3.5" />
        <span>ড্যাশবোর্ড</span>
        {isDashboardActive && (
          <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary" />
        )}
      </Link>

      {/* 2. Dynamic Categories */}
      {ADMIN_NAV_CATEGORIES.map((category) => {
        const CategoryIcon = category.icon;
        const isCatActive = category.items.some((item) => item.isActive(pathname));
        const showPulse = category.hasPulsingBadge ? category.hasPulsingBadge(counts) : false;

        return (
          <DropdownMenu key={category.id}>
            <DropdownMenuTrigger
              className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 outline-hidden cursor-pointer select-none ${
                isCatActive
                  ? "text-primary font-bold bg-primary/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              }`}
            >
              <CategoryIcon className="h-3.5 w-3.5" />
              <span>{category.title}</span>
              {showPulse && <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />}
              <ChevronDown className="h-3 w-3 opacity-70" />
              {isCatActive && (
                <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary" />
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              className={`${category.dropdownWidthClass} p-1.5 bg-background dark:bg-slate-900 border border-border shadow-xl rounded-2xl space-y-1 z-50`}
            >
              {category.items.map((item) => {
                const badge = item.getBadge ? item.getBadge(counts) : undefined;
                const badgeVariant = item.getBadgeVariant ? item.getBadgeVariant(counts) : undefined;
                return (
                  <AdminNavDropdownItem
                    key={item.href}
                    href={item.href}
                    icon={item.icon}
                    iconBg={item.iconBg}
                    iconColor={item.iconColor}
                    title={item.title}
                    description={item.description}
                    badge={badge}
                    badgeVariant={badgeVariant}
                    active={item.isActive(pathname)}
                  />
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>
        );
      })}
    </nav>
  );
}
