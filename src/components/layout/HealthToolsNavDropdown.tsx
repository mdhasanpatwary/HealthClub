"use client";

import Link from "next/link";
import {
  ChevronDown,
  FlaskConical,
  Activity,
  Pill,
  Calculator,
  HeartPulse,
  Sparkles,
  Handshake,
  PhoneCall,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { SiteLocale } from "@/lib/seo/rootLayoutConfig";

const TOOLS_ITEMS = [
  {
    href: "/tests",
    hrefEn: "/en/tests",
    title: "ডায়াগনস্টিক টেস্ট হাব",
    titleEn: "Diagnostic Tests Hub",
    description: "৬০+ টেস্টের প্রস্তুতি ও ফি",
    descriptionEn: "120+ lab test prices & prep",
    icon: FlaskConical,
    iconBg: "bg-teal-500/15 dark:bg-teal-500/25",
    iconColor: "text-teal-600 dark:text-teal-400",
    hoverBg: "hover:bg-teal-500/10 dark:hover:bg-teal-950/40",
    hoverText: "group-hover:text-teal-600 dark:group-hover:text-teal-400",
  },
  {
    href: "/symptoms",
    hrefEn: "/en/symptoms",
    title: "লক্ষণ নির্দেশিকা",
    titleEn: "Symptom Checker",
    description: "রোগের লক্ষণ অনুযায়ী বিশেষজ্ঞ",
    descriptionEn: "Find specialists by symptoms",
    icon: Activity,
    iconBg: "bg-cyan-500/15 dark:bg-cyan-500/25",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    hoverBg: "hover:bg-cyan-500/10 dark:hover:bg-cyan-950/40",
    hoverText: "group-hover:text-cyan-600 dark:group-hover:text-cyan-400",
  },
  {
    href: "/medicines",
    hrefEn: "/en/medicines",
    title: "ওষুধ নির্দেশিকা",
    titleEn: "Medicine Guide",
    description: "ব্যবহার, সঠিক ডোজ ও তথ্য",
    descriptionEn: "Dosage, safety & side effects",
    icon: Pill,
    iconBg: "bg-emerald-500/15 dark:bg-emerald-500/25",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    hoverBg: "hover:bg-emerald-500/10 dark:hover:bg-emerald-950/40",
    hoverText: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
  },
  {
    href: "/health-tools",
    hrefEn: "/en/health-tools",
    title: "হেলথ ক্যালকুলেটর",
    titleEn: "Health Calculators",
    description: "বিএমআই ও ক্যালোরি হিসাব",
    descriptionEn: "BMI, BP, sugar & pregnancy",
    icon: Calculator,
    iconBg: "bg-blue-500/15 dark:bg-blue-500/25",
    iconColor: "text-blue-600 dark:text-blue-400",
    hoverBg: "hover:bg-blue-500/10 dark:hover:bg-blue-950/40",
    hoverText: "group-hover:text-blue-600 dark:group-hover:text-blue-400",
  },
  {
    href: "/emergency/first-aid",
    hrefEn: "/en/emergency/first-aid",
    title: "প্রাথমিক চিকিৎসা",
    titleEn: "First-Aid Protocols",
    description: "লাইফ-সেভিং জরুরি প্রটোকল",
    descriptionEn: "Life-saving emergency guides",
    icon: HeartPulse,
    iconBg: "bg-rose-500/15 dark:bg-rose-500/25",
    iconColor: "text-rose-600 dark:text-rose-400",
    hoverBg: "hover:bg-rose-500/10 dark:hover:bg-rose-950/40",
    hoverText: "group-hover:text-rose-600 dark:group-hover:text-rose-400",
  },
  {
    href: "/health-tips",
    hrefEn: "/en/health-tips",
    title: "স্বাস্থ্য টিপস",
    titleEn: "Health Tips",
    description: "সুস্থ থাকার ডাক্তারি পরামর্শ",
    descriptionEn: "Daily preventive medical advice",
    icon: Sparkles,
    iconBg: "bg-amber-500/15 dark:bg-amber-500/25",
    iconColor: "text-amber-600 dark:text-amber-400",
    hoverBg: "hover:bg-amber-500/10 dark:hover:bg-amber-950/40",
    hoverText: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
  },
];

interface HealthToolsNavDropdownProps {
  pathname: string;
  locale?: SiteLocale;
}

export default function HealthToolsNavDropdown({
  pathname,
  locale,
}: HealthToolsNavDropdownProps) {
  const isEn =
    (locale ?? (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "bn")) === "en";
  const isItemActive = (path: string) => {
    return pathname.startsWith(path) || pathname.startsWith(`/en${path}`);
  };

  const isTriggerActive =
    TOOLS_ITEMS.some((item) => isItemActive(item.href)) ||
    isItemActive("/contact");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={`relative inline-flex items-center gap-1 rounded-lg px-2 lg:px-2.5 py-2 text-sm font-medium transition-all duration-200 outline-hidden cursor-pointer select-none ${
          isTriggerActive
            ? "text-primary font-bold"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        }`}
      >
        <span>{isEn ? "Tools & Tests" : "টুলস ও টেস্ট"}</span>
        <ChevronDown className="h-3.5 w-3.5 opacity-70" />
        {isTriggerActive && (
          <span className="absolute bottom-1 left-2 lg:left-2.5 right-2 lg:right-2.5 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={8}
        className="w-[480px] max-w-[calc(100vw-2rem)] p-2 bg-background/95 backdrop-blur-md dark:bg-slate-900/95 border border-border shadow-2xl rounded-2xl flex flex-col gap-1 z-50 animate-in fade-in-50 zoom-in-95 data-[side=bottom]:slide-in-from-top-2"
      >
        <div className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          {isEn ? "Diagnostic Tests & Health Tools" : "টেস্ট হাব ও স্বাস্থ্য টুলস"}
        </div>
        <div className="grid grid-cols-2 gap-1">
          {TOOLS_ITEMS.map((item) => {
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
                  className={`flex items-center gap-2.5 w-full p-2.5 rounded-xl transition-colors duration-150 text-foreground group ${
                    active
                      ? "bg-primary/10 text-primary font-bold"
                      : `${item.hoverBg} hover:text-foreground`
                  }`}
                >
                  <div
                    className={`h-9 w-9 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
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

        {/* Help & B2B Links */}
        <div className="mt-1 pt-2 border-t border-border/60 px-2.5 py-1 flex items-center justify-between text-xs text-muted-foreground">
          <Link
            href={isEn ? "/en/contact" : "/contact"}
            prefetch={false}
            className={`inline-flex items-center gap-1.5 font-semibold text-xs transition-colors ${
              isItemActive("/contact")
                ? "text-primary font-bold"
                : "text-muted-foreground hover:text-primary"
            }`}
          >
            <PhoneCall className="h-3.5 w-3.5 text-primary" />
            <span>{isEn ? "Contact & Support" : "যোগাযোগ ও সহায়তা"}</span>
          </Link>

          <Link
            href={isEn ? "/en/become-partner" : "/become-partner"}
            prefetch={false}
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline hover:text-primary-dark transition-colors text-xs"
          >
            <Handshake className="h-3.5 w-3.5" />
            <span>{isEn ? "Become Partner" : "পার্টনার আবেদন"}</span>
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
