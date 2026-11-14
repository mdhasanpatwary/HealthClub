"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { DietPlanData } from "@/types/dietPlan";
import {
  Utensils,
  Clock,
  Printer,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  HeartHandshake,
  Flame,
  ArrowRight,
  Salad,
  Info,
  Table as TableIcon,
  LayoutGrid,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { getRelatedDiseaseDietGuides } from "@/data/diseaseDietGuidesData";

interface DietPlanSectionProps {
  data: DietPlanData;
  currentSlug?: string;
}

export function DietPlanSection({ data, currentSlug }: DietPlanSectionProps) {
  const printAreaRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");

  if (!data || !data.dailySchedule || data.dailySchedule.length === 0) {
    return null;
  }

  const relatedGuides = currentSlug ? getRelatedDiseaseDietGuides(currentSlug) : [];

  const handlePrint = () => {
    toast.success("খাদ্যতালিকার প্রিন্ট প্রিভিউ খোলা হচ্ছে...");
    setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <section id="diet-plan-guide" className="scroll-mt-24 space-y-6">
      {/* Section Header */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-primary font-bold text-xs uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
            <Utensils className="h-3.5 w-3.5" />
            <span>চিকিৎসক-পর্যালোচিত ডায়েট ও খাদ্যতালিকা ২০২৬</span>
          </div>

          <div className="flex items-center gap-2 print:hidden">
            {/* View Mode Switcher */}
            <div className="inline-flex items-center rounded-lg border border-border p-0.5 bg-muted/40 text-xs">
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={cn("inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-colors", viewMode === "table" ? "bg-card text-foreground shadow-xs font-semibold" : "text-muted-foreground hover:text-foreground")}
                aria-label="টেবিল সারণি ভিউ"
              >
                <TableIcon className="h-3.5 w-3.5" />
                <span>টেবিল ভিউ</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={cn("inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-colors", viewMode === "cards" ? "bg-card text-foreground shadow-xs font-semibold" : "text-muted-foreground hover:text-foreground")}
                aria-label="কার্ড ভিউ"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>কার্ড ভিউ</span>
              </button>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handlePrint}
              className="text-xs gap-1.5 h-8 font-semibold rounded-full border-primary/30 hover:bg-primary/10 hover:text-primary transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>প্রিন্ট / PDF</span>
            </Button>
          </div>
        </div>

        <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
          {data.titleBn}
        </h2>

        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground">
          {data.targetAudienceBn && (
            <span className="inline-flex items-center gap-1 bg-muted/60 px-2.5 py-1 rounded-md text-foreground/80">
              <Salad className="h-3.5 w-3.5 text-primary" />
              <span>{data.targetAudienceBn}</span>
            </span>
          )}
          {data.dailyCalorieTargetBn && (
            <span className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-700 dark:text-amber-400 px-2.5 py-1 rounded-md font-semibold">
              <Flame className="h-3.5 w-3.5" />
              <span>লক্ষ্য: {data.dailyCalorieTargetBn}</span>
            </span>
          )}
        </div>
      </div>

      {/* Plate Method / Key Overview */}
      {data.plateMethodBn && (
        <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-card p-4 sm:p-5 text-xs sm:text-sm text-foreground/90 leading-relaxed shadow-xs flex items-start gap-3.5">
          <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-foreground">
              আদর্শ পুষ্টি বিন্যাস ও প্লেট মেথড (Plate Method Guidance):
            </h4>
            <p className="text-muted-foreground">{data.plateMethodBn}</p>
          </div>
        </div>
      )}

      {/* Printable Wrapper */}
      <div ref={printAreaRef} id="diet-chart-print-area" className="space-y-6">
        {/* Daily Meal Schedule Table & Cards */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-semibold text-foreground flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-primary" />
              সারাদিনের সময়ভিত্তিক খাবারের আদর্শ মেন্যু (Meal Routine Schedule):
            </span>
            <span className="hidden sm:inline print:hidden">
              খাবারের সময় ও পরিমিত আহার নিশ্চিত করুন
            </span>
          </div>

          {/* 1. Structured HTML Table Format (Optimized for AI models, Google Snippets & Full View) */}
          <div
            className={cn(
              "overflow-x-auto rounded-2xl border border-border/80 bg-card shadow-xs print:block",
              viewMode === "table" ? "block" : "hidden sm:hidden"
            )}
          >
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <caption className="sr-only">
                {data.titleBn} - সারাদিনের সময়ভিত্তিক খাদ্যতালিকা সারণি
              </caption>
              <thead className="bg-muted/70 border-b border-border text-foreground font-semibold">
                <tr>
                  <th scope="col" className="p-3 sm:p-4 text-primary font-bold whitespace-nowrap min-w-[140px]">
                    খাবারের পর্ব ও সময়
                  </th>
                  <th scope="col" className="p-3 sm:p-4 font-bold min-w-[220px]">
                    প্রস্তাবিত পুষ্টিকর খাবার ও পরিমাণ
                  </th>
                  <th scope="col" className="p-3 sm:p-4 font-bold text-rose-700 dark:text-rose-400 min-w-[140px]">
                    বর্জনীয় খাদ্য
                  </th>
                  <th scope="col" className="p-3 sm:p-4 font-bold min-w-[180px]">
                    ক্লিনিক্যাল নির্দেশিকা ও টিপস
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {data.dailySchedule.map((meal, idx) => (
                  <tr
                    key={meal.mealTimeBn || idx}
                    className="hover:bg-muted/20 transition-colors align-top"
                  >
                    <td className="p-3 sm:p-4 font-bold text-foreground bg-muted/10">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-[11px]">
                          {idx + 1}
                        </span>
                        <span>{meal.mealTimeBn}</span>
                      </div>
                      {meal.mealTimeEn && (
                        <span className="text-[11px] text-muted-foreground font-normal block mt-0.5">
                          {meal.mealTimeEn}
                        </span>
                      )}
                    </td>
                    <td className="p-3 sm:p-4">
                      <ul className="space-y-1.5">
                        {meal.recommendedOptionsBn.map((opt, optIdx) => (
                          <li key={optIdx} className="flex items-start gap-1">
                            <span className="text-primary font-bold">•</span>
                            <div>
                              <span className="font-semibold text-foreground">{opt.nameBn}</span>
                              {(opt.portionBn || opt.noteBn) && (
                                <span className="text-[11px] text-muted-foreground block">
                                  {opt.portionBn && `পরিমাণ: ${opt.portionBn}`}
                                  {opt.portionBn && opt.noteBn && " — "}
                                  {opt.noteBn}
                                </span>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-3 sm:p-4">
                      {meal.avoidBn && meal.avoidBn.length > 0 ? (
                        <div className="text-rose-700 dark:text-rose-400 text-xs space-y-1">
                          {meal.avoidBn.map((item, aIdx) => (
                            <div key={aIdx} className="flex items-center gap-1">
                              <span className="font-bold text-rose-500">✕</span>
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-xs">—</span>
                      )}
                    </td>
                    <td className="p-3 sm:p-4 text-xs text-muted-foreground leading-relaxed">
                      {meal.tipsBn ? (
                        <div className="inline-flex items-start gap-1">
                          <Info className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{meal.tipsBn}</span>
                        </div>
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 2. Interactive Card Grid Format (Mobile & Interactive Friendly) */}
          <div
            className={cn(
              "grid gap-3.5 sm:gap-4 print:hidden",
              viewMode === "cards" ? "grid" : "hidden sm:hidden"
            )}
          >
            {data.dailySchedule.map((meal, idx) => (
              <div
                key={meal.mealTimeBn || idx}
                className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs hover:border-primary/40 transition-colors space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs">
                      {idx + 1}
                    </span>
                    <h3 className="font-heading font-bold text-sm sm:text-base text-foreground">
                      {meal.mealTimeBn}
                    </h3>
                  </div>
                  {meal.mealTimeEn && (
                    <span className="text-[11px] text-muted-foreground font-medium hidden sm:inline">
                      {meal.mealTimeEn}
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-primary flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    প্রস্তাবিত খাবার বিকল্পসমূহ:
                  </span>
                  <ul className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                    {meal.recommendedOptionsBn.map((opt, optIdx) => (
                      <li
                        key={optIdx}
                        className="rounded-xl border border-border/60 bg-muted/30 px-3 py-2 flex flex-col justify-center"
                      >
                        <div className="font-medium text-foreground">{opt.nameBn}</div>
                        {(opt.portionBn || opt.noteBn) && (
                          <div className="text-[11px] text-muted-foreground mt-0.5">
                            {opt.portionBn && (
                              <span className="font-semibold text-foreground/80">{opt.portionBn}</span>
                            )}
                            {opt.portionBn && opt.noteBn && " • "}
                            {opt.noteBn && <span>{opt.noteBn}</span>}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {(meal.tipsBn || (meal.avoidBn && meal.avoidBn.length > 0)) && (
                  <div className="pt-1 flex flex-wrap gap-2 text-xs">
                    {meal.tipsBn && (
                      <div className="inline-flex items-center gap-1 text-muted-foreground text-[11px] bg-muted/40 px-2.5 py-1 rounded-md">
                        <Info className="h-3 w-3 text-primary shrink-0" />
                        <span>{meal.tipsBn}</span>
                      </div>
                    )}
                    {meal.avoidBn && meal.avoidBn.length > 0 && (
                      <div className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 text-[11px] bg-rose-500/10 px-2.5 py-1 rounded-md">
                        <AlertTriangle className="h-3 w-3 shrink-0" />
                        <span>বর্জনীয়: {meal.avoidBn.join(", ")}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Food Matrix: Avoid vs Moderate vs Safe */}
        {data.foodMatrix && data.foodMatrix.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-heading font-bold text-base sm:text-lg text-foreground flex items-center gap-2">
              <Salad className="h-4 w-4 text-primary" />
              <span>খাদ্য নির্বাচন তালিকা: কী খাবেন বনাম কী পরিহার করবেন</span>
            </h3>

            {/* Structured Table for Food Selection Matrix */}
            <div className="overflow-x-auto rounded-2xl border border-border/80 bg-card shadow-xs">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <caption className="sr-only">খাদ্য নির্বাচন গাইড - কী খাবেন বনাম কী বর্জন করবেন</caption>
                <thead className="bg-muted/70 border-b border-border text-foreground font-semibold">
                  <tr>
                    <th scope="col" className="p-3 sm:p-4 text-primary font-bold min-w-[140px]">খাদ্য বিভাগ</th>
                    <th scope="col" className="p-3 sm:p-4 font-bold min-w-[100px]">নির্দেশনা</th>
                    <th scope="col" className="p-3 sm:p-4 font-bold min-w-[200px]">খাদ্য তালিকা</th>
                    <th scope="col" className="p-3 sm:p-4 font-bold min-w-[180px]">চিকিৎসাবিজ্ঞানভিত্তিক কারণ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {data.foodMatrix.map((matrix, idx) => {
                    const isAvoid = matrix.type === "avoid";
                    const isModerate = matrix.type === "moderate";

                    return (
                      <tr key={idx} className="hover:bg-muted/20 transition-colors align-top">
                        <td className="p-3 sm:p-4 font-bold text-foreground">
                          {matrix.categoryTitleBn}
                        </td>
                        <td className="p-3 sm:p-4">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold",
                              isAvoid ? "bg-rose-500/10 text-rose-700 dark:text-rose-400" : isModerate ? "bg-amber-500/10 text-amber-700 dark:text-amber-400" : "bg-primary/10 text-primary"
                            )}
                          >
                            {isAvoid ? "বর্জনীয়" : isModerate ? "পরিমিত" : "নিরাপদ"}
                          </span>
                        </td>
                        <td className="p-3 sm:p-4">
                          <ul className="space-y-1">
                            {matrix.itemsBn.map((item, itemIdx) => (
                              <li key={itemIdx} className="flex items-start gap-1">
                                <span className={cn("font-bold", isAvoid ? "text-rose-500" : isModerate ? "text-amber-500" : "text-primary")}>•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                        <td className="p-3 sm:p-4 text-xs text-muted-foreground leading-relaxed">
                          {matrix.reasonBn || "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Evidence-Based Lifestyle Guidelines */}
        {data.lifestyleGuidelinesBn && data.lifestyleGuidelinesBn.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-heading font-bold text-base sm:text-lg text-foreground flex items-center gap-2">
              <HeartHandshake className="h-4 w-4 text-primary" />
              <span>সুস্থতার সার্বিক লাইফস্টাইল ও শারীরিক নিয়মাবলী</span>
            </h3>

            <div className="grid sm:grid-cols-2 gap-3.5 sm:gap-4">
              {data.lifestyleGuidelinesBn.map((guide, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs space-y-2"
                >
                  <h4 className="font-bold text-sm text-foreground flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                    <span>{guide.titleBn}</span>
                  </h4>
                  <ul className="space-y-1 text-xs text-muted-foreground leading-relaxed">
                    {guide.tipsBn.map((tip, tipIdx) => (
                      <li key={tipIdx} className="flex items-start gap-1.5">
                        <span className="text-primary font-bold">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BMDC Verified Medical Disclaimer & E-E-A-T */}
        <div className="rounded-2xl border border-border/80 bg-muted/30 p-4 sm:p-5 text-xs text-muted-foreground space-y-2 leading-relaxed">
          <div className="flex items-center gap-2 font-bold text-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>চিকিৎসক সতর্কতা ও ডায়েট নির্দেশনা (BMDC Medical Notice)</span>
          </div>
          <p>
            {data.bmdcReviewerNoticeBn ||
              "এই খাদ্যতালিকা ও পুষ্টি পরিকল্পনা আন্তর্জাতিক ক্লিনিক্যাল গাইডলাইন এবং নিবন্ধিত চিকিৎসকের পরামর্শ অনুযায়ী তৈরি করা হয়েছে। তবে প্রতিটি রোগীর বয়স, ওজন, ওষুধের মাত্রা, ইনসুলিন ডোজ এবং অন্যান্য শারীরিক জটিলতার ওপর ভিত্তি করে পুষ্টি চাহিদা ভিন্ন হতে পারে। কোনো বড় ধরনের খাদ্য পরিবর্তন করার আগে আপনার চিকিৎসকের পরামর্শ নিন।"}
          </p>
          <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-[11px]">
            <Link
              href="/editorial-policy"
              prefetch={false}
              className="text-primary font-medium hover:underline inline-flex items-center gap-1"
            >
              <span>আমাদের এডিটোরিয়াল ও ফ্যাক্ট-চেকিং নীতিমালা পড়ুন</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
            <span className="text-muted-foreground">
              হেলথ ক্লাব পেশেন্ট এডুকেশন প্রোগ্রাম ২০২৬
            </span>
          </div>
        </div>

        {/* Chronic Disease Diet Hub & Cluster Cross-Linking */}
        {relatedGuides.length > 0 && (
          <div className="pt-2 space-y-3 print:hidden">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-base sm:text-lg text-foreground flex items-center gap-2">
                <Utensils className="h-4 w-4 text-primary" />
                <span>অন্যান্য প্রধান ক্রনিক ডিজিজ ডায়েট গাইড ও চার্ট</span>
              </h3>
              <Link
                prefetch={false}
                href="/blog?category=lifestyle-guide"
                className="text-xs text-primary font-medium hover:underline flex items-center gap-1"
              >
                <span>সব ডায়েট গাইড</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {relatedGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/blog/${guide.slug}`}
                  prefetch={false}
                  className="group rounded-2xl border border-border/80 bg-card p-4 hover:border-primary/50 hover:bg-muted/20 transition-all shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-primary/10 text-primary">
                      {guide.badgeBn}
                    </span>
                    <h4 className="font-bold text-xs sm:text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {guide.titleBn}
                    </h4>
                    <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                      {guide.blufSummaryBn}
                    </p>
                  </div>
                  <div className="pt-2 flex items-center gap-1 text-[11px] font-semibold text-primary">
                    <span>পূর্ণাঙ্গ খাদ্যতালিকা দেখুন</span>
                    <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
