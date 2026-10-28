"use client";

import { useState, useMemo } from "react";
import { MedicineGuideItem } from "@/types/medicineGuide";
import { MEDICINE_CATEGORIES } from "@/data/medicineGuideData";
import { MedicineCard } from "./MedicineCard";
import { Search, Pill, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface MedicineDirectoryClientProps {
  initialMedicines: MedicineGuideItem[];
}

export function MedicineDirectoryClient({ initialMedicines }: MedicineDirectoryClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredMedicines = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return initialMedicines.filter((med) => {
      // Category filter
      if (selectedCategory !== "all" && med.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (!query) return true;

      const matchesGenericBn = med.genericNameBn.toLowerCase().includes(query);
      const matchesGenericEn = med.genericNameEn.toLowerCase().includes(query);
      const matchesBrandBn = med.brandNamesBn.some((b) => b.toLowerCase().includes(query));
      const matchesBrandEn = med.brandNamesEn.some((b) => b.toLowerCase().includes(query));
      const matchesIndication = med.indicationsBn.some((ind) => ind.toLowerCase().includes(query));
      const matchesClass = med.therapeuticClassBn.toLowerCase().includes(query);

      return (
        matchesGenericBn ||
        matchesGenericEn ||
        matchesBrandBn ||
        matchesBrandEn ||
        matchesIndication ||
        matchesClass
      );
    });
  }, [initialMedicines, searchQuery, selectedCategory]);

  return (
    <div className="space-y-6">
      {/* Search Bar & Clear Action */}
      <div className="relative max-w-2xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
        <Input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ওষুধ বা ব্র্যান্ডের নাম খুঁজুন (যেমন: Napa, Seclo, Monas, ওরস্যালাইন, ফেক্সো, প্যারাসিটামল)..."
          className="pl-12 pr-10 py-6 text-base rounded-2xl border-slate-300 dark:border-slate-700 bg-card shadow-xs focus-visible:ring-primary"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            aria-label="ক্লিয়ার করুন"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
        {MEDICINE_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                isSelected
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {cat.nameBn}
            </button>
          );
        })}
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-slate-500 dark:text-slate-400 px-1 pt-2">
        <span>
          মোট <strong className="text-slate-900 dark:text-slate-100">{filteredMedicines.length}</strong> টি জরুরি ওষুধের তথ্য পাওয়া গেছে
        </span>
        {(searchQuery || selectedCategory !== "all") && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="h-8 text-xs text-primary"
          >
            ফিল্টার রিসেট করুন
          </Button>
        )}
      </div>

      {/* Grid of Medicine Cards */}
      {filteredMedicines.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMedicines.map((med) => (
            <MedicineCard key={med.slug} medicine={med} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 bg-muted/20 space-y-3">
          <Pill className="h-10 w-10 text-slate-400 mx-auto" />
          <h4 className="font-heading text-lg font-bold text-slate-800 dark:text-slate-200">
            কোনো ওষুধ পাওয়া যায়নি
          </h4>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            আপনার অনুসন্ধানের সাথে মিলে এমন কোনো জেনেরিক বা ব্র্যান্ড পাওয়া যায়নি। ভিন্ন কোনো নাম দিয়ে চেষ্টা করুন।
          </p>
        </div>
      )}
    </div>
  );
}
