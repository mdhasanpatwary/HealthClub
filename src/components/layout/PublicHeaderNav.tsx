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

export default function PublicHeaderNav() {
  const pathname = usePathname();

  const isConsultantsActive = pathname.startsWith("/consultants");
  const isPartnerHospitalsActive = pathname.startsWith("/partner-hospitals");
  const isEmergencyActive =
    pathname === "/emergency" ||
    (pathname.startsWith("/emergency") && !pathname.startsWith("/emergency/first-aid"));
  const isBlogActive = pathname.startsWith("/blog");

  return (
    <nav aria-label="প্রধান নেভিগেশন" className="hidden min-[992px]:flex items-center space-x-0.5 lg:space-x-1">
      {/* 1. Doctor Directory */}
      <Link
        href="/consultants"
        prefetch={false}
        aria-current={isConsultantsActive ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isConsultantsActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        ডাক্তার
        {isConsultantsActive && (
          <span className="absolute bottom-1 left-2.5 right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 2. Partner Hospitals (High-Intent 2nd Most Visited Route) */}
      <Link
        href="/partner-hospitals"
        prefetch={false}
        aria-current={isPartnerHospitalsActive ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isPartnerHospitalsActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        পার্টনার হাসপাতাল
        {isPartnerHospitalsActive && (
          <span className="absolute bottom-1 left-2.5 right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 3. Emergency 24/7 (High-Intent Service) */}
      <Link
        href="/emergency"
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
        <span>জরুরি সেবা</span>
        {isEmergencyActive && (
          <span className="absolute bottom-1 left-2.5 right-2.5 h-0.5 rounded-full bg-rose-600 dark:bg-rose-400 animate-scale-in" />
        )}
      </Link>

      {/* 4. Health Tools & Diagnostics Dropdown */}
      <HealthToolsNavDropdown pathname={pathname} />

      {/* 5. Health Blog (SEO Hub) */}
      <Link
        href="/blog"
        prefetch={false}
        aria-current={isBlogActive ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 select-none ${
          isBlogActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        ব্লগ
        {isBlogActive && (
          <span className="absolute bottom-1 left-2.5 right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 6. More Services Dropdown (Membership, Probashi, Shop, Become Partner) */}
      <MoreNavDropdown pathname={pathname} />
    </nav>
  );
}
