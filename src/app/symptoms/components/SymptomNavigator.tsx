"use client";

import { useState, useMemo } from "react";
import { Search, X, Filter, Sparkles, AlertCircle } from "lucide-react";
import { SymptomItem, SYMPTOM_CATEGORIES } from "@/data/symptomsData";
import { SymptomCard } from "./SymptomCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SymptomNavigatorProps {
  symptoms: SymptomItem[];
}

export function SymptomNavigator({ symptoms }: SymptomNavigatorProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSymptoms = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return symptoms.filter((item) => {
      // 1. Category check
      if (activeCategory !== "all" && item.bodyPartCategory !== activeCategory) {
        return false;
      }

      // 2. Query check
      if (!query) return true;

      const titleMatch = item.titleBn.toLowerCase().includes(query);
      const enTitleMatch = item.titleEn.toLowerCase().includes(query);
      const queryAliasMatch = item.queryAliases.some((alias) =>
        alias.toLowerCase().includes(query)
      );
      const popularQueryMatch = item.popularQueryBn.toLowerCase().includes(query);
      const specialtyMatch =
        item.specialtyNameBn.toLowerCase().includes(query) ||
        item.specialtyNameEn.toLowerCase().includes(query);
      const causesMatch = item.possibleCausesBn.some((c) =>
        c.toLowerCase().includes(query)
      );

      return (
        titleMatch ||
        enTitleMatch ||
        queryAliasMatch ||
        popularQueryMatch ||
        specialtyMatch ||
        causesMatch
      );
    });
  }, [symptoms, searchQuery, activeCategory]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
  };

  return (
    <div className="space-y-8">
      {/* Search Bar & Category Navigation Controls */}
      <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-6 shadow-sm space-y-4">
        {/* Search input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="আপনার শারীরিক লক্ষণ বা উপসর্গ লিখে খুঁজুন (যেমন: বুকে চিনচিন ব্যথা, শ্বাসকষ্ট, পেট ব্যথা, চুল পড়া)..."
            className="pl-10 pr-10 py-2.5 h-11 text-sm rounded-xl border-border/80 bg-background focus-visible:ring-primary/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1 rounded-md"
              aria-label="অনুসন্ধান মুছুন"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Filter className="h-3.5 w-3.5 text-primary" />
            <span>শারীরিক অঙ্গ বা বিষয়ভিত্তিক বিভাগ অনুযায়ী ফিল্টার করুন:</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {SYMPTOM_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-xs scale-102"
                      : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/50"
                  }`}
                >
                  <span>{cat.labelBn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter & Clear Filter */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/50 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>
              মোট <strong>{filteredSymptoms.length}টি</strong> শারীরিক লক্ষণ নির্দেশিকা প্রদর্শিত হচ্ছে
            </span>
          </div>

          {(searchQuery || activeCategory !== "all") && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              className="h-7 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 px-2"
            >
              <X className="h-3 w-3 mr-1" />
              <span>ফিল্টার রিসেট করুন</span>
            </Button>
          )}
        </div>
      </div>

      {/* Symptoms Card List */}
      {filteredSymptoms.length > 0 ? (
        <div className="space-y-6">
          {filteredSymptoms.map((symptom) => (
            <SymptomCard key={symptom.id} symptom={symptom} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border/80 bg-muted/20 p-8 sm:p-12 text-center space-y-4">
          <div className="h-12 w-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mx-auto">
            <AlertCircle className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-bold text-foreground">
              কোনো লক্ষণ বা উপসর্গ পাওয়া যায়নি
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
              &quot;{searchQuery}&quot; দিয়ে কোনো ফলাফল মেলেনি। বানানের সঠিকতা যাচাই করুন অথবা ফিল্টার রিসেট করে সম্পূর্ণ তালিকা দেখুন।
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleClearFilters}
            className="rounded-xl font-bold"
          >
            সব লক্ষণ দেখুন
          </Button>
        </div>
      )}
    </div>
  );
}
