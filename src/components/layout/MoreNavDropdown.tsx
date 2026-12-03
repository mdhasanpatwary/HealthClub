"use client";

import Link from "next/link";
import {
  ChevronDown,
  ShoppingBag,
  Globe2,
  Handshake,
  Stethoscope,
  Info,
  BookOpen,
  CalendarCheck,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { SiteLocale } from "@/lib/seo/rootLayoutConfig";

const MORE_NAV_ITEMS = [
  {
    href: "/appointment",
    hrefEn: "/en/appointment",
    title: "ডাক্তার সিরিয়াল ও বুকিং",
    titleEn: "Doctor Appointments",
    description: "৩-ধাপে দ্রুত চেম্বার সিরিয়াল নিশ্চিতকরণ",
    descriptionEn: "3-step chamber serial booking",
    icon: CalendarCheck,
    iconBg: "bg-emerald-500/15 dark:bg-emerald-500/25",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    hoverBg: "hover:bg-emerald-500/10 dark:hover:bg-emerald-950/40",
    hoverText: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
  },
  {
    href: "/shop",
    hrefEn: "/en/shop",
    title: "মেডিকেল প্রোডাক্ট শপ",
    titleEn: "Medical Devices Shop",
    description: "বিপি মেশিন, ডায়াবেটিস স্ট্রিপ ও কিট",
    descriptionEn: "BP monitors, glucometers & kits",
    icon: ShoppingBag,
    iconBg: "bg-teal-500/15 dark:bg-teal-500/25",
    iconColor: "text-teal-600 dark:text-teal-400",
    hoverBg: "hover:bg-teal-500/10 dark:hover:bg-teal-950/40",
    hoverText: "group-hover:text-teal-600 dark:group-hover:text-teal-400",
  },
  {
    href: "/blog",
    hrefEn: "/en/blog",
    title: "স্বাস্থ্য ব্লগ ও গাইড",
    titleEn: "Healthcare Blog & Guides",
    description: "রোগ, চিকিৎসা ও স্বাস্থ্য সচেতনতা",
    descriptionEn: "Feni doctors, hospitals & test guides",
    icon: BookOpen,
    iconBg: "bg-emerald-500/15 dark:bg-emerald-500/25",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    hoverBg: "hover:bg-emerald-500/10 dark:hover:bg-emerald-950/40",
    hoverText: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
  },
  {
    href: "/probashi",
    hrefEn: "/en/probashi",
    title: "প্রবাসী সেবা ডেস্ক",
    titleEn: "Probashi Family Care Desk",
    description: "রেমিট্যান্স যোদ্ধাদের পরিবারের সেবা",
    descriptionEn: "Medical care for expat families",
    icon: Globe2,
    iconBg: "bg-sky-500/15 dark:bg-sky-500/25",
    iconColor: "text-sky-600 dark:text-sky-400",
    hoverBg: "hover:bg-sky-500/10 dark:hover:bg-sky-950/40",
    hoverText: "group-hover:text-sky-600 dark:group-hover:text-sky-400",
  },
  {
    href: "/become-partner",
    hrefEn: "/en/become-partner",
    title: "পার্টনার হোন",
    titleEn: "Partner With Us",
    description: "হাসপাতাল/ল্যাব পার্টনারশিপ আবেদন",
    descriptionEn: "Hospital & diagnostic center onboarding",
    icon: Handshake,
    iconBg: "bg-amber-500/15 dark:bg-amber-500/25",
    iconColor: "text-amber-600 dark:text-amber-400",
    hoverBg: "hover:bg-amber-500/10 dark:hover:bg-amber-950/40",
    hoverText: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
  },
];

interface MoreNavDropdownProps {
  pathname: string;
  locale?: SiteLocale;
}

export default function MoreNavDropdown({
  pathname,
  locale,
}: MoreNavDropdownProps) {
  const isEn =
    (locale ?? (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "bn")) === "en";
  const isItemActive = (path: string) => {
    return pathname.startsWith(path) || pathname.startsWith(`/en${path}`);
  };

  const isTriggerActive =
    MORE_NAV_ITEMS.some((item) => isItemActive(item.href)) ||
    isItemActive("/about-us") ||
    isItemActive("/doctor-registration");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={`relative inline-flex items-center gap-1 rounded-lg px-2 lg:px-2.5 py-2 text-sm font-medium transition-all duration-200 outline-hidden cursor-pointer select-none ${
          isTriggerActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        <span>{isEn ? "More" : "আরও"}</span>
        <ChevronDown className="h-3.5 w-3.5 opacity-70" />
        {isTriggerActive && (
          <span className="absolute bottom-1 left-2 lg:left-2.5 right-2 lg:right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-[360px] max-w-[calc(100vw-2rem)] p-2 bg-background/95 backdrop-blur-md dark:bg-slate-900/95 border border-border shadow-2xl rounded-2xl flex flex-col gap-1 z-50 animate-in fade-in-50 zoom-in-95 data-[side=bottom]:slide-in-from-top-2"
      >
        <div className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          {isEn ? "Additional Services & Resources" : "অতিরিক্ত সেবা ও প্ল্যাটফর্ম"}
        </div>
        <div className="grid grid-cols-1 gap-1">
          {MORE_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const targetHref = isEn && "hrefEn" in item && item.hrefEn ? item.hrefEn : item.href;
            const active = isItemActive(item.href);
            return (
              <DropdownMenuItem
                key={targetHref}
                className="p-0 rounded-xl focus:bg-transparent cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Link
                  href={targetHref}
                  prefetch={false}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-2.5 w-full p-2 rounded-xl transition-colors duration-150 text-foreground group ${
                    active
                      ? "bg-primary/10 text-primary font-bold"
                      : `${item.hoverBg} hover:text-foreground`
                  }`}
                >
                  <div
                    className={`h-8 w-8 rounded-lg ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span
                      className={`block text-xs font-bold text-foreground ${item.hoverText} transition-colors truncate`}
                    >
                      {isEn ? item.titleEn : item.title}
                    </span>
                    <span className="block text-[11px] text-muted-foreground group-hover:text-foreground/80 dark:group-hover:text-slate-300 font-normal transition-colors truncate">
                      {isEn ? item.descriptionEn : item.description}
                    </span>
                  </div>
                </Link>
              </DropdownMenuItem>
            );
          })}
        </div>

        {/* Quick Links at Bottom */}
        <div className="mt-1 pt-2 border-t border-border/60 px-2.5 py-1 flex items-center justify-between text-xs text-muted-foreground">
          <Link
            href={isEn ? "/en/about-us" : "/about-us"}
            prefetch={false}
            className={`inline-flex items-center gap-1 font-semibold text-xs transition-colors ${
              isItemActive("/about-us")
                ? "text-primary font-bold"
                : "text-muted-foreground hover:text-primary"
            }`}
          >
            <Info className="h-3.5 w-3.5 text-primary" />
            <span>{isEn ? "About Us" : "আমাদের সম্পর্কে"}</span>
          </Link>

          <Link
            href={isEn ? "/en/doctor-registration" : "/doctor-registration"}
            prefetch={false}
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline hover:text-primary-dark transition-colors text-xs"
          >
            <Stethoscope className="h-3.5 w-3.5" />
            <span>{isEn ? "Doctor Registration" : "ডাক্তার রেজিস্ট্রেশন"}</span>
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
