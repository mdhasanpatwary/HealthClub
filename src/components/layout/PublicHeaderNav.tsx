"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Siren, Activity, FlaskConical, Calculator, BookOpen, ShoppingBag, Building2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function PublicHeaderNav() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  const isServicesActive =
    isActive("/emergency") ||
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

      {/* 5. Services Dropdown (Emergency, Calculators, Health Tips) */}
      <DropdownMenu>
        <DropdownMenuTrigger
          className={`relative inline-flex items-center gap-1 rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 outline-hidden cursor-pointer select-none ${
            isServicesActive
              ? "text-primary font-bold"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
          }`}
        >
          <span>সেবাসমূহ</span>
          <ChevronDown className="h-3.5 w-3.5 opacity-70" />
          {isServicesActive && (
            <span className="absolute bottom-1 left-2.5 lg:left-3 right-2.5 lg:right-3 h-0.5 rounded-full bg-primary animate-scale-in" />
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          className="w-64 p-1.5 bg-background dark:bg-slate-900 border border-border shadow-xl rounded-2xl space-y-1 z-50"
        >
          <DropdownMenuItem className="p-0 rounded-xl focus:bg-transparent cursor-pointer focus:outline-hidden">
            <Link
              href="/emergency"
              prefetch={false}
              aria-current={isActive("/emergency") ? "page" : undefined}
              className="flex items-center gap-3 w-full p-2.5 rounded-xl transition-colors duration-150 hover:bg-rose-500/10 dark:hover:bg-rose-950/40 text-foreground group"
            >
              <div className="h-8 w-8 rounded-xl bg-rose-500/15 dark:bg-rose-500/25 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Siren className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="block text-xs font-bold text-foreground group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors truncate">
                  জরুরি সেবা
                </span>
                <span className="block text-[11px] text-muted-foreground group-hover:text-foreground/80 dark:group-hover:text-slate-300 font-normal transition-colors truncate">
                  রক্তদাতা ও অ্যাম্বুলেন্স
                </span>
              </div>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem className="p-0 rounded-xl focus:bg-transparent cursor-pointer focus:outline-hidden">
            <Link
              href="/symptoms"
              prefetch={false}
              aria-current={isActive("/symptoms") ? "page" : undefined}
              className="flex items-center gap-3 w-full p-2.5 rounded-xl transition-colors duration-150 hover:bg-teal-500/10 dark:hover:bg-teal-950/40 text-foreground group"
            >
              <div className="h-8 w-8 rounded-xl bg-teal-500/15 dark:bg-teal-500/25 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Activity className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="block text-xs font-bold text-foreground group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors truncate">
                  লক্ষণ নির্দেশিকা
                </span>
                <span className="block text-[11px] text-muted-foreground group-hover:text-foreground/80 dark:group-hover:text-slate-300 font-normal transition-colors truncate">
                  লক্ষণ দেখে বিশেষজ্ঞ ডাক্তার
                </span>
              </div>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem className="p-0 rounded-xl focus:bg-transparent cursor-pointer focus:outline-hidden">
            <Link
              href="/tests"
              prefetch={false}
              aria-current={isActive("/tests") ? "page" : undefined}
              className="flex items-center gap-3 w-full p-2.5 rounded-xl transition-colors duration-150 hover:bg-emerald-500/10 dark:hover:bg-emerald-950/40 text-foreground group"
            >
              <div className="h-8 w-8 rounded-xl bg-emerald-500/15 dark:bg-emerald-500/25 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <FlaskConical className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="block text-xs font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                  ডায়াগনস্টিক টেস্ট হাব
                </span>
                <span className="block text-[11px] text-muted-foreground group-hover:text-foreground/80 dark:group-hover:text-slate-300 font-normal transition-colors truncate">
                  ৬০+ টেস্টের প্রস্তুতি ও খরচ
                </span>
              </div>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem className="p-0 rounded-xl focus:bg-transparent cursor-pointer focus:outline-hidden">
            <Link
              href="/health-tools"
              prefetch={false}
              aria-current={isActive("/health-tools") ? "page" : undefined}
              className="flex items-center gap-3 w-full p-2.5 rounded-xl transition-colors duration-150 hover:bg-cyan-500/10 dark:hover:bg-cyan-950/40 text-foreground group"
            >
              <div className="h-8 w-8 rounded-xl bg-cyan-500/15 dark:bg-cyan-500/25 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Calculator className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="block text-xs font-bold text-foreground group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors truncate">
                  হেলথ টুলস
                </span>
                <span className="block text-[11px] text-muted-foreground group-hover:text-foreground/80 dark:group-hover:text-slate-300 font-normal transition-colors truncate">
                  বিএমআই ও ক্যালোরি
                </span>
              </div>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem className="p-0 rounded-xl focus:bg-transparent cursor-pointer focus:outline-hidden">
            <Link
              href="/health-tips"
              prefetch={false}
              aria-current={isActive("/health-tips") ? "page" : undefined}
              className="flex items-center gap-3 w-full p-2.5 rounded-xl transition-colors duration-150 hover:bg-primary/10 dark:hover:bg-primary/20 text-foreground group"
            >
              <div className="h-8 w-8 rounded-xl bg-primary/15 dark:bg-primary/25 text-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <BookOpen className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="block text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                  স্বাস্থ্য টিপস
                </span>
                <span className="block text-[11px] text-muted-foreground group-hover:text-foreground/80 dark:group-hover:text-slate-300 font-normal transition-colors truncate">
                  ডাক্তারের পরামর্শ ও টিপস
                </span>
              </div>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem className="p-0 rounded-xl focus:bg-transparent cursor-pointer focus:outline-hidden">
            <Link
              href="/shop"
              prefetch={false}
              aria-current={isActive("/shop") ? "page" : undefined}
              className="flex items-center gap-3 w-full p-2.5 rounded-xl transition-colors duration-150 hover:bg-emerald-500/10 dark:hover:bg-emerald-950/40 text-foreground group"
            >
              <div className="h-8 w-8 rounded-xl bg-emerald-500/15 dark:bg-emerald-500/25 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <ShoppingBag className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="block text-xs font-bold text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                  প্রোডাক্ট শপ
                </span>
                <span className="block text-[11px] text-muted-foreground group-hover:text-foreground/80 dark:group-hover:text-slate-300 font-normal transition-colors truncate">
                  মেডিকেল ডিভাইস ও সামগ্রী
                </span>
              </div>
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem className="p-0 rounded-xl focus:bg-transparent cursor-pointer focus:outline-hidden">
            <Link
              href="/become-partner"
              prefetch={false}
              aria-current={isActive("/become-partner") ? "page" : undefined}
              className="flex items-center gap-3 w-full p-2.5 rounded-xl transition-colors duration-150 hover:bg-blue-500/10 dark:hover:bg-blue-950/40 text-foreground group"
            >
              <div className="h-8 w-8 rounded-xl bg-blue-500/15 dark:bg-blue-500/25 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Building2 className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="block text-xs font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                  পার্টনার হোন
                </span>
                <span className="block text-[11px] text-muted-foreground group-hover:text-foreground/80 dark:group-hover:text-slate-300 font-normal transition-colors truncate">
                  হাসপাতাল ও ল্যাব অনবোর্ডিং
                </span>
              </div>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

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
