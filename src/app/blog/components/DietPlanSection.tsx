"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { DietPlanData } from "@/types/dietPlan";
import {
  Utensils,
  Clock,
  Printer,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  HeartHandshake,
  Flame,
  ArrowRight,
  Salad,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface DietPlanSectionProps {
  data: DietPlanData;
}

export function DietPlanSection({ data }: DietPlanSectionProps) {
  const printAreaRef = useRef<HTMLDivElement>(null);

  if (!data || !data.dailySchedule || data.dailySchedule.length === 0) {
    return null;
  }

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

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handlePrint}
            className="print:hidden text-xs gap-1.5 h-8 font-semibold rounded-full border-primary/30 hover:bg-primary/10 hover:text-primary transition-colors"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>প্রিন্ট / PDF ডাউনলোড</span>
          </Button>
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
        {/* Daily Meal Schedule Table/Cards */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-semibold text-foreground flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-primary" />
              সারাদিনের সময়ভিত্তিক খাবারের আদর্শ মেন্যু (Meal Routine):
            </span>
            <span className="hidden sm:inline print:hidden">
              খাবারের সময় ও পরিমাণ বজায় রাখুন
            </span>
          </div>

          <div className="grid gap-3.5 sm:gap-4">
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

                {/* Recommended Food Options */}
                <div className="space-y-1.5">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-primary flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    প্রস্তাবিত খাবার বিকল্পসমূহ (Choose One/Portions):
                  </span>
                  <ul className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                    {meal.recommendedOptionsBn.map((opt, optIdx) => (
                      <li
                        key={optIdx}
                        className="rounded-xl border border-border/60 bg-muted/30 px-3 py-2 flex flex-col justify-center"
                      >
                        <div className="font-medium text-foreground">
                          {opt.nameBn}
                        </div>
                        {(opt.portionBn || opt.noteBn) && (
                          <div className="text-[11px] text-muted-foreground mt-0.5">
                            {opt.portionBn && (
                              <span className="font-semibold text-foreground/80">
                                {opt.portionBn}
                              </span>
                            )}
                            {opt.portionBn && opt.noteBn && " • "}
                            {opt.noteBn && <span>{opt.noteBn}</span>}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Meal Tip or Cautions */}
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
              <span>খাদ্য নির্বাচন তালিকা: কী খাবেন, কী এড়িয়ে চলবেন</span>
            </h3>

            <div className="grid md:grid-cols-3 gap-3.5 sm:gap-4">
              {data.foodMatrix.map((matrix, idx) => {
                const isAvoid = matrix.type === "avoid";
                const isModerate = matrix.type === "moderate";

                return (
                  <div
                    key={idx}
                    className={cn(
                      "rounded-2xl border p-4 sm:p-5 shadow-xs space-y-3",
                      isAvoid
                        ? "border-rose-500/30 bg-rose-500/5 dark:bg-rose-950/20"
                        : isModerate
                          ? "border-amber-500/30 bg-amber-500/5 dark:bg-amber-950/20"
                          : "border-primary/30 bg-primary/5 dark:bg-primary-950/20"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      {isAvoid ? (
                        <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0" />
                      ) : isModerate ? (
                        <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      )}
                      <h4
                        className={cn(
                          "font-bold text-sm",
                          isAvoid
                            ? "text-rose-700 dark:text-rose-400"
                            : isModerate
                              ? "text-amber-700 dark:text-amber-400"
                              : "text-primary"
                        )}
                      >
                        {matrix.categoryTitleBn}
                      </h4>
                    </div>

                    <ul className="space-y-1.5 text-xs text-foreground/90">
                      {matrix.itemsBn.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-1.5">
                          <span
                            className={cn(
                              "font-bold mt-0.5",
                              isAvoid
                                ? "text-rose-500"
                                : isModerate
                                  ? "text-amber-500"
                                  : "text-primary"
                            )}
                          >
                            •
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {matrix.reasonBn && (
                      <p className="text-[11px] text-muted-foreground pt-1 border-t border-border/40">
                        {matrix.reasonBn}
                      </p>
                    )}
                  </div>
                );
              })}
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
      </div>
    </section>
  );
}
