"use client";

import { useState, useMemo } from "react";
import {
  Stethoscope,
  Activity,
  Heart,
  Baby,
  Thermometer,
  Sparkles,
  Search,
  Check,
  Filter,
  SlidersHorizontal,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  CALCULATOR_TEST_ITEMS,
  POPULAR_TEST_PRESETS,
  calculateTestSavings,
  TestPresetPackage,
} from "@/data/diagnosticTestData";
import { CalculatorSummaryCard } from "./test-calculator/CalculatorSummaryCard";
import { CalculatorSelectedTable } from "./test-calculator/CalculatorSelectedTable";

const CATEGORY_TABS = [
  { id: "all", labelBn: "সকল টেস্ট (৬০+)" },
  { id: "blood", labelBn: "রক্ত ও হেমাটোলজি" },
  { id: "pathology", labelBn: "বায়োকেমিস্ট্রি" },
  { id: "radiology", labelBn: "এক্স-রে ও এমআরআই" },
  { id: "ultrasound", labelBn: "আল্ট্রাসাউন্ড" },
  { id: "cardiac", labelBn: "কার্ডিয়াক ও হার্ট" },
  { id: "hormones", labelBn: "হরমোন ও ভিটামিন" },
  { id: "endoscopy", labelBn: "এন্ডোস্কোপি" },
  { id: "culture_biopsy", labelBn: "কালচার ও বায়োপসি" },
];

