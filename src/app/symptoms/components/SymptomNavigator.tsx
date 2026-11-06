"use client";

import { useState, useMemo } from "react";
import { Filter, Sparkles, AlertCircle, ChevronDown } from "lucide-react";
import { SymptomCardItem, SYMPTOM_CATEGORIES } from "@/data/symptomsData";
import { SymptomCompactCard } from "./SymptomCompactCard";
import { Button } from "@/components/ui/button";

interface SymptomNavigatorProps {
  symptoms: SymptomCardItem[];
}

const PAGE_SIZE = 15;

export function SymptomNavigator({ symptoms }: SymptomNavigatorProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredSymptoms = useMemo(() => {
    if (activeCategory === "all") return symptoms;
    return symptoms.filter((item) => item.bodyPartCategory === activeCategory);
  }, [symptoms, activeCategory]);

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setVisibleCount(PAGE_SIZE);
  };

  const visibleSymptoms = useMemo(() => {
    return filteredSymptoms.slice(0, visibleCount);
  }, [filteredSymptoms, visibleCount]);

  const remainingCount = filteredSymptoms.length - visibleCount;

  return (
    <div className="space-y-6">
      {/* Category Navigation Controls (No Search Bar) */}
      <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Filter className="h-3.5 w-3.5 text-primary" />
            <span>শারীরিক অঙ্গ বা বিষয়ভিত্তিক বিভাগ অনুযায়ী বেছে নিন:</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>
              মোট <strong>{filteredSymptoms.length}টি</strong> লক্ষণের মধ্যে{" "}
              <strong>{Math.min(visibleCount, filteredSymptoms.length)}টি</strong> প্রদর্শিত হচ্ছে
            </span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {SYMPTOM_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/50"
                }`}
              >
                <span>{cat.labelBn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Symptoms Grid */}
      {visibleSymptoms.length > 0 ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {visibleSymptoms.map((symptom) => (
              <SymptomCompactCard key={symptom.id} symptom={symptom} />
            ))}
          </div>

          {/* Load More Controls */}
          {remainingCount > 0 && (
            <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-5 text-center flex flex-col sm:flex-row items-center justify-center gap-3 shadow-2xs">
              <Button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs sm:text-sm hover:bg-primary/90 transition-all shadow-xs"
              >
                <ChevronDown className="h-4 w-4" />
                <span>আরও ১৫টি লক্ষণ দেখুন (বাকি {remainingCount}টি)</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => setVisibleCount(filteredSymptoms.length)}
                className="w-full sm:w-auto text-xs font-semibold rounded-xl border-border hover:bg-muted"
              >
                <span>সবগুলো ({filteredSymptoms.length}টি) একসাথে দেখুন</span>
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border/80 bg-muted/20 p-8 text-center space-y-3">
          <AlertCircle className="h-6 w-6 text-amber-600 mx-auto" />
          <p className="text-xs sm:text-sm text-muted-foreground">
            এই বিভাগে কোনো লক্ষণ পাওয়া যায়নি।
          </p>
        </div>
      )}
    </div>
  );
}
