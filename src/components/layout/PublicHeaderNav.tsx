"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { ChevronDown } from "lucide-react";
import type { SiteLocale } from "@/lib/seo/rootLayoutConfig";

const HealthToolsNavDropdown = dynamic(() => import("./HealthToolsNavDropdown"), {
  loading: () => (
    <button
      type="button"
      className="relative inline-flex items-center gap-1 rounded-lg px-2 lg:px-2.5 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all duration-200 outline-hidden select-none"
    >
      <span>টুলস ও টেস্ট</span>
      <ChevronDown className="h-3.5 w-3.5 opacity-70" />
    </button>
  ),
  ssr: true,
});

const MoreNavDropdown = dynamic(() => import("./MoreNavDropdown"), {
  loading: () => (
    <button
      type="button"
      className="relative inline-flex items-center gap-1 rounded-lg px-2 lg:px-2.5 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all duration-200 outline-hidden select-none"
    >
      <span>আরও</span>
      <ChevronDown className="h-3.5 w-3.5 opacity-70" />
    </button>
  ),
  ssr: true,
});

export default function PublicHeaderNav({ locale }: { locale?: SiteLocale }) {
  const pathname = usePathname();
  const activeLocale: SiteLocale =
    locale ?? (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "bn");
  const isEn = activeLocale === "en";

  const isHomeActive = isEn ? pathname === "/en" : pathname === "/";
  const isConsultantsActive =
    pathname.startsWith("/consultants") || pathname.startsWith("/en/consultants");
  const isPartnerHospitalsActive =
    pathname.startsWith("/partner-hospitals") || pathname.startsWith("/en/partner-hospitals");
  const isMembershipActive =
    pathname.startsWith("/membership") || pathname.startsWith("/en/membership");
  const isEmergencyActive =
    pathname === "/emergency" ||
    pathname === "/en/emergency" ||
    (pathname.startsWith("/emergency") && !pathname.startsWith("/emergency/first-aid")) ||
    (pathname.startsWith("/en/emergency") && !pathname.startsWith("/en/emergency/first-aid"));

  return (
    <nav
      aria-label={isEn ? "Primary navigation" : "প্রধান নেভিগেশন"}
      className="hidden min-[992px]:flex items-center space-x-0.5 lg:space-x-1"
    >
      {/* 0. Home */}
      <Link
        href={isEn ? "/en" : "/"}
        prefetch={false}
        aria-current={isHomeActive ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isHomeActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        {isEn ? "Home" : "হোম"}
        {isHomeActive && (
          <span className="absolute bottom-1 left-2.5 right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 1. Doctor Directory */}
      <Link
        href={isEn ? "/en/consultants" : "/consultants"}
        prefetch={false}
        aria-current={isConsultantsActive ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isConsultantsActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        {isEn ? "Doctors" : "ডাক্তার"}
        {isConsultantsActive && (
          <span className="absolute bottom-1 left-2.5 right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 2. Partner Hospitals (High-Intent 2nd Most Visited Route) */}
      <Link
        href={isEn ? "/en/partner-hospitals" : "/partner-hospitals"}
        prefetch={false}
        aria-current={isPartnerHospitalsActive ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isPartnerHospitalsActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        {isEn ? "Hospitals" : "হাসপাতাল"}
        {isPartnerHospitalsActive && (
          <span className="absolute bottom-1 left-2.5 right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 3. Membership (Core Offering) */}
      <Link
        href={isEn ? "/en/membership" : "/membership"}
        prefetch={false}
        aria-current={isMembershipActive ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isMembershipActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        {isEn ? "Membership" : "মেম্বারশিপ"}
        {isMembershipActive && (
          <span className="absolute bottom-1 left-2.5 right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 4. Emergency 24/7 (High-Intent Service) */}
      <Link
        href={isEn ? "/en/emergency" : "/emergency"}
        prefetch={false}
        aria-current={isEmergencyActive ? "page" : undefined}
        className={`relative inline-flex items-center gap-1.5 rounded-lg px-2.5 lg:px-3 py-2 text-sm font-semibold transition-all duration-200 select-none ${
          isEmergencyActive
            ? "text-rose-600 dark:text-rose-400 font-bold bg-rose-500/10"
            : "text-muted-foreground hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10"
        }`}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
        </span>
        <span>{isEn ? "Emergency" : "জরুরি সেবা"}</span>
        {isEmergencyActive && (
          <span className="absolute bottom-1 left-2.5 right-2.5 h-0.5 rounded-full bg-rose-600 dark:bg-rose-400 animate-scale-in" />
        )}
      </Link>

      {/* 5. Health Tools & Diagnostics Dropdown */}
      <HealthToolsNavDropdown pathname={pathname} locale={activeLocale} />

      {/* 6. More Services Dropdown (Shop, Blog, Probashi, Become Partner) */}
      <MoreNavDropdown pathname={pathname} locale={activeLocale} />
    </nav>
  );
}
