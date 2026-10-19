"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Siren, Activity, FlaskConical, Calculator, BookOpen, ShoppingBag, Building2, HeartPulse } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const SERVICES_ITEMS = [
  {
    href: "/emergency",
    title: "জরুরি সেবা",
    description: "রক্তদাতা ও অ্যাম্বুলেন্স",
    icon: Siren,
    iconBg: "bg-rose-500/15 dark:bg-rose-500/25",
    iconColor: "text-rose-600 dark:text-rose-400",
    hoverBg: "hover:bg-rose-500/10 dark:hover:bg-rose-950/40",
    hoverText: "group-hover:text-rose-600 dark:group-hover:text-rose-400",
  },
  {
    href: "/emergency/first-aid",
    title: "প্রাথমিক চিকিৎসা",
    description: "ফার্স্ট এইড গাইড ও প্রটোকল",
    icon: HeartPulse,
    iconBg: "bg-red-500/15 dark:bg-red-500/25",
    iconColor: "text-red-600 dark:text-red-400",
    hoverBg: "hover:bg-red-500/10 dark:hover:bg-red-950/40",
    hoverText: "group-hover:text-red-600 dark:group-hover:text-red-400",
  },
  {
    href: "/symptoms",
    title: "লক্ষণ নির্দেশিকা",
    description: "লক্ষণ দেখে বিশেষজ্ঞ ডাক্তার",
    icon: Activity,
    iconBg: "bg-teal-500/15 dark:bg-teal-500/25",
    iconColor: "text-teal-600 dark:text-teal-400",
    hoverBg: "hover:bg-teal-500/10 dark:hover:bg-teal-950/40",
    hoverText: "group-hover:text-teal-600 dark:group-hover:text-teal-400",
  },
  {
    href: "/tests",
    title: "ডায়াগনস্টিক টেস্ট হাব",
    description: "৬০+ টেস্টের প্রস্তুতি ও খরচ",
    icon: FlaskConical,
    iconBg: "bg-emerald-500/15 dark:bg-emerald-500/25",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    hoverBg: "hover:bg-emerald-500/10 dark:hover:bg-emerald-950/40",
    hoverText: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
  },
  {
    href: "/health-tools",
    title: "হেলথ টুলস",
    description: "বিএমআই ও ক্যালোরি",
    icon: Calculator,
    iconBg: "bg-cyan-500/15 dark:bg-cyan-500/25",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    hoverBg: "hover:bg-cyan-500/10 dark:hover:bg-cyan-950/40",
    hoverText: "group-hover:text-cyan-600 dark:group-hover:text-cyan-400",
  },
  {
    href: "/health-tips",
    title: "স্বাস্থ্য টিপস",
    description: "ডাক্তারের পরামর্শ ও টিপস",
    icon: BookOpen,
    iconBg: "bg-primary/15 dark:bg-primary/25",
    iconColor: "text-primary",
    hoverBg: "hover:bg-primary/10 dark:hover:bg-primary/20",
    hoverText: "group-hover:text-primary",
  },
  {
    href: "/shop",
    title: "প্রোডাক্ট শপ",
    description: "মেডিকেল ডিভাইস ও সামগ্রী",
    icon: ShoppingBag,
    iconBg: "bg-amber-500/15 dark:bg-amber-500/25",
    iconColor: "text-amber-600 dark:text-amber-400",
    hoverBg: "hover:bg-amber-500/10 dark:hover:bg-amber-950/40",
    hoverText: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
  },
  {
    href: "/become-partner",
    title: "পার্টনার হোন",
    description: "হাসপাতাল ও ল্যাব অনবোর্ডিং",
    icon: Building2,
    iconBg: "bg-blue-500/15 dark:bg-blue-500/25",
    iconColor: "text-blue-600 dark:text-blue-400",
    hoverBg: "hover:bg-blue-500/10 dark:hover:bg-blue-950/40",
    hoverText: "group-hover:text-blue-600 dark:group-hover:text-blue-400",
  },
];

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
          align="center"
          sideOffset={8}
          className="w-[520px] lg:w-[560px] p-2 bg-background/95 backdrop-blur-md dark:bg-slate-900/95 border border-border shadow-2xl rounded-2xl grid grid-cols-2 gap-1.5 z-50 animate-in fade-in-50 zoom-in-95 data-[side=bottom]:slide-in-from-top-2"
        >
          {SERVICES_ITEMS.map((item) => {
            const Icon = item.icon;
            const itemActive = isActive(item.href);
            return (
              <DropdownMenuItem
                key={item.href}
                className="p-0 rounded-xl focus:bg-transparent cursor-pointer focus:outline-hidden"
              >
                <Link
                  href={item.href}
                  prefetch={false}
                  aria-current={itemActive ? "page" : undefined}
                  className={`flex items-center gap-2.5 w-full p-2 rounded-xl transition-colors duration-150 text-foreground group ${
                    itemActive
                      ? "bg-primary/10 text-primary font-bold"
                      : `${item.hoverBg} hover:text-foreground`
                  }`}
                >
                  <div
                    className={`h-8 w-8 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span
                      className={`block text-xs font-bold text-foreground ${item.hoverText} transition-colors truncate`}
                    >
                      {item.title}
                    </span>
                    <span className="block text-[11px] text-muted-foreground group-hover:text-foreground/80 dark:group-hover:text-slate-300 font-normal transition-colors truncate">
                      {item.description}
                    </span>
                  </div>
                </Link>
              </DropdownMenuItem>
            );
          })}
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
