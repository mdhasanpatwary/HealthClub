"use client";

import Link from "next/link";
import { LayoutDashboard, Globe, ExternalLink, ShoppingBag } from "lucide-react";
import { AdminRole } from "@/services/db";
import { ADMIN_NAV_CATEGORIES, AdminNavBadgeContext } from "./adminNavConfig";

interface MobileNavAdminLinksProps {
  pathname: string;
  onClose: () => void;
  doctorsCount: number;
  pendingDoctorsCount?: number;
  pendingPartnerRequests: number;
  pendingRenewals: number;
  pendingReviewsCount?: number;
  contactMessagesCount: number;
  adminRole?: AdminRole;
}

export function MobileNavAdminLinks({
  pathname,
  onClose,
  doctorsCount,
  pendingDoctorsCount = 0,
  pendingPartnerRequests,
  pendingRenewals,
  pendingReviewsCount = 0,
  contactMessagesCount,
  adminRole,
}: MobileNavAdminLinksProps) {
  const badgeContext: AdminNavBadgeContext = {
    doctorsCount,
    pendingDoctorsCount,
    pendingPartnerRequests,
    pendingRenewals,
    pendingReviewsCount,
    contactMessagesCount,
  };

  const isActive = (path: string) => {
    if (path === "/admin") return pathname === path;
    return pathname.startsWith(path);
  };

  if (adminRole === "shop_owner") {
    return (
      <div className="space-y-3">
        <div className="px-2 pb-1 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
          শপ ওনার প্যানেল
        </div>
        <Link
          href="/admin/products"
          prefetch={false}
          onClick={onClose}
          className={`flex items-center gap-3 p-2.5 rounded-xl text-sm font-semibold transition-colors ${
            isActive("/admin/products")
              ? "bg-primary text-white shadow-sm font-bold"
              : "text-foreground hover:bg-muted"
          }`}
        >
          <ShoppingBag className="h-4 w-4" />
          <span>প্রোডাক্ট শপ</span>
        </Link>
        <Link
          href="/shop"
          prefetch={false}
          onClick={onClose}
          className="flex items-center justify-between p-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
        >
          <div className="flex items-center gap-3">
            <Globe className="h-4 w-4" />
            <span>পাবলিক শপ দেখুন</span>
          </div>
          <ExternalLink className="h-3.5 w-3.5 opacity-60" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Dashboard */}
      <Link
        href="/admin"
        prefetch={false}
        onClick={onClose}
        className={`flex items-center gap-3 p-2.5 rounded-xl text-sm font-semibold transition-colors ${
          isActive("/admin")
            ? "bg-primary text-white shadow-sm font-bold"
            : "text-foreground hover:bg-muted/70"
        }`}
      >
        <LayoutDashboard className="h-4 w-4 shrink-0" />
        <span>ড্যাশবোর্ড</span>
      </Link>

      {/* Dynamic Categories */}
      {ADMIN_NAV_CATEGORIES.map((category) => (
        <div key={category.id} className="space-y-1.5">
          <div className="px-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            {category.title}
          </div>
          <div className="space-y-1 pl-1">
            {category.items.map((item) => {
              const ItemIcon = item.icon;
              const active = item.isActive(pathname);
              const badge = item.getBadge ? item.getBadge(badgeContext) : null;
              const badgeVariant = item.getBadgeVariant ? item.getBadgeVariant(badgeContext) : "muted";

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  onClick={onClose}
                  className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold transition-colors ${
                    active
                      ? "bg-primary/10 text-primary font-bold"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <ItemIcon className={`h-4 w-4 shrink-0 ${item.mobileIconColor}`} />
                    <span>{item.title}</span>
                  </div>
                  {badge !== null && badge !== undefined && (
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                        badgeVariant === "primary"
                          ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                          : badgeVariant === "amber"
                          ? "bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      ))}

      {/* Exit to Public Website */}
      <div className="pt-2 border-t border-border/60">
        <Link
          href="/"
          prefetch={false}
          onClick={onClose}
          className="flex items-center justify-between p-2.5 rounded-xl bg-muted/60 hover:bg-muted text-foreground text-xs font-semibold transition-colors border border-border"
        >
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>পাবলিক ওয়েবসাইট দেখুন</span>
          </div>
          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
        </Link>
      </div>
    </div>
  );
}
