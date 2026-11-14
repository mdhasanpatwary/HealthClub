"use client";

import Link from "next/link";
import {
  Sparkles,
  TrendingDown,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Users,
  Building2,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TestSavingsResult, formatTakaBn } from "@/data/diagnosticTestData";

interface CalculatorSummaryCardProps {
  savings: TestSavingsResult;
}

export function CalculatorSummaryCard({ savings }: CalculatorSummaryCardProps) {
  const {
    selectedTests,
    totalMinRegular,
    totalMaxRegular,
    minSavings,
    maxSavings,
    annualFamilyMinSavings,
    annualFamilyMaxSavings,
    membershipFee,
  } = savings;

  const count = selectedTests.length;

  return (
    <div className="rounded-2xl border border-primary/25 bg-card p-4 sm:p-6 shadow-sm space-y-5 sticky top-20 w-full min-w-0 max-w-full">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-border/70">
        <div className="space-y-0.5 min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">খরচ ও সাশ্রয় সারাংশ</span>
          </div>
          <p className="text-xs text-muted-foreground truncate">
            নির্বাচিত টেস্ট: <span className="font-bold text-foreground font-mono">{count.toLocaleString("bn-BD")}</span> টি
          </p>
        </div>
        <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5 text-xs font-bold shrink-0">
          ১০-৩০% মেম্বার সুবিধা
        </Badge>
      </div>

      {/* Primary Figures */}
      <div className="space-y-3">
        {/* Regular Market Price */}
        <div className="flex items-center justify-between text-xs sm:text-sm gap-2">
          <span className="text-muted-foreground">ফেনী সদর নিয়মিত বাজারদর:</span>
          <span className="font-bold text-foreground font-mono tabular-nums shrink-0">
            {count > 0
              ? `${formatTakaBn(totalMinRegular)} - ${formatTakaBn(totalMaxRegular)}`
              : "৳০"}
          </span>
        </div>

        {/* Member Benefit Rate */}
        <div className="flex items-center justify-between text-xs sm:text-sm gap-2">
          <span className="text-muted-foreground">হেলথ ক্লাব সুবিধা:</span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold text-xs shrink-0">
            <CheckCircle2 className="h-3 w-3 shrink-0" />
            ১০-৩০% মেম্বার ছাড়
          </span>
        </div>

        {/* Estimated Direct Member Savings */}
        <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 via-emerald-500/10 to-transparent border border-primary/20 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
              <TrendingDown className="h-4 w-4 text-primary shrink-0" />
              এই টেস্টগুলোতে সম্ভাব্য সাশ্রয়:
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-primary font-mono tabular-nums break-words">
            {count > 0
              ? `${formatTakaBn(minSavings)} - ${formatTakaBn(maxSavings)}`
              : "৳০"}
          </div>
          <p className="text-[11px] text-muted-foreground">
            * পার্টনার ডায়াগনস্টিক ল্যাবের মেম্বার ডিসকাউন্ট পলিসি অনুযায়ী
          </p>
        </div>
      </div>

      {/* Annual Family Savings Projection */}
      {count > 0 && (
        <div className="p-4 rounded-xl bg-muted/60 border border-border/80 space-y-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h4 className="font-bold text-xs sm:text-sm text-foreground">
              পারিবারিক বার্ষিক সম্ভাব্য সাশ্রয়
            </h4>
          </div>
          <div className="text-lg sm:text-xl font-black text-emerald-700 dark:text-emerald-400 font-mono tabular-nums break-words">
            {formatTakaBn(annualFamilyMinSavings)} - {formatTakaBn(annualFamilyMaxSavings)}
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            একটি পরিবারে বছরে ২-৩ বার রুটিন বা জরুরি টেস্টে এই পরিমাণ টাকা সাশ্রয় হতে পারে। মাত্র{" "}
            <span className="font-bold text-foreground">৳{membershipFee.toLocaleString("bn-BD")}</span> মেম্বারশিপ ফি প্রথম টেস্টেই উসুল হয়ে যায়!
          </p>
        </div>
      )}

      {/* 1-Click CTA & Action Links */}
      <div className="space-y-2.5 pt-1">
        <Link
          prefetch={false}
          href="/membership"
          className={buttonVariants({
            size: "lg",
            className:
              "w-full font-bold text-sm h-auto min-h-11 py-2.5 px-4 bg-primary text-white hover:bg-primary/90 shadow-md flex items-center justify-center gap-2 whitespace-normal text-center leading-tight",
          })}
        >
          <span>মেম্বারশিপ নিন (মাত্র ৳৫০০/বছর)</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </Link>

        <a
          href="tel:+8801810101010"
          className={buttonVariants({
            variant: "outline",
            size: "default",
            className:
              "w-full font-medium text-xs h-auto min-h-9 py-2 px-3 border-border/80 text-muted-foreground hover:text-foreground whitespace-normal text-center justify-center leading-tight",
          })}
        >
          <PhoneCall className="h-3.5 w-3.5 mr-1.5 text-primary shrink-0" />
          <span>টেস্ট সিরিয়াল ও পরামর্শে কল করুন</span>
        </a>
      </div>

      {/* Geographic & Partner Verification Note */}
      <div className="pt-2 border-t border-border/60 flex items-start gap-2 text-[11px] text-muted-foreground">
        <Building2 className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
        <p className="leading-tight">
          ছাড় সুবিধাটি <strong className="text-foreground">ফেনী সদরের</strong> অনুমোদিত পার্টনার ডায়াগনস্টিক ল্যাবসমূহে হেলথ ক্লাব ডিজিটাল মেম্বার কার্ড প্রদর্শনে সরাসরি প্রযোজ্য।
        </p>
      </div>
    </div>
  );
}
