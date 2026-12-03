"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import {
  LayoutGrid,
  Scale,
  HeartPulse,
  Droplet,
  Flame,
  Baby,
  Heart,
  Activity,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export type HealthToolTabKey =
  | "all"
  | "body-age"
  | "bmi"
  | "bp-diabetes"
  | "water"
  | "calories"
  | "pregnancy"
  | "ovulation"
  | "child-growth"
  | "blood-sugar";

interface TabItem {
  key: HealthToolTabKey;
  href: string;
  labelBn: string;
  labelEn: string;
  icon: typeof Scale;
  activeColorClass: string;
}

const TABS: TabItem[] = [
  {
    key: "all",
    href: "/health-tools",
    labelBn: "সকল টুলস",
    labelEn: "All Tools",
    icon: LayoutGrid,
    activeColorClass: "bg-primary text-white border-primary shadow-xs",
  },
  {
    key: "body-age",
    href: "/health-tools/body-age-calculator",
    labelBn: "বডি বয়স কুইজ 🔥",
    labelEn: "Body Age",
    icon: Sparkles,
    activeColorClass: "bg-emerald-600 text-white border-emerald-600 shadow-xs",
  },
  {
    key: "ovulation",
    href: "/health-tools/ovulation-calculator",
    labelBn: "ওভুলেশন ও উর্বর দিন",
    labelEn: "Ovulation",
    icon: Heart,
    activeColorClass: "bg-rose-600 text-white border-rose-600 shadow-xs",
  },
  {
    key: "pregnancy",
    href: "/health-tools/pregnancy-calculator",
    labelBn: "গর্ভকালীন (EDD)",
    labelEn: "Pregnancy EDD",
    icon: Baby,
    activeColorClass: "bg-pink-600 text-white border-pink-600 shadow-xs",
  },
  {
    key: "child-growth",
    href: "/health-tools/child-growth-calculator",
    labelBn: "শিশুর বৃদ্ধি (WHO)",
    labelEn: "Child Growth",
    icon: Baby,
    activeColorClass: "bg-blue-600 text-white border-blue-600 shadow-xs",
  },
  {
    key: "blood-sugar",
    href: "/health-tools/blood-sugar-converter",
    labelBn: "সুগার কনভার্টার",
    labelEn: "Sugar Converter",
    icon: Activity,
    activeColorClass: "bg-emerald-600 text-white border-emerald-600 shadow-xs",
  },
  {
    key: "bmi",
    href: "/health-tools/bmi-calculator",
    labelBn: "বিএমআই ও ওজন",
    labelEn: "BMI & Weight",
    icon: Scale,
    activeColorClass: "bg-emerald-600 text-white border-emerald-600 shadow-xs",
  },
  {
    key: "bp-diabetes",
    href: "/health-tools/blood-pressure-evaluator",
    labelBn: "রক্তচাপ মূল্যায়ন",
    labelEn: "BP & Diabetes",
    icon: HeartPulse,
    activeColorClass: "bg-rose-600 text-white border-rose-600 shadow-xs",
  },
  {
    key: "water",
    href: "/health-tools/water-intake-calculator",
    labelBn: "পানির চাহিদা",
    labelEn: "Water Intake",
    icon: Droplet,
    activeColorClass: "bg-cyan-600 text-white border-cyan-600 shadow-xs",
  },
  {
    key: "calories",
    href: "/health-tools/calorie-calculator",
    labelBn: "ক্যালোরি (BMR)",
    labelEn: "Calories (BMR)",
    icon: Flame,
    activeColorClass: "bg-orange-600 text-white border-orange-600 shadow-xs",
  },
];

interface HealthToolsTabNavProps {
  activeTool?: HealthToolTabKey;
  locale?: "bn" | "en";
}

export function HealthToolsTabNav({ activeTool = "all", locale = "bn" }: HealthToolsTabNavProps) {
  const isEn = locale === "en";
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLAnchorElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    // Center active tab smoothly on initial load
    if (activeTabRef.current) {
      activeTabRef.current.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }

    const el = scrollContainerRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [activeTool]);

  const handleScroll = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = 240;
    el.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="sticky top-14 min-[992px]:top-16 z-30 w-full py-2 bg-background/95 backdrop-blur-md border-b border-border/40">
      <div className="relative mx-auto max-w-5xl px-3 sm:px-4 w-full">
        {/* Left Scroll Button (Desktop) */}
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label={isEn ? "Scroll left" : "বামে স্ক্রোল করুন"}
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-20 h-8 w-8 items-center justify-center rounded-full bg-background/95 border border-border shadow-md hover:bg-muted text-foreground transition-all"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        {/* Right Scroll Button (Desktop) */}
        {canScrollRight && (
          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label={isEn ? "Scroll right" : "ডানে স্ক্রোল করুন"}
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-20 h-8 w-8 items-center justify-center rounded-full bg-background/95 border border-border shadow-md hover:bg-muted text-foreground transition-all"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}

        {/* Scrollable Chip Row */}
        <div
          ref={scrollContainerRef}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth py-1 px-1 touch-pan-x"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTool === tab.key;
            const href = isEn ? `/en${tab.href}` : tab.href;

            return (
              <Link
                key={tab.key}
                ref={isActive ? activeTabRef : undefined}
                href={href}
                prefetch={false}
                className={`flex-none shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap border ${
                  isActive
                    ? tab.activeColorClass
                    : "bg-card hover:bg-muted/80 text-muted-foreground hover:text-foreground border-border/70 shadow-2xs"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{isEn ? tab.labelEn : tab.labelBn}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
