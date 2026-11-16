"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, RotateCcw, Receipt, TrendingUp, Stethoscope,
  Building2, FileCheck, Siren, BookOpen, Mail, Bell, Settings,
  Smartphone, ChevronDown, Activity, Pill, Radio, ShieldCheck,
  Newspaper, ShoppingBag, ExternalLink, Star, UploadCloud,
  Wallet,
} from "lucide-react";
import { AdminRole } from "@/services/db";
import { toBanglaNums } from "@/lib/utils";
import { useAdminCounts } from "@/app/admin/hooks/useAdminCounts";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AdminNavItemProps {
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

function AdminNavDropdownItem({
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
    <DropdownMenuItem className="p-0 rounded-xl focus:bg-transparent cursor-pointer focus:outline-hidden">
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

interface AdminHeaderNavProps {
  adminRole?: AdminRole;
}

export default function AdminHeaderNav({ adminRole }: AdminHeaderNavProps = {}) {
  const pathname = usePathname();
  const {
    pendingDoctorsCount,
    pendingPartnerRequests,
    pendingRenewals,
    pendingReviewsCount,
    contactMessagesCount,
  } = useAdminCounts();

  if (adminRole === "shop_owner") {
    return (
      <nav aria-label="Shop Navigation" className="hidden min-[992px]:flex items-center space-x-2">
        <Link
          prefetch={false}
          href="/admin/products"
          aria-current={pathname.startsWith("/admin/products") ? "page" : undefined}
          className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 ${
            pathname.startsWith("/admin/products")
              ? "text-primary font-bold bg-primary/10"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
          }`}
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>প্রোডাক্ট শপ</span>
          {pathname.startsWith("/admin/products") && (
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

  const isMembersActive =
    pathname.startsWith("/admin/members") ||
    pathname.startsWith("/admin/renewals") ||
    pathname.startsWith("/admin/transactions") ||
    pathname.startsWith("/admin/hospital-bills") ||
    pathname.startsWith("/admin/analytics") ||
    pathname.startsWith("/admin/reviews");

  const isNetworkActive =
    pathname.startsWith("/admin/doctors") ||
    pathname.startsWith("/admin/partners") ||
    pathname.startsWith("/admin/partner-requests");

  const isServicesActive =
    pathname.startsWith("/admin/emergency") ||
    pathname.startsWith("/admin/health-tips") ||
    pathname.startsWith("/admin/blogs") ||
    pathname.startsWith("/admin/products");

  const isSystemActive =
    pathname.startsWith("/admin/staff") ||
    pathname.startsWith("/admin/broadcast") ||
    pathname.startsWith("/admin/notifications") ||
    pathname.startsWith("/admin/messages") ||
    pathname.startsWith("/admin/settings") ||
    pathname.startsWith("/admin/import") ||
    pathname.startsWith("/admin/pwa");

  return (
    <nav aria-label="Admin Navigation" className="hidden min-[992px]:flex items-center space-x-1">
      {/* 1. Dashboard Link */}
      <Link
        prefetch={false}
        href="/admin"
        aria-current={pathname === "/admin" ? "page" : undefined}
        className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 ${
          pathname === "/admin"
            ? "text-primary font-bold bg-primary/10"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        <LayoutDashboard className="h-3.5 w-3.5" />
        <span>ড্যাশবোর্ড</span>
        {pathname === "/admin" && (
          <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary" />
        )}
      </Link>

      {/* 2. Members & Billing Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger
          className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 outline-hidden cursor-pointer select-none ${
            isMembersActive
              ? "text-primary font-bold bg-primary/10"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
          }`}
        >
          <Users className="h-3.5 w-3.5" />
          <span>সদস্য ও লেনদেন</span>
          {(pendingRenewals > 0 || pendingReviewsCount > 0) && (
            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
          )}
          <ChevronDown className="h-3 w-3 opacity-70" />
          {isMembersActive && (
            <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary" />
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="w-68 p-1.5 bg-background dark:bg-slate-900 border border-border shadow-xl rounded-2xl space-y-1 z-50"
        >
          <AdminNavDropdownItem
            href="/admin/members"
            icon={Users}
            iconBg="bg-indigo-500/15"
            iconColor="text-indigo-600 dark:text-indigo-400"
            title="সদস্য তালিকা"
            description="নিবন্ধিত সদস্যদের তথ্য ও কার্ড"
            active={pathname.startsWith("/admin/members")}
          />
          <AdminNavDropdownItem
            href="/admin/renewals"
            icon={RotateCcw}
            iconBg="bg-purple-500/15"
            iconColor="text-purple-600 dark:text-purple-400"
            title="নবায়ন আবেদন"
            description="মেম্বারশিপ নবায়ন অনুমোদন"
            badge={pendingRenewals > 0 ? `${toBanglaNums(pendingRenewals)} পেন্ডিং` : null}
            badgeVariant="amber"
            active={pathname.startsWith("/admin/renewals")}
          />
          <AdminNavDropdownItem
            href="/admin/reviews"
            icon={Star}
            iconBg="bg-amber-500/15"
            iconColor="text-amber-600 dark:text-amber-400"
            title="সদস্য রিভিউ"
            description="পার্টনার হাসপাতাল রেটিং ও রিভিউ"
            badge={pendingReviewsCount > 0 ? `${toBanglaNums(pendingReviewsCount)} পেন্ডিং` : null}
            badgeVariant="amber"
            active={pathname.startsWith("/admin/reviews")}
          />
          <AdminNavDropdownItem
            href="/admin/transactions"
            icon={Receipt}
            iconBg="bg-teal-500/15"
            iconColor="text-teal-600 dark:text-teal-400"
            title="লেনদেন লগ"
            description="ডিসকাউন্ট ও সেভিংস ট্রানজেকশন"
            active={pathname.startsWith("/admin/transactions")}
          />
          <AdminNavDropdownItem
            href="/admin/hospital-bills"
            icon={Wallet}
            iconBg="bg-emerald-500/15"
            iconColor="text-emerald-600 dark:text-emerald-400"
            title="হাসপাতাল বিল কালেকশন"
            description="রেফারেল কমিশন ও বিল আদায়"
            badge="নতুন"
            badgeVariant="primary"
            active={pathname.startsWith("/admin/hospital-bills")}
          />
          <AdminNavDropdownItem
            href="/admin/analytics"
            icon={TrendingUp}
            iconBg="bg-emerald-500/15"
            iconColor="text-emerald-600 dark:text-emerald-400"
            title="আর্থিক ও রাজস্ব অ্যানালিটিক্স"
            description="সাবস্ক্রিপশন ফি, রিটেনশন ও পার্টনার সাশ্রয়"
            active={pathname.startsWith("/admin/analytics")}
          />
        </DropdownMenuContent>
      </DropdownMenu>

      {/* 3. Medical Network Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger
          className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 outline-hidden cursor-pointer select-none ${
            isNetworkActive
              ? "text-primary font-bold bg-primary/10"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          <span>মেডিকেল নেটওয়ার্ক</span>
          {(pendingPartnerRequests > 0 || pendingDoctorsCount > 0) && (
            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
          )}
          <ChevronDown className="h-3 w-3 opacity-70" />
          {isNetworkActive && (
            <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary" />
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="w-68 p-1.5 bg-background dark:bg-slate-900 border border-border shadow-xl rounded-2xl space-y-1 z-50"
        >
          <AdminNavDropdownItem
            href="/admin/doctors"
            icon={Stethoscope}
            iconBg="bg-blue-500/15"
            iconColor="text-blue-600 dark:text-blue-400"
            title="ডাক্তার তালিকা"
            description="বিশেষজ্ঞ ডাক্তার ও চেম্বার শিডিউল"
            badge={pendingDoctorsCount > 0 ? `${toBanglaNums(pendingDoctorsCount)} পেন্ডিং` : null}
            badgeVariant="amber"
            active={pathname.startsWith("/admin/doctors")}
          />
          <AdminNavDropdownItem
            href="/admin/partners?category=hospital"
            icon={Building2}
            iconBg="bg-emerald-500/15"
            iconColor="text-emerald-600 dark:text-emerald-400"
            title="পার্টনার হাসপাতাল"
            description="চুক্তিবদ্ধ হাসপাতাল ও ক্লিনিক নেটওয়ার্ক"
            active={pathname.startsWith("/admin/partners")}
          />
          <AdminNavDropdownItem
            href="/admin/partners?category=diagnostic"
            icon={Activity}
            iconBg="bg-sky-500/15"
            iconColor="text-sky-600 dark:text-sky-400"
            title="ডায়াগনস্টিক সেন্টার"
            description="ল্যাব ও প্যাথলজি টেস্ট সুবিধা"
            active={false}
          />
          <AdminNavDropdownItem
            href="/admin/partners?category=pharmacy"
            icon={Pill}
            iconBg="bg-purple-500/15"
            iconColor="text-purple-600 dark:text-purple-400"
            title="ফার্মেসি নেটওয়ার্ক"
            description="চুক্তিবদ্ধ ঔষধের দোকান ও ডিসকাউন্ট"
            active={false}
          />
          <AdminNavDropdownItem
            href="/admin/partner-requests"
            icon={FileCheck}
            iconBg="bg-amber-500/15"
            iconColor="text-amber-600 dark:text-amber-400"
            title="অংশীদার আবেদন"
            description="নতুন চিকিৎসাকেন্দ্রের আবেদন"
            badge={pendingPartnerRequests > 0 ? `${toBanglaNums(pendingPartnerRequests)} পেন্ডিং` : null}
            badgeVariant="amber"
            active={pathname.startsWith("/admin/partner-requests")}
          />
        </DropdownMenuContent>
      </DropdownMenu>

      {/* 4. Services & Content Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger
          className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 outline-hidden cursor-pointer select-none ${
            isServicesActive
              ? "text-primary font-bold bg-primary/10"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
          }`}
        >
          <Siren className="h-3.5 w-3.5" />
          <span>সেবা ও কন্টেন্ট</span>
          <ChevronDown className="h-3 w-3 opacity-70" />
          {isServicesActive && (
            <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary" />
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="w-64 p-1.5 bg-background dark:bg-slate-900 border border-border shadow-xl rounded-2xl space-y-1 z-50"
        >
          <AdminNavDropdownItem
            href="/admin/emergency"
            icon={Siren}
            iconBg="bg-rose-500/15"
            iconColor="text-rose-600 dark:text-rose-400"
            title="জরুরি সেবা"
            description="রক্তদাতা, অ্যাম্বুলেন্স ও অক্সিজেন"
            active={pathname.startsWith("/admin/emergency")}
          />
          <AdminNavDropdownItem
            href="/admin/health-tips"
            icon={BookOpen}
            iconBg="bg-primary/15"
            iconColor="text-primary"
            title="স্বাস্থ্য টিপস"
            description="স্বাস্থ্য বিষয়ক ব্লগ ও আর্টিকেল"
            active={pathname.startsWith("/admin/health-tips")}
          />
          <AdminNavDropdownItem
            href="/admin/blogs"
            icon={Newspaper}
            iconBg="bg-indigo-500/15"
            iconColor="text-indigo-600 dark:text-indigo-400"
            title="ব্লগ পোস্ট"
            description="হাসপাতাল রিভিউ ও ব্লগ আর্টিকেল"
            active={pathname.startsWith("/admin/blogs") || pathname.startsWith("/admin/blog")}
          />
          <AdminNavDropdownItem
            href="/admin/products"
            icon={ShoppingBag}
            iconBg="bg-emerald-500/15"
            iconColor="text-emerald-600 dark:text-emerald-400"
            title="প্রোডাক্ট শপ"
            description="স্বাস্থ্যসেবা প্রোডাক্ট ও ইনভেন্টরি"
            active={pathname.startsWith("/admin/products")}
          />
        </DropdownMenuContent>
      </DropdownMenu>

      {/* 5. System & Support Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger
          className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 outline-hidden cursor-pointer select-none ${
            isSystemActive
              ? "text-primary font-bold bg-primary/10"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
          }`}
        >
          <Settings className="h-3.5 w-3.5" />
          <span>সিস্টেম ও সাপোর্ট</span>
          {contactMessagesCount > 0 && (
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          )}
          <ChevronDown className="h-3 w-3 opacity-70" />
          {isSystemActive && (
            <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-primary" />
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="w-64 p-1.5 bg-background dark:bg-slate-900 border border-border shadow-xl rounded-2xl space-y-1 z-50"
        >
          <AdminNavDropdownItem
            href="/admin/broadcast"
            icon={Radio}
            iconBg="bg-primary/15"
            iconColor="text-primary"
            title="ব্রডকাস্ট ক্যাম্পেইন"
            description="এসএমএস ও ইমেইল নোটিশ প্রেরণ"
            active={pathname.startsWith("/admin/broadcast")}
          />
          <AdminNavDropdownItem
            href="/admin/notifications"
            icon={Bell}
            iconBg="bg-amber-500/15"
            iconColor="text-amber-600 dark:text-amber-400"
            title="বিজ্ঞপ্তি ও অ্যালার্ট"
            description="নতুন আবেদন ও নোটিফিকেশন"
            active={pathname.startsWith("/admin/notifications")}
          />
          <AdminNavDropdownItem
            href="/admin/messages"
            icon={Mail}
            iconBg="bg-rose-500/15"
            iconColor="text-rose-600 dark:text-rose-400"
            title="যোগাযোগের বার্তা"
            description="ভিজিটর অনুসন্ধান ও বার্তা"
            badge={contactMessagesCount > 0 ? toBanglaNums(contactMessagesCount) : null}
            badgeVariant="primary"
            active={pathname.startsWith("/admin/messages")}
          />
          <AdminNavDropdownItem
            href="/admin/pwa"
            icon={Smartphone}
            iconBg="bg-emerald-500/15"
            iconColor="text-emerald-600 dark:text-emerald-400"
            title="PWA অ্যানালিটিক্স"
            description="অ্যাপ ইনস্টল ও সক্রিয় পরিসংখ্যান"
            active={pathname.startsWith("/admin/pwa")}
          />
          <AdminNavDropdownItem
            href="/admin/import"
            icon={UploadCloud}
            iconBg="bg-blue-500/15"
            iconColor="text-blue-600 dark:text-blue-400"
            title="বাল্ক ডেটা ইম্পোর্ট"
            description="ডাক্তার ও প্রতিষ্ঠান এক্সেল ইম্পোর্ট"
            active={pathname.startsWith("/admin/import")}
          />
          <AdminNavDropdownItem
            href="/admin/staff"
            icon={ShieldCheck}
            iconBg="bg-purple-500/15"
            iconColor="text-purple-600 dark:text-purple-400"
            title="এডমিন ও স্টাফ (RBAC)"
            description="রোল পারমিশন ও এক্সেস কন্ট্রোল"
            active={pathname.startsWith("/admin/staff")}
          />
          <AdminNavDropdownItem
            href="/admin/settings"
            icon={Settings}
            iconBg="bg-slate-500/15"
            iconColor="text-slate-600 dark:text-slate-400"
            title="সিস্টেম সেটিংস"
            description="ফি, পেমেন্ট নম্বর ও নোটিশ"
            active={pathname.startsWith("/admin/settings")}
          />
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
}
