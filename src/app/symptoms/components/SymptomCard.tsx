"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Stethoscope,
  ShieldAlert,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  Building2,
  Sparkles,
  Search,
} from "lucide-react";
import { SymptomItem } from "@/data/symptomsData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface SymptomCardProps {
  symptom: SymptomItem;
}

export function SymptomCard({ symptom }: SymptomCardProps) {
  const [isFaqOpen, setIsFaqOpen] = useState(false);

  return (
    <article
      id={symptom.slug}
      className="scroll-mt-28 rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-200 space-y-6"
    >
      {/* 1. Header & Title */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-xs font-semibold px-2.5 py-0.5">
              {symptom.bodyPartBn}
            </Badge>
            <Badge
              variant="outline"
              className="bg-muted/80 text-foreground border-border/80 text-xs font-medium px-2.5 py-0.5 gap-1.5 shadow-2xs"
            >
              <Search className="h-3 w-3 text-primary shrink-0" />
              <span className="text-foreground/80 font-medium">প্রচলিত জিজ্ঞাসা:</span>
              <span className="font-bold text-foreground">{symptom.popularQueryBn}</span>
            </Badge>
          </div>
          <span className="text-xs text-muted-foreground hidden sm:inline-block">
            {symptom.titleEn}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <span>{symptom.titleBn}</span>
        </h3>
      </header>

      {/* 2. Direct Answer Capsule (BLUF - Bottom Line Up Front) */}
      <section
        aria-label="সরাসরি চিকিৎসকের সারসংক্ষেপ"
        className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/20 p-4 sm:p-5"
      >
        <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm mb-2">
          <Stethoscope className="h-4 w-4 shrink-0" />
          <span>সরাসরি বিশেষজ্ঞ চিকিৎসকের সারসংক্ষেপ (BLUF Capsule)</span>
        </div>
        <p className="text-sm sm:text-base leading-relaxed text-foreground/90 font-medium">
          {symptom.blufAnswerBn}
        </p>
      </section>

      {/* 3. Potential Causes & Primary Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Causes */}
        <div className="rounded-xl border border-border/60 bg-muted/30 p-4 space-y-2.5">
          <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
            <FileText className="h-4 w-4 text-primary shrink-0" />
            <span>সম্ভাব্য প্রাথমিক কারণসমূহ</span>
          </h4>
          <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
            {symptom.possibleCausesBn.map((cause, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                <span className="leading-normal">{cause}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* First Actions */}
        <div className="rounded-xl border border-border/60 bg-muted/30 p-4 space-y-2.5">
          <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>প্রাথমিক করণীয় ও সতর্কতা</span>
          </h4>
          <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
            {symptom.initialActionsBn.map((action, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 mt-1 shrink-0" />
                <span className="leading-normal">{action}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 4. Matching Specialist Doctor Link */}
      <section
        aria-label="কোন বিশেষজ্ঞ ডাক্তার দেখাবেন"
        className="rounded-xl border border-primary/30 bg-primary/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">
            কোন বিশেষজ্ঞ ডাক্তার দেখাবেন?
          </div>
          <div className="text-base font-bold text-foreground flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary shrink-0" />
            <span>{symptom.specialtyNameBn}</span>
            {symptom.alternativeSpecialtyNameBn && (
              <span className="text-xs font-normal text-muted-foreground">
                (বিকল্প: {symptom.alternativeSpecialtyNameBn})
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            ফেনী সদরে চেম্বার ও ভিজিটিং শিডিউল দেখতে ডাক্তারের তালিকা দেখুন।
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {symptom.guideSlug && (
            <Link
              href={`/blog/${symptom.guideSlug}`}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 transition-all shadow-2xs"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>উপসর্গ সমাধান গাইড</span>
            </Link>
          )}
          <Link
            href={`/consultants/department/${symptom.specialtySlug}`}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-xs"
          >
            <span>ডাক্তার তালিকা ও সিরিয়াল</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          {symptom.alternativeSpecialtySlug && (
            <Link
              href={`/consultants/department/${symptom.alternativeSpecialtySlug}`}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-border/80 bg-background hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            >
              <span>{symptom.alternativeSpecialtyNameBn}</span>
            </Link>
          )}
        </div>
      </section>

      {/* 5. Red-Flag Emergency Triggers */}
      <section
        aria-label="রেড-ফ্ল্যাগ লক্ষণ ও জরুরি সতর্কতা"
        className="rounded-xl border border-rose-500/30 bg-rose-500/5 dark:bg-rose-950/25 p-4 sm:p-5 space-y-3"
      >
        <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-sm sm:text-base">
          <ShieldAlert className="h-5 w-5 shrink-0 animate-pulse text-rose-600" />
          <span>রেড-ফ্ল্যাগ লক্ষণ ও জরুরি সতর্কতা (Red-Flag Triggers)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-foreground/90 font-medium">
          {symptom.redFlagsBn.map((rf, idx) => (
            <div key={idx} className="flex items-start gap-2 bg-rose-500/10 dark:bg-rose-900/20 p-2.5 rounded-lg border border-rose-500/20">
              <AlertTriangle className="h-4 w-4 text-rose-600 dark:text-rose-400 mt-0.5 shrink-0" />
              <span className="leading-tight">{rf}</span>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-rose-500/20">
          <p className="text-xs text-rose-700 dark:text-rose-300 font-semibold leading-relaxed">
            {symptom.emergencyActionTextBn}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="tel:999"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 text-white font-bold text-xs hover:bg-rose-700 transition-colors shadow-2xs"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>কল ৯৯৯</span>
            </a>
            <Link
              href="/emergency/ambulances"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-300 dark:border-rose-800 bg-background text-rose-700 dark:text-rose-300 font-bold text-xs hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
            >
              <span>জরুরি অ্যাম্বুলেন্স</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Contextual Diagnostic Lab Test Pricing & Member Discount */}
      {symptom.relatedTests && symptom.relatedTests.length > 0 && (
        <section aria-label="প্রয়োজনীয় ডায়াগনস্টিক টেস্ট ও মেম্বার ছাড়" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-foreground">
              <Sparkles className="h-4 w-4 text-emerald-600" />
              <span>প্রয়োজনীয় ডায়াগনস্টিক টেস্ট ও হেলথ ক্লাব সুবিধা</span>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
              ফেনী সদরে নিশ্চিত ১০-৩০% মেম্বার ছাড়
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border/70">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-muted/70 text-muted-foreground font-semibold border-b border-border/70">
                <tr>
                  <th scope="col" className="p-3">টেস্টের নাম</th>
                  <th scope="col" className="p-3">উদ্দেশ্য / পরীক্ষা</th>
                  <th scope="col" className="p-3 whitespace-nowrap">নিয়মিত বাজারদর</th>
                  <th scope="col" className="p-3 whitespace-nowrap text-emerald-700 dark:text-emerald-400">হেলথ ক্লাব সুবিধা</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {symptom.relatedTests.map((test, idx) => (
                  <tr key={idx} className="hover:bg-muted/30 transition-colors">
                    <td className="p-3 font-semibold text-foreground">
                      <div>{test.testNameBn}</div>
                      <div className="text-[11px] text-muted-foreground font-normal">{test.testNameEn}</div>
                    </td>
                    <td className="p-3 text-muted-foreground text-xs leading-normal">
                      {test.purposeBn}
                    </td>
                    <td className="p-3 font-medium whitespace-nowrap text-muted-foreground">
                      {test.regularPriceRangeBn}
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                        {test.memberDiscountBn}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-muted-foreground leading-relaxed">
            * হেলথ ক্লাব মেম্বারশিপ কার্ড দেখালে ফেনী সদরের চুক্তিভুক্ত পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে ১০-৩০% মেম্বার ছাড় প্রযোজ্য।
          </p>
        </section>
      )}

      {/* 7. Collapsible FAQs for Voice/AEO Answer Extraction */}
      {symptom.faqs && symptom.faqs.length > 0 && (
        <section aria-label="সাধারণ প্রশ্নোত্তর" className="border-t border-border/60 pt-4">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setIsFaqOpen(!isFaqOpen)}
            className="w-full flex items-center justify-between text-xs sm:text-sm font-bold text-muted-foreground hover:text-foreground py-2 h-auto"
          >
            <span className="flex items-center gap-2">
              <span>সাধারণ চিকিৎসা সংক্রান্ত প্রশ্নোত্তর ({symptom.faqs.length})</span>
            </span>
            {isFaqOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>

          {isFaqOpen && (
            <div className="mt-3 space-y-3 pt-2">
              {symptom.faqs.map((faq, idx) => (
                <div key={idx} className="rounded-xl bg-muted/40 p-3.5 border border-border/50 space-y-1.5">
                  <div className="font-bold text-xs sm:text-sm text-foreground">
                    প্রশ্ন: {faq.qBn}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    উত্তর: {faq.aBn}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </article>
  );
}
