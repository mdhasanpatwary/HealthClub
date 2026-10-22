"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { ChevronDown } from "lucide-react";

const ServicesDropdownMenu = dynamic(() => import("./ServicesDropdownMenu"), {
  loading: () => (
    <button
      type="button"
      className="relative inline-flex items-center gap-1 rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all duration-200 outline-hidden select-none"
    >
      <span>সেবাসমূহ</span>
      <ChevronDown className="h-3.5 w-3.5 opacity-70" />
    </button>
  ),
  ssr: true,
});

export default function PublicHeaderNav() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    if (path === "/emergency") return pathname === "/emergency";
    return pathname.startsWith(path);
  };

  const isServicesActive =
    pathname.startsWith("/emergency") ||
    isActive("/symptoms") ||
    isActive("/tests") ||
    isActive("/health-tools") ||
    isActive("/health-tips") ||
    isActive("/become-partner");

  return (
    <nav aria-label="Main Navigation" className="hidden min-[992px]:flex items-center space-x-0.5 lg:space-x-1">
      {/* 1. Home */}
      <Link
        href="/"
        prefetch={false}
        aria-current={isActive("/") ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 ${
          isActive("/")
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        হোম
        {isActive("/") && (
          <span className="absolute bottom-1 left-2.5 lg:left-3 right-2.5 lg:right-3 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 2. Consultants / Doctors */}
      <Link
        href="/consultants"
        prefetch={false}
        aria-current={isActive("/consultants") ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 ${
          isActive("/consultants")
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        ডাক্তার ও কনসালট্যান্টস
        {isActive("/consultants") && (
          <span className="absolute bottom-1 left-2.5 lg:left-3 right-2.5 lg:right-3 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 3. Partner Hospitals */}
      <Link
        href="/partner-hospitals"
        prefetch={false}
        aria-current={isActive("/partner-hospitals") ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 ${
          isActive("/partner-hospitals")
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        পার্টনার হাসপাতাল
        {isActive("/partner-hospitals") && (
          <span className="absolute bottom-1 left-2.5 lg:left-3 right-2.5 lg:right-3 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 4. Health Blog */}
      <Link
        href="/blog"
        prefetch={false}
        aria-current={isActive("/blog") ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 ${
          isActive("/blog")
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        স্বাস্থ্য ব্লগ
        {isActive("/blog") && (
          <span className="absolute bottom-1 left-2.5 lg:left-3 right-2.5 lg:right-3 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 5. Shop */}
      <Link
        href="/shop"
        prefetch={false}
        aria-current={isActive("/shop") ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 ${
          isActive("/shop")
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        শপ
        {isActive("/shop") && (
          <span className="absolute bottom-1 left-2.5 lg:left-3 right-2.5 lg:right-3 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 6. Services Dropdown (2-Column Desktop Grid) */}
      <ServicesDropdownMenu
        isServicesActive={isServicesActive}
        pathname={pathname}
      />

      {/* 6. Membership */}
      <Link
        href="/membership"
        aria-current={isActive("/membership") ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 ${
          isActive("/membership")
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        মেম্বারশিপ প্ল্যান
        {isActive("/membership") && (
          <span className="absolute bottom-1 left-2.5 lg:left-3 right-2.5 lg:right-3 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>

      {/* 7. Contact */}
      <Link
        href="/contact"
        aria-current={isActive("/contact") ? "page" : undefined}
        className={`relative rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 ${
          isActive("/contact")
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        যোগাযোগ
        {isActive("/contact") && (
          <span className="absolute bottom-1 left-2.5 lg:left-3 right-2.5 lg:right-3 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </Link>
    </nav>
  );
}
