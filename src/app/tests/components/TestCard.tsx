"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Clock,
  Sparkles,
  HelpCircle,
  Stethoscope,
  Building2,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  Calculator,
} from "lucide-react";
import { DiagnosticTestCardItem } from "@/data/diagnosticTestsCatalog";

interface TestCardProps {
  test: DiagnosticTestCardItem;
}

export function TestCard({ test }: TestCardProps) {
  const [isFaqOpen, setIsFaqOpen] = useState(false);

  return (
    <article
      id={`test-${test.slug}`}
      className="group rounded-2xl border border-border/70 bg-card hover:border-primary/50 transition-all duration-200 shadow-2xs hover:shadow-md p-4 sm:p-5 flex flex-col justify-between space-y-4"
    >
      {/* Header Badges & Popular Indicator */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-primary/10 text-primary border border-primary/20">
              {test.categoryNameBn}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] font-medium bg-muted text-muted-foreground border border-border/50">
              {test.specimenTypeBn}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {test.popular && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                <Sparkles className="h-3 w-3" />
                <span>জনপ্রিয় টেস্ট</span>
              </span>
            )}
          </div>
        </div>

        {/* Test Name */}
        <div>
          <Link href={`/tests/${test.slug}`} prefetch={false} className="block group/title">
            <h3 className="text-base sm:text-lg font-bold text-foreground group-hover/title:text-primary transition-colors leading-snug">
              {test.nameBn}
            </h3>
          </Link>
          <p className="text-xs text-muted-foreground font-mono mt-0.5">
            {test.nameEn}
          </p>
        </div>
      </div>

      {/* Clinical Indication (কেন করা হয়) */}
      <div className="text-xs text-muted-foreground leading-relaxed space-y-1">
        <span className="font-semibold text-foreground">ক্লিনিক্যাল উদ্দেশ্য:</span>
        <p>{test.indicationBn}</p>
      </div>

      {/* Patient Preparation Callout (রোগীর পূর্ব প্রস্তুতি) */}
      <div
        className={`rounded-xl p-3 border text-xs space-y-1.5 ${
          test.fastingRequired
            ? "border-amber-500/30 bg-amber-500/5 dark:bg-amber-950/20 text-foreground"
            : "border-emerald-500/25 bg-emerald-500/5 dark:bg-emerald-950/20 text-foreground"
        }`}
      >
        <div className="flex items-center gap-1.5 font-bold">
          {test.fastingRequired ? (
            <>
              <AlertCircle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span className="text-amber-700 dark:text-amber-400">
                প্রস্তুতি: {test.fastingDurationBn || "ফাস্টিং আবশ্যক"}
              </span>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="text-emerald-700 dark:text-emerald-400">
                প্রস্তুতি: সাধারণ প্রস্তুতি (ফাস্টিং নেই)
              </span>
            </>
          )}
        </div>
        <p className="text-[11px] text-muted-foreground leading-normal">
          {test.preparationBn}
        </p>
      </div>

      {/* Pricing & Benefit Section */}
      <div className="pt-2 border-t border-border/60 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">নিয়মিত বাজারদর (ফেনী সদর):</span>
          <span className="font-bold text-foreground font-mono text-sm">
            {test.regularPriceRangeBn}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">হেলথ ক্লাব সুবিধা:</span>
          {/* Strict compliance with pricing rule: NEVER show direct discounted taka amounts! */}
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 shadow-2xs">
            {test.memberBenefitBn}
          </span>
        </div>

        <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-0.5">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3 text-primary" />
            <span>ডেলিভারি: {test.turnaroundTimeBn}</span>
          </span>
          <span className="truncate max-w-[150px]">{test.sampleLocationBn}</span>
        </div>
      </div>

      {/* Direct Linking & Actions */}
      <div className="space-y-2 pt-1">
        {/* Direct Link to Detailed Test Report & Normal Range Explainer (TODO-403) */}
        <Link
          href={`/tests/${test.slug}`}
          prefetch={false}
          className="w-full inline-flex items-center justify-between px-3 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 font-bold text-xs transition-colors group/report"
          title={`${test.nameBn} নরমাল রেঞ্জ ও রিপোর্ট বোঝার নিয়ম`}
        >
          <span className="inline-flex items-center gap-1.5 truncate">
            <Calculator className="h-3.5 w-3.5 shrink-0 text-primary" />
            <span className="truncate">নরমাল রেঞ্জ ও রিপোর্ট বোঝার নিয়ম</span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 group-hover/report:translate-x-0.5 transition-transform" />
        </Link>

        {/* Direct Link to Corresponding Lab Report Interpretation Guide (TODO-393) */}
        {test.guideSlug && (
          <Link
            href={`/blog/${test.guideSlug}`}
            prefetch={false}
            className="w-full inline-flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25 font-bold text-xs transition-colors group/guide"
            title={`${test.nameBn} রিপোর্ট নির্দেশিকা পড়ুন`}
          >
            <span className="inline-flex items-center gap-1.5 truncate">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="truncate">{test.guideTitleBn || "রিপোর্ট ইন্টারপ্রিটেশন গাইড"}</span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 group-hover/guide:translate-x-0.5 transition-transform" />
          </Link>
        )}

        <div className="grid grid-cols-2 gap-2 text-xs">
          <Link
            href={`/consultants?department=${test.relevantDepartmentSlug}`}
            prefetch={false}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary font-bold transition-colors text-center"
          >
            <Stethoscope className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{test.relevantDepartmentNameBn}</span>
          </Link>

          <Link
            href="/partner-hospitals"
            prefetch={false}
            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl border border-border/80 hover:bg-muted text-foreground font-semibold transition-colors text-center"
          >
            <Building2 className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <span className="truncate">পার্টনার ল্যাব</span>
          </Link>
        </div>

        {/* Optional Collapsible FAQ */}
        {test.faqs && test.faqs.length > 0 && (
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setIsFaqOpen(!isFaqOpen)}
              className="w-full flex items-center justify-between py-1 text-[11px] font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1">
                <HelpCircle className="h-3 w-3 text-primary" />
                <span>প্রয়োজনীয় প্রশ্নোত্তর ({test.faqs.length})</span>
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  isFaqOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isFaqOpen && (
              <div className="mt-1.5 p-2.5 rounded-xl bg-muted/50 border border-border/60 text-[11px] space-y-1.5">
                {test.faqs.map((faq, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <p className="font-bold text-foreground">প্রশ্ন: {faq.qBn}</p>
                    <p className="text-muted-foreground leading-normal">
                      উত্তর: {faq.aBn}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
