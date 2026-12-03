"use client";

import {
  Droplet,
  FlaskConical,
  Scan,
  Waves,
  HeartPulse,
  Sparkles,
  Stethoscope,
  Microscope,
  Layers,
  LucideIcon,
} from "lucide-react";
import {
  DIAGNOSTIC_CATEGORIES,
  DiagnosticTestCategory,
} from "@/data/diagnosticTestsCatalog";

const ICON_MAP: Record<string, LucideIcon> = {
  Droplet,
  FlaskConical,
  Scan,
  Waves,
  HeartPulse,
  Sparkles,
  Stethoscope,
  Microscope,
};

interface TestCategoryFilterProps {
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
  categoryCounts: Record<string, number>;
}

export function TestCategoryFilter({
  activeCategory,
  onSelectCategory,
  categoryCounts,
}: TestCategoryFilterProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
        <Layers className="h-3.5 w-3.5 text-primary" />
        <span>বিভাগ অনুযায়ী ফিল্টার করুন:</span>
      </div>

      <div
        role="tablist"
        aria-label="ডায়াগনস্টিক টেস্ট বিভাগসমূহ"
        className="flex flex-wrap items-center gap-1.5 sm:gap-2"
      >
        {/* All category pill */}
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === "all"}
          onClick={() => onSelectCategory("all")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeCategory === "all"
              ? "bg-primary text-primary-foreground shadow-xs scale-102"
              : "bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/60"
          }`}
        >
          <span>সবগুলো টেস্ট</span>
          <span
            className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
              activeCategory === "all"
                ? "bg-white/20 text-white"
                : "bg-background/80 text-foreground"
            }`}
          >
            {categoryCounts.all || 0}
          </span>
        </button>

        {/* Dynamic Category Pills */}
        {DIAGNOSTIC_CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          const Icon = ICON_MAP[cat.iconName] || FlaskConical;
          const count = categoryCounts[cat.id as DiagnosticTestCategory] || 0;

          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCategory(cat.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isSelected
                  ? "bg-primary text-primary-foreground shadow-xs scale-102"
                  : "bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/60"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{cat.labelBn}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  isSelected
                    ? "bg-white/20 text-white"
                    : "bg-background/80 text-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
