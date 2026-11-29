import { ComponentType } from "react";
import {
  Users, RotateCcw, Receipt, TrendingUp, Stethoscope,
  Building2, FileCheck, Siren, BookOpen, Mail, Bell, Settings,
  Smartphone, Activity, Pill, Radio, ShieldCheck,
  Newspaper, ShoppingBag, Star, UploadCloud,
  Wallet, PhoneCall, TrendingDown,
} from "lucide-react";
import { toBanglaNums } from "@/lib/utils";

export interface AdminNavBadgeContext {
  pendingRenewals?: number;
  pendingReviewsCount?: number;
  pendingPartnerRequests?: number;
  pendingDoctorsCount?: number;
  doctorsCount?: number;
  contactMessagesCount?: number;
}

export type BadgeVariant = "primary" | "amber" | "muted";

export interface AdminNavItemConfig {
  href: string;
  icon: ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  mobileIconColor: string;
  title: string;
  description: string;
  isActive: (pathname: string) => boolean;
  getBadge?: (ctx: AdminNavBadgeContext) => string | number | null;
  getBadgeVariant?: (ctx: AdminNavBadgeContext) => BadgeVariant;
}

export interface AdminNavCategoryConfig {
  id: string;
  title: string;
  icon: ComponentType<{ className?: string }>;
  dropdownWidthClass: string;
  hasPulsingBadge?: (ctx: AdminNavBadgeContext) => boolean;
  items: AdminNavItemConfig[];
}