export default function DiagnosticCostCalculator() {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "cbc-with-esr",
    "fasting-blood-sugar-fbs",
    "serum-creatinine-kidney",
    "urine-routine-rme",
  ]);
  const [activePresetId, setActivePresetId] = useState<string | null>("general-health");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Calculate dynamic savings summary
  const savings = useMemo(() => calculateTestSavings(selectedIds), [selectedIds]);

  // Toggle individual test
  const handleToggleTest = (id: string) => {
    setActivePresetId(null);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Remove test from summary table
  const handleRemoveTest = (id: string) => {
    setActivePresetId(null);
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  // Clear all tests
  const handleClearAll = () => {
    setActivePresetId(null);
    setSelectedIds([]);
  };

  // Apply a preset package
  const handleApplyPreset = (preset: TestPresetPackage) => {
    setActivePresetId(preset.id);
    setSelectedIds(preset.testIds);
  };

  // Filter available tests by category and search
  const filteredTests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CALCULATOR_TEST_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!q) return true;

      const nameBnMatch = item.nameBn.toLowerCase().includes(q);
      const nameEnMatch = item.nameEn.toLowerCase().includes(q);
      const aliasMatch = item.aliases.some((alias) =>
        alias.toLowerCase().includes(q)
      );
      const categoryMatch = item.categoryNameBn.toLowerCase().includes(q);

      return nameBnMatch || nameEnMatch || aliasMatch || categoryMatch;
    });
  }, [selectedCategory, searchQuery]);

  const getPresetIcon = (iconName: string) => {
    switch (iconName) {
      case "Stethoscope":
        return <Stethoscope className="h-4 w-4" />;
      case "Activity":
        return <Activity className="h-4 w-4" />;
      case "Heart":
        return <Heart className="h-4 w-4" />;
      case "Baby":
        return <Baby className="h-4 w-4" />;
      case "Thermometer":
        return <Thermometer className="h-4 w-4" />;
      default:
        return <Sparkles className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-8 w-full min-w-0 max-w-full">
      {/* 1. Quick Presets Bar */}
      <section className="space-y-3 w-full min-w-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <SlidersHorizontal className="h-4 w-4 text-primary shrink-0" />
            <h2 className="font-heading font-bold text-sm sm:text-base text-foreground truncate">
              জনপ্রিয় চেকআপ প্যাকেজ (এক ক্লিকে নির্বাচন)
            </h2>
          </div>
          <span className="text-xs text-muted-foreground hidden sm:inline shrink-0">
            প্রয়োজন অনুযায়ী টেস্ট কাস্টমাইজ করতে পারবেন
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 w-full min-w-0">
          {POPULAR_TEST_PRESETS.map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleApplyPreset(preset)}
                className={`p-3 rounded-xl border text-left transition-all duration-150 flex flex-col justify-between gap-2 cursor-pointer w-full min-w-0 ${
                  isActive
                    ? "bg-primary text-white border-primary shadow-sm ring-2 ring-primary/20"
                    : "bg-card hover:bg-muted/60 border-border/80 text-foreground"
                }`}
              >
                <div className="flex items-center justify-between w-full min-w-0 gap-1">
                  <span
                    className={`p-1.5 rounded-lg shrink-0 ${
                      isActive ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
                    }`}
                  >
                    {getPresetIcon(preset.iconName)}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {preset.testIds.length.toLocaleString("bn-BD")} টি
                  </span>
                </div>
                <div className="w-full min-w-0">
                  <div className="font-bold text-xs truncate">{preset.nameBn}</div>
                  <div
                    className={`text-[10px] truncate ${
                      isActive ? "text-white/80" : "text-muted-foreground"
                    }`}
                  >
                    {preset.nameEn}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Main 2-Column Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full min-w-0 max-w-full">
        {/* Left Column (7 cols): Test Picker & Selected Table */}
        <div className="lg:col-span-7 space-y-6 w-full min-w-0 max-w-full">
          {/* Selected Tests Table Section */}
          <CalculatorSelectedTable
            selectedTests={savings.selectedTests}
            onRemoveTest={handleRemoveTest}
            onClearAll={handleClearAll}
            onSelectDefaultPreset={() => handleApplyPreset(POPULAR_TEST_PRESETS[0])}
          />

          {/* Test Catalog & Search Card */}
          <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 space-y-4 shadow-xs w-full min-w-0 overflow-hidden">
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
                <Filter className="h-4 w-4 text-primary shrink-0" />
                <span>টেস্ট ব্রাউজ ও নির্বাচন করুন</span>
              </h3>
              <p className="text-xs text-muted-foreground">
                চেকবাক্সে ক্লিক করে আপনার প্রেসক্রিপশন অনুযায়ী প্রয়োজনীয় টেস্টগুলো যোগ বা বাদ দিন।
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="টেস্টের নাম দিয়ে খুঁজুন (উদাঃ CBC, Creatinine, লিপিড, সুগার, আল্ট্রাসাউন্ড)..."
                className="pl-9 h-10 text-xs sm:text-sm bg-muted/40 border-border/70 w-full"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
                >
                  মুছুন
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs w-full max-w-full overscroll-x-contain">
              {CATEGORY_TABS.map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-colors cursor-pointer text-xs shrink-0 ${
                      isActive
                        ? "bg-secondary text-white dark:bg-primary dark:text-white"
                        : "bg-muted/70 text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {tab.labelBn}
                  </button>
                );
              })}
            </div>

            {/* Test Cards Selector Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[460px] overflow-y-auto pr-1 w-full min-w-0">
              {filteredTests.length === 0 ? (
                <div className="col-span-full py-8 text-center text-xs text-muted-foreground">
                  কোনো টেস্টের ফলাফল পাওয়া যায়নি। অন্য কোনো নাম বা কি-ওয়ার্ড দিয়ে খুঁজুন।
                </div>
              ) : (
                filteredTests.map((test) => {
                  const isSelected = selectedIds.includes(test.id);
                  return (
                    <div
                      key={test.id}
                      onClick={() => handleToggleTest(test.id)}
                      role="checkbox"
                      aria-checked={isSelected}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === " " || e.key === "Enter") {
                          e.preventDefault();
                          handleToggleTest(test.id);
                        }
                      }}
                      className={`p-3 rounded-xl border text-left transition-all duration-150 flex items-start justify-between gap-3 cursor-pointer select-none w-full min-w-0 ${
                        isSelected
                          ? "bg-primary/5 border-primary/40 shadow-xs ring-1 ring-primary/20"
                          : "bg-background hover:bg-muted/40 border-border/70"
                      }`}
                    >
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-semibold text-xs sm:text-sm text-foreground truncate block">
                            {test.nameBn}
                          </span>
                        </div>
                        <div className="text-[10px] text-muted-foreground font-mono truncate block">
                          {test.nameEn}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <span className="text-[11px] font-mono font-bold text-foreground shrink-0">
                            {test.regularPriceRangeBn}
                          </span>
                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.2 rounded shrink-0">
                            ১০-৩০% ছাড়
                          </span>
                        </div>
                      </div>

                      <div
                        className={`h-5 w-5 rounded-md flex items-center justify-center shrink-0 border transition-colors mt-0.5 ${
                          isSelected
                            ? "bg-primary text-white border-primary"
                            : "border-border/80 bg-background text-transparent"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Dynamic Summary & Conversion Card */}
        <div className="lg:col-span-5 w-full min-w-0 max-w-full">
          <CalculatorSummaryCard savings={savings} />
        </div>
      </div>
    </div>
  );
}
