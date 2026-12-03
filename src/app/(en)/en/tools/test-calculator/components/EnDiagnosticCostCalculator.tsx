"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Check, Trash2, Sparkles, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  CALCULATOR_TEST_ITEMS,
  POPULAR_TEST_PRESETS,
  calculateTestSavings,
  type TestPresetPackage,
} from "@/data/diagnosticTestData";
import { formatBdtRangeEn } from "@/lib/seo/enTestReportSeo";

const EN_CATEGORY_TABS = [
  { id: "all", labelEn: "All Tests" },
  { id: "blood", labelEn: "Blood & Hematology" },
  { id: "pathology", labelEn: "Biochemistry" },
  { id: "radiology", labelEn: "X-Ray & MRI" },
  { id: "ultrasound", labelEn: "Ultrasound" },
  { id: "cardiac", labelEn: "Cardiac" },
  { id: "hormones", labelEn: "Hormones & Vitamins" },
  { id: "endoscopy", labelEn: "Endoscopy" },
  { id: "culture_biopsy", labelEn: "Culture & Biopsy" },
] as const;

const PRESET_LABEL_EN: Record<string, { title: string; desc: string }> = {
  "general-health": {
    title: "Routine Health Checkup",
    desc: "CBC, Fasting Blood Sugar, Creatinine & Urine R/M/E",
  },
  "diabetes-care": {
    title: "Diabetes & Kidney Screen",
    desc: "HbA1c, Fasting Sugar, Lipid Profile & Serum Creatinine",
  },
  "cardiac-check": {
    title: "Cardiac Risk Panel",
    desc: "ECG, Echocardiogram, Lipid Profile & Troponin / Blood Check",
  },
  "pregnancy-panel": {
    title: "Maternal / Pregnancy Panel",
    desc: "CBC, Blood Grouping, Ultrasound, Urine R/M/E & Thyroid TSH",
  },
};

export default function EnDiagnosticCostCalculator() {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "cbc-with-esr",
    "fasting-blood-sugar-fbs",
    "serum-creatinine-kidney",
    "urine-routine-rme",
  ]);
  const [activePresetId, setActivePresetId] = useState<string | null>("general-health");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const savings = useMemo(() => calculateTestSavings(selectedIds), [selectedIds]);

  const handleToggleTest = (id: string) => {
    setActivePresetId(null);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyPreset = (preset: TestPresetPackage) => {
    setActivePresetId(preset.id);
    setSelectedIds(preset.testIds);
  };

  const filteredTests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CALCULATOR_TEST_ITEMS.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.nameEn.toLowerCase().includes(q) ||
        item.nameBn.toLowerCase().includes(q) ||
        item.aliases.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Test Selection & Search */}
      <div className="lg:col-span-7 space-y-5">
        {/* Preset Checkup Bundles */}
        <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick Checkup Presets</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {POPULAR_TEST_PRESETS.map((preset) => {
              const info = PRESET_LABEL_EN[preset.id];
              const isActive = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset)}
                  className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                    isActive
                      ? "border-primary bg-primary/10 shadow-2xs"
                      : "border-border/80 bg-background hover:border-primary/40"
                  }`}
                >
                  <p className="text-xs font-bold text-foreground">
                    {info?.title || preset.nameEn}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                    {info?.desc || `${preset.testIds.length} tests included`}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search & Category Filter */}
        <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 space-y-4">
          <div className="relative">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              aria-label="Search diagnostic tests for calculator"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tests (e.g. CBC, Lipid Profile, HbA1c, Thyroid TSH, Ultrasound, MRI)..."
              className="pl-10 h-11 rounded-xl"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {EN_CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-2.5 py-1 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === tab.id
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border/80 bg-background hover:border-primary/40 text-foreground"
                }`}
              >
                {tab.labelEn}
              </button>
            ))}
          </div>

          <div className="max-h-[420px] overflow-y-auto space-y-2 pr-1">
            {filteredTests.map((test) => {
              const checked = selectedIds.includes(test.id);
              return (
                <button
                  key={test.id}
                  type="button"
                  onClick={() => handleToggleTest(test.id)}
                  aria-pressed={checked}
                  className={`w-full flex items-center justify-between gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    checked
                      ? "border-primary bg-primary/5"
                      : "border-border/70 bg-background hover:border-primary/30"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`h-5 w-5 rounded-md border flex items-center justify-center shrink-0 ${
                        checked
                          ? "bg-primary border-primary text-primary-foreground"
                          : "border-muted-foreground/40"
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-foreground truncate">
                        {test.nameEn}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Regular Rate (Feni): {formatBdtRangeEn(test.regularPriceRangeBn)}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold shrink-0">
                    10-30% Off
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Summary & Savings Estimate */}
      <aside className="lg:col-span-5 rounded-2xl border-2 border-primary/30 bg-card p-5 sm:p-6 space-y-5 lg:sticky lg:top-20">
        <div className="flex items-center justify-between border-b border-border/70 pb-3">
          <div>
            <h2 className="font-heading text-lg font-bold text-foreground">
              Estimated Cost &amp; Savings
            </h2>
            <p className="text-xs text-muted-foreground">
              {savings.selectedTests.length} tests selected
            </p>
          </div>
          {savings.selectedTests.length > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setActivePresetId(null);
                setSelectedIds([]);
              }}
              className="text-xs text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
              Clear
            </Button>
          )}
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Estimated Regular Market Total:</span>
            <span className="font-mono font-bold text-foreground">
              BDT {savings.totalMinRegular.toLocaleString("en-BD")} -{" "}
              {savings.totalMaxRegular.toLocaleString("en-BD")}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Health Club Member Benefit:</span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold text-xs">
              10-30% Member Discount
            </span>
          </div>
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4 space-y-1">
            <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              Estimated Single-Visit Savings (10%–30%):
            </p>
            <p className="text-xl font-extrabold font-mono text-emerald-700 dark:text-emerald-400">
              Save BDT {savings.minSavings.toLocaleString("en-BD")} –{" "}
              {savings.maxSavings.toLocaleString("en-BD")}
            </p>
            <p className="text-xs text-muted-foreground pt-1">
              Valid strictly at contracted partner labs and hospitals located inside Feni Sadar.
            </p>
          </div>
        </div>

        {savings.selectedTests.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-bold text-foreground uppercase tracking-wider">
              Selected Investigations:
            </p>
            <ul className="space-y-1.5 max-h-44 overflow-y-auto text-xs">
              {savings.selectedTests.map((t) => (
                <li
                  key={t.id}
                  className="flex items-center justify-between gap-2 py-1 border-b border-border/50 last:border-0"
                >
                  <span className="text-foreground truncate">{t.nameEn}</span>
                  <button
                    type="button"
                    onClick={() => handleToggleTest(t.id)}
                    className="text-muted-foreground hover:text-destructive shrink-0"
                    aria-label={`Remove ${t.nameEn}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-2.5 pt-2">
          <Link
            href="/register?plan=free"
            prefetch={false}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-colors shadow-xs"
          >
            <span>Get Free Member Card (10-25% Off)</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/en/partner-hospitals"
            prefetch={false}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-border/80 bg-background px-4 py-2.5 text-xs font-semibold text-foreground hover:bg-muted transition-colors"
          >
            <span>View Contracted Feni Sadar Partner Labs</span>
          </Link>
        </div>
      </aside>
    </div>
  );
}
