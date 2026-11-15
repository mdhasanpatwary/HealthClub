"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { ChevronDown } from "lucide-react";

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

export default function PublicHeaderNav() {
  const pathname = usePathname();

  const isHomeActive = pathname === "/";
  const isConsultantsActive = pathname.startsWith("/consultants");
  const isPartnerHospitalsActive = pathname.startsWith("/partner-hospitals");
  const isEmergencyActive =
    pathname === "/emergency" ||
    (pathname.startsWith("/emergency") && !pathname.startsWith("/emergency/first-aid"));
  const isBlogActive = pathname.startsWith("/blog");
  const isShopActive = pathname.startsWith("/shop");
  const isProbashiActive = pathname.startsWith("/probashi");
  const isMembershipActive = pathname.startsWith("/membership");

  return (
    <nav aria-label="Main Navigation" className="hidden min-[992px]:flex items-center space-x-0.5 lg:space-x-1">
      {/* 1. Home Link */}
      <Link
        href="/"
        prefetch={false}
        aria-current={isHomeActive ? "page" : undefined}
        className={`relative rounded-lg px-2 lg:px-2.5 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isHomeActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        হোম
        {isHomeActive && (
          <span className="absolute bottom-1 left-2 lg:left-2.5 right-2 lg:right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 2. Doctor Directory */}
      <Link
        href="/consultants"
        prefetch={false}
        aria-current={isConsultantsActive ? "page" : undefined}
        className={`relative rounded-lg px-2 lg:px-2.5 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isConsultantsActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        ডাক্তার
        {isConsultantsActive && (
          <span className="absolute bottom-1 left-2 lg:left-2.5 right-2 lg:right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 3. Partner Hospitals (High-Intent 3rd Most Visited Route) */}
      <Link
        href="/partner-hospitals"
        prefetch={false}
        aria-current={isPartnerHospitalsActive ? "page" : undefined}
        className={`relative rounded-lg px-2 lg:px-2.5 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isPartnerHospitalsActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        পার্টনার হাসপাতাল
        {isPartnerHospitalsActive && (
          <span className="absolute bottom-1 left-2 lg:left-2.5 right-2 lg:right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 4. Emergency 24/7 (High-Intent Service) */}
      <Link
        href="/emergency"
        prefetch={false}
        aria-current={isEmergencyActive ? "page" : undefined}
        className={`relative inline-flex items-center gap-1.5 rounded-lg px-2 lg:px-2.5 py-2 text-sm font-semibold transition-all duration-200 select-none ${
          isEmergencyActive
            ? "text-rose-600 dark:text-rose-400 font-bold bg-rose-500/10"
            : "text-muted-foreground hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10"
        }`}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
        </span>
        <span>জরুরি সেবা</span>
        {isEmergencyActive && (
          <span className="absolute bottom-1 left-2 lg:left-2.5 right-2 lg:right-2.5 h-0.5 rounded-full bg-rose-600 dark:bg-rose-400 animate-scale-in" />
        )}
      </Link>

      {/* 5. Health Blog (SEO Hub) */}
      <Link
        href="/blog"
        prefetch={false}
        aria-current={isBlogActive ? "page" : undefined}
        className={`relative rounded-lg px-2 lg:px-2.5 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isBlogActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        ব্লগ
        {isBlogActive && (
          <span className="absolute bottom-1 left-2 lg:left-2.5 right-2 lg:right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 6. Health Tools & Diagnostics Dropdown */}
      <HealthToolsNavDropdown pathname={pathname} />

      {/* 7. Medical Products Shop (E-commerce SEO) */}
      <Link
        href="/shop"
        prefetch={false}
        aria-current={isShopActive ? "page" : undefined}
        className={`relative rounded-lg px-2 lg:px-2.5 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isShopActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        শপ
        {isShopActive && (
          <span className="absolute bottom-1 left-2 lg:left-2.5 right-2 lg:right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 8. Probashi Care Desk */}
      <Link
        href="/probashi"
        prefetch={false}
        aria-current={isProbashiActive ? "page" : undefined}
        className={`relative inline-flex items-center gap-1 rounded-lg px-2 lg:px-2.5 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isProbashiActive
            ? "text-sky-600 dark:text-sky-400 font-bold bg-sky-500/10"
            : "text-muted-foreground hover:text-sky-600 dark:hover:text-sky-400 hover:bg-sky-500/10"
        }`}
      >
        <span className="text-xs">🌍</span>
        <span>প্রবাসী সেবা</span>
        {isProbashiActive && (
          <span className="absolute bottom-1 left-2 lg:left-2.5 right-2 lg:right-2.5 h-0.5 rounded-full bg-sky-600 dark:bg-sky-400 animate-scale-in" />
        )}
      </Link>

      {/* 9. Membership Plan */}
      <Link
        href="/membership"
        prefetch={false}
        aria-current={isMembershipActive ? "page" : undefined}
        className={`relative rounded-lg px-2 lg:px-2.5 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isMembershipActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        মেম্বারশিপ
        {isMembershipActive && (
          <span className="absolute bottom-1 left-2 lg:left-2.5 right-2 lg:right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>
    </nav>
  );
}