export const ADMIN_NAV_CATEGORIES: AdminNavCategoryConfig[] = [
  {
    id: "members",
    title: "সদস্য ও লেনদেন",
    icon: Users,
    dropdownWidthClass: "w-68",
    hasPulsingBadge: (ctx) => (ctx.pendingRenewals ?? 0) > 0 || (ctx.pendingReviewsCount ?? 0) > 0,
    items: [
      {
        href: "/admin/members",
        icon: Users,
        iconBg: "bg-indigo-500/15",
        iconColor: "text-indigo-600 dark:text-indigo-400",
        mobileIconColor: "text-indigo-500",
        title: "সদস্য তালিকা",
        description: "নিবন্ধিত সদস্যদের তথ্য ও কার্ড",
        isActive: (p) => p.startsWith("/admin/members"),
      },
      {
        href: "/admin/renewals",
        icon: RotateCcw,
        iconBg: "bg-purple-500/15",
        iconColor: "text-purple-600 dark:text-purple-400",
        mobileIconColor: "text-purple-500",
        title: "নবায়ন আবেদন",
        description: "মেম্বারশিপ নবায়ন অনুমোদন",
        isActive: (p) => p.startsWith("/admin/renewals"),
        getBadge: (ctx) => ((ctx.pendingRenewals ?? 0) > 0 ? `${toBanglaNums(ctx.pendingRenewals!)} পেন্ডিং` : null),
        getBadgeVariant: () => "amber",
      },
      {
        href: "/admin/reviews",
        icon: Star,
        iconBg: "bg-amber-500/15",
        iconColor: "text-amber-600 dark:text-amber-400",
        mobileIconColor: "text-amber-500",
        title: "সদস্য রিভিউ",
        description: "পার্টনার হাসপাতাল রেটিং ও রিভিউ",
        isActive: (p) => p.startsWith("/admin/reviews"),
        getBadge: (ctx) => ((ctx.pendingReviewsCount ?? 0) > 0 ? `${toBanglaNums(ctx.pendingReviewsCount!)} পেন্ডিং` : null),
        getBadgeVariant: () => "amber",
      },
      {
        href: "/admin/transactions",
        icon: Receipt,
        iconBg: "bg-teal-500/15",
        iconColor: "text-teal-600 dark:text-teal-400",
        mobileIconColor: "text-teal-500",
        title: "লেনদেন লগ",
        description: "ডিসকাউন্ট ও সেভিংস ট্রানজেকশন",
        isActive: (p) => p.startsWith("/admin/transactions"),
      },
      {
        href: "/admin/hospital-bills",
        icon: Wallet,
        iconBg: "bg-emerald-500/15",
        iconColor: "text-emerald-600 dark:text-emerald-400",
        mobileIconColor: "text-emerald-500",
        title: "হাসপাতাল বিল কালেকশন",
        description: "রেফারেল কমিশন ও বিল আদায়",
        isActive: (p) => p.startsWith("/admin/hospital-bills"),
      },
      {
        href: "/admin/expenses",
        icon: TrendingDown,
        iconBg: "bg-rose-500/15",
        iconColor: "text-rose-600 dark:text-rose-400",
        mobileIconColor: "text-rose-500",
        title: "খরচ ব্যবস্থাপনা",
        description: "অফিস, স্টাফ ও পরিচালনা ব্যয় লগ",
        isActive: (p) => p.startsWith("/admin/expenses"),
        getBadge: () => "নতুন",
        getBadgeVariant: () => "primary",
      },
      {
        href: "/admin/analytics",
        icon: TrendingUp,
        iconBg: "bg-emerald-500/15",
        iconColor: "text-emerald-600 dark:text-emerald-400",
        mobileIconColor: "text-emerald-500",
        title: "আর্থিক ও রাজস্ব অ্যানালিটিক্স",
        description: "সাবস্ক্রিপশন ফি, রিটেনশন ও পার্টনার সাশ্রয়",
        isActive: (p) => p.startsWith("/admin/analytics"),
      },
    ],
  },
  {
    id: "network",
    title: "মেডিকেল নেটওয়ার্ক",
    icon: Building2,
    dropdownWidthClass: "w-68",
    hasPulsingBadge: (ctx) => (ctx.pendingPartnerRequests ?? 0) > 0 || (ctx.pendingDoctorsCount ?? 0) > 0,
    items: [
      {
        href: "/admin/doctors",
        icon: Stethoscope,
        iconBg: "bg-blue-500/15",
        iconColor: "text-blue-600 dark:text-blue-400",
        mobileIconColor: "text-blue-500",
        title: "ডাক্তার তালিকা",
        description: "বিশেষজ্ঞ ডাক্তার ও চেম্বার শিডিউল",
        isActive: (p) => p.startsWith("/admin/doctors"),
        getBadge: (ctx) => {
          if ((ctx.pendingDoctorsCount ?? 0) > 0) return `${toBanglaNums(ctx.pendingDoctorsCount!)} পেন্ডিং`;
          if ((ctx.doctorsCount ?? 0) > 0) return toBanglaNums(ctx.doctorsCount!);
          return null;
        },
        getBadgeVariant: (ctx) => ((ctx.pendingDoctorsCount ?? 0) > 0 ? "amber" : "muted"),
      },
      {
        href: "/admin/partners?category=hospital",
        icon: Building2,
        iconBg: "bg-emerald-500/15",
        iconColor: "text-emerald-600 dark:text-emerald-400",
        mobileIconColor: "text-emerald-500",
        title: "পার্টনার হাসপাতাল",
        description: "চুক্তিবদ্ধ হাসপাতাল ও ক্লিনিক নেটওয়ার্ক",
        isActive: (p) => p.startsWith("/admin/partners") && !p.includes("diagnostic") && !p.includes("pharmacy"),
      },
      {
        href: "/admin/partners?category=diagnostic",
        icon: Activity,
        iconBg: "bg-sky-500/15",
        iconColor: "text-sky-600 dark:text-sky-400",
        mobileIconColor: "text-sky-500",
        title: "ডায়াগনস্টিক সেন্টার",
        description: "ল্যাব ও প্যাথলজি টেস্ট সুবিধা",
        isActive: (p) => p.includes("category=diagnostic"),
      },
      {
        href: "/admin/partners?category=pharmacy",
        icon: Pill,
        iconBg: "bg-purple-500/15",
        iconColor: "text-purple-600 dark:text-purple-400",
        mobileIconColor: "text-purple-500",
        title: "ফার্মেসি নেটওয়ার্ক",
        description: "চুক্তিবদ্ধ ঔষধের দোকান ও ডিসকাউন্ট",
        isActive: (p) => p.includes("category=pharmacy"),
      },
      {
        href: "/admin/partner-requests",
        icon: FileCheck,
        iconBg: "bg-amber-500/15",
        iconColor: "text-amber-600 dark:text-amber-400",
        mobileIconColor: "text-amber-500",
        title: "অংশীদার আবেদন",
        description: "নতুন চিকিৎসাকেন্দ্রের আবেদন",
        isActive: (p) => p.startsWith("/admin/partner-requests"),
        getBadge: (ctx) => ((ctx.pendingPartnerRequests ?? 0) > 0 ? `${toBanglaNums(ctx.pendingPartnerRequests!)} পেন্ডিং` : null),
        getBadgeVariant: () => "amber",
      },
      {
        href: "/admin/calls",
        icon: PhoneCall,
        iconBg: "bg-indigo-500/15",
        iconColor: "text-indigo-600 dark:text-indigo-400",
        mobileIconColor: "text-indigo-500",
        title: "কল ট্র্যাকিং ও লিড",
        description: "ডাক্তার ও পার্টনারদের প্রাপ্ত কল হিসাব",
        isActive: (p) => p.startsWith("/admin/calls"),
        getBadge: () => "নতুন",
        getBadgeVariant: () => "primary",
      },
    ],
  },
  {
    id: "services",
    title: "সেবা ও কন্টেন্ট",
    icon: Siren,
    dropdownWidthClass: "w-64",
    items: [
      {
        href: "/admin/emergency",
        icon: Siren,
        iconBg: "bg-rose-500/15",
        iconColor: "text-rose-600 dark:text-rose-400",
        mobileIconColor: "text-rose-500",
        title: "জরুরি সেবা",
        description: "রক্তদাতা, অ্যাম্বুলেন্স ও অক্সিজেন",
        isActive: (p) => p.startsWith("/admin/emergency"),
      },
      {
        href: "/admin/health-tips",
        icon: BookOpen,
        iconBg: "bg-primary/15",
        iconColor: "text-primary",
        mobileIconColor: "text-primary",
        title: "স্বাস্থ্য টিপস",
        description: "স্বাস্থ্য বিষয়ক ব্লগ ও আর্টিকেল",
        isActive: (p) => p.startsWith("/admin/health-tips"),
      },
      {
        href: "/admin/blogs",
        icon: Newspaper,
        iconBg: "bg-indigo-500/15",
        iconColor: "text-indigo-600 dark:text-indigo-400",
        mobileIconColor: "text-indigo-500",
        title: "ব্লগ পোস্ট",
        description: "হাসপাতাল রিভিউ ও ব্লগ আর্টিকেল",
        isActive: (p) => p.startsWith("/admin/blogs") || p.startsWith("/admin/blog"),
      },
      {
        href: "/admin/products",
        icon: ShoppingBag,
        iconBg: "bg-emerald-500/15",
        iconColor: "text-emerald-600 dark:text-emerald-400",
        mobileIconColor: "text-emerald-500",
        title: "প্রোডাক্ট শপ",
        description: "স্বাস্থ্যসেবা প্রোডাক্ট ও ইনভেন্টরি",
        isActive: (p) => p.startsWith("/admin/products"),
      },
    ],
  },
  {
    id: "system",
    title: "সিস্টেম ও সাপোর্ট",
    icon: Settings,
    dropdownWidthClass: "w-64",
    hasPulsingBadge: (ctx) => (ctx.contactMessagesCount ?? 0) > 0,
    items: [
      {
        href: "/admin/broadcast",
        icon: Radio,
        iconBg: "bg-primary/15",
        iconColor: "text-primary",
        mobileIconColor: "text-primary",
        title: "ব্রডকাস্ট ক্যাম্পেইন",
        description: "এসএমএস ও ইমেইল নোটিশ প্রেরণ",
        isActive: (p) => p.startsWith("/admin/broadcast"),
      },
      {
        href: "/admin/notifications",
        icon: Bell,
        iconBg: "bg-amber-500/15",
        iconColor: "text-amber-600 dark:text-amber-400",
        mobileIconColor: "text-amber-500",
        title: "বিজ্ঞপ্তি ও অ্যালার্ট",
        description: "নতুন আবেদন ও নোটিফিকেশন",
        isActive: (p) => p.startsWith("/admin/notifications"),
      },
      {
        href: "/admin/messages",
        icon: Mail,
        iconBg: "bg-rose-500/15",
        iconColor: "text-rose-600 dark:text-rose-400",
        mobileIconColor: "text-rose-500",
        title: "যোগাযোগের বার্তা",
        description: "ভিজিটর অনুসন্ধান ও বার্তা",
        isActive: (p) => p.startsWith("/admin/messages"),
        getBadge: (ctx) => ((ctx.contactMessagesCount ?? 0) > 0 ? toBanglaNums(ctx.contactMessagesCount!) : null),
        getBadgeVariant: () => "primary",
      },
      {
        href: "/admin/pwa",
        icon: Smartphone,
        iconBg: "bg-emerald-500/15",
        iconColor: "text-emerald-600 dark:text-emerald-400",
        mobileIconColor: "text-emerald-500",
        title: "PWA অ্যানালিটিক্স",
        description: "অ্যাপ ইনস্টল ও সক্রিয় পরিসংখ্যান",
        isActive: (p) => p.startsWith("/admin/pwa"),
      },
      {
        href: "/admin/import",
        icon: UploadCloud,
        iconBg: "bg-blue-500/15",
        iconColor: "text-blue-600 dark:text-blue-400",
        mobileIconColor: "text-blue-500",
        title: "বাল্ক ডেটা ইম্পোর্ট",
        description: "ডাক্তার ও প্রতিষ্ঠান এক্সেল ইম্পোর্ট",
        isActive: (p) => p.startsWith("/admin/import"),
      },
      {
        href: "/admin/staff",
        icon: ShieldCheck,
        iconBg: "bg-purple-500/15",
        iconColor: "text-purple-600 dark:text-purple-400",
        mobileIconColor: "text-purple-500",
        title: "এডমিন ও স্টাফ (RBAC)",
        description: "রোল পারমিশন ও এক্সেস কন্ট্রোল",
        isActive: (p) => p.startsWith("/admin/staff"),
      },
      {
        href: "/admin/settings",
        icon: Settings,
        iconBg: "bg-slate-500/15",
        iconColor: "text-slate-600 dark:text-slate-400",
        mobileIconColor: "text-slate-500",
        title: "সিস্টেম সেটিংস",
        description: "ফি, পেমেন্ট নম্বর ও নোটিশ",
        isActive: (p) => p.startsWith("/admin/settings"),
      },
    ],
  },
];
