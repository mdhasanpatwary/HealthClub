"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { SurgeryGuideData } from "@/types/surgery";
import {
  Stethoscope,
  Clock,
  Printer,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  HeartPulse,
  Hospital,
  ArrowRight,
  Activity,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface SurgeryGuideSectionProps {
  data: SurgeryGuideData;
}

export function SurgeryGuideSection({ data }: SurgeryGuideSectionProps) {
  const printAreaRef = useRef<HTMLDivElement>(null);

  if (!data || !data.procedures || data.procedures.length === 0) {
    return null;
  }

  const handlePrint = () => {
    toast.success("সার্জারি ও ওটি প্রস্তুতি গাইডের প্রিন্ট ভিউ খোলা হচ্ছে...");
    setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <section id="surgery-procedures-hub" className="scroll-mt-24 space-y-8">
      {/* Section Header */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-primary font-bold text-xs uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
            <HeartPulse className="h-3.5 w-3.5" />
            <span>সার্জিক্যাল প্রসিডিউর, ওটি প্যাকেজ ও প্রস্তুতি হাব ২০২৬</span>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handlePrint}
            className="print:hidden text-xs gap-1.5 h-8 font-semibold rounded-full border-primary/30 hover:bg-primary/10 hover:text-primary transition-colors"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>প্রিন্ট / PDF গাইড</span>
          </Button>
        </div>

        <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
          {data.titleBn}
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {data.subtitleBn}
        </p>
      </div>

      {/* Direct BLUF Answer Capsule */}
      {data.blufSummaryBn && (
        <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-card p-4 sm:p-5 text-xs sm:text-sm text-foreground/90 leading-relaxed shadow-xs flex items-start gap-3.5">
          <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-foreground">
              একনজরে ফেনীর সার্জারি ও অপারেশন প্রস্তুতি (Quick Surgical Overview):
            </h4>
            <p className="text-muted-foreground">{data.blufSummaryBn}</p>
          </div>
        </div>
      )}

      {/* Printable Area */}
      <div ref={printAreaRef} id="surgery-guide-print-area" className="space-y-8">
        {/* Core High-Demand Procedures Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-base sm:text-lg text-foreground flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <span>ফেনীতে শীর্ষ ৬টি সাধারণ সার্জারি ও আধুনিক ওটি পদ্ধতি</span>
            </h3>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              বিএমডিসি-নিবন্ধিত সার্জন দ্বারা পরিচালিত
            </span>
          </div>

          <div className="grid gap-4 sm:gap-5">
            {data.procedures.map((proc) => (
              <div
                key={proc.id}
                className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs hover:border-primary/40 transition-colors space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 border-b border-border/40 pb-3">
                  <div>
                    <span className="text-[11px] font-semibold text-primary uppercase tracking-wider bg-primary/10 px-2 py-0.5 rounded-md inline-block mb-1">
                      {proc.categoryBn}
                    </span>
                    <h4 className="font-heading font-extrabold text-base sm:text-lg text-foreground">
                      {proc.nameBn}
                    </h4>
                    <p className="text-xs text-muted-foreground font-medium">
                      {proc.nameEn}
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-1.5 shrink-0">
                    <span className="text-xs font-bold text-foreground bg-muted/60 px-2.5 py-1 rounded-md">
                      বাজারদর: {proc.regularPriceRangeBn}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md">
                      {proc.healthClubBenefitBn}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {proc.procedureSummaryBn}
                </p>

                {/* Quick Spec Matrix */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-muted/30 p-3 rounded-xl border border-border/40">
                  <div>
                    <span className="text-muted-foreground text-[11px] block">পদ্ধতি:</span>
                    <span className="font-semibold text-foreground text-xs">{proc.surgicalMethodBn}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[11px] block">অ্যানেসথেসিয়া:</span>
                    <span className="font-semibold text-foreground text-xs">{proc.anesthesiaTypeBn}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[11px] block">হাসপাতাল অবস্থান:</span>
                    <span className="font-semibold text-foreground text-xs">{proc.hospitalStayBn}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground text-[11px] block">রিকভারি সময়:</span>
                    <span className="font-semibold text-foreground text-xs">{proc.recoveryTimelineBn}</span>
                  </div>
                </div>

                {/* Indications & Prep Grid */}
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1.5 bg-card border border-border/60 p-3 rounded-xl">
                    <span className="font-bold text-foreground flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                      কখন অপারেশন আবশ্যক (লক্ষণ/ইন্ডিকেশন):
                    </span>
                    <ul className="space-y-1 text-muted-foreground">
                      {proc.indicationsBn.map((ind, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <span className="text-primary font-bold">•</span>
                          <span>{ind}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-1.5 bg-card border border-border/60 p-3 rounded-xl">
                    <span className="font-bold text-foreground flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-primary" />
                      অপারেশন-পূর্ব প্রস্তুতি ও যত্ন:
                    </span>
                    <ul className="space-y-1 text-muted-foreground">
                      {proc.preparationTipsBn.map((tip, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <span className="text-primary font-bold">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PAC Screening Protocol Section */}
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="font-heading font-bold text-base sm:text-lg text-foreground flex items-center gap-2">
              <Stethoscope className="h-4 w-4 text-primary" />
              <span>{data.pacProtocol.titleBn}</span>
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {data.pacProtocol.subtitleBn}
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 overflow-hidden shadow-xs bg-card">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead className="bg-muted/70 text-foreground font-bold border-b border-border">
                  <tr>
                    <th className="p-3 sm:p-3.5">পরীক্ষার নাম (Test Name)</th>
                    <th className="p-3 sm:p-3.5 hidden md:table-cell">ক্লিনিক্যাল উদ্দেশ্য</th>
                    <th className="p-3 sm:p-3.5">কখন করবেন</th>
                    <th className="p-3 sm:p-3.5">বাজার ফি রেঞ্জ</th>
                    <th className="p-3 sm:p-3.5">হেলথ ক্লাব মেম্বার সুবিধা</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 text-foreground/90">
                  {data.pacProtocol.tests.map((test, idx) => (
                    <tr key={idx} className="hover:bg-muted/30 transition-colors">
                      <td className="p-3 sm:p-3.5 font-semibold">
                        <div>{test.testNameBn}</div>
                        <div className="text-[11px] text-muted-foreground font-normal">{test.testNameEn}</div>
                      </td>
                      <td className="p-3 sm:p-3.5 text-muted-foreground hidden md:table-cell text-xs leading-relaxed">
                        {test.clinicalPurposeBn}
                      </td>
                      <td className="p-3 sm:p-3.5 text-xs text-muted-foreground">
                        {test.timelineBn}
                      </td>
                      <td className="p-3 sm:p-3.5 font-medium whitespace-nowrap">
                        {test.regularPriceRangeBn}
                      </td>
                      <td className="p-3 sm:p-3.5 whitespace-nowrap">
                        <span className="inline-flex items-center text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                          {test.healthClubBenefitBn}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-3 bg-muted/20 border-t border-border/50 text-[11px] text-muted-foreground">
              {data.pacProtocol.clinicalNoticeBn}
            </div>
          </div>
        </div>

        {/* NPO Fasting Guidelines */}
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="font-heading font-bold text-base sm:text-lg text-foreground flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <span>{data.npoGuidelines.titleBn}</span>
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {data.npoGuidelines.subtitleBn}
            </p>
          </div>

          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5 text-xs sm:text-sm text-foreground/90 leading-relaxed shadow-xs">
            <p className="text-muted-foreground">{data.npoGuidelines.rationaleBn}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {data.npoGuidelines.guidelines.map((npo, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border/80 bg-card p-4 shadow-xs space-y-2.5 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground">
                    {npo.foodCategoryBn}
                  </span>
                  <span className="text-xs font-extrabold text-amber-700 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">
                    {npo.minimumHoursBn} পূর্বে
                  </span>
                </div>
                <div className="text-[11px] text-muted-foreground">
                  <span className="font-semibold text-foreground">অনুমোদিত খাদ্য: </span>
                  {npo.allowedItemsBn.join(", ")}
                </div>
                <p className="text-[11px] text-muted-foreground border-t border-border/40 pt-2 leading-relaxed">
                  {npo.clinicalRationaleBn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Post-Op Warning Signs */}
        {data.emergencyOtWarningSignsBn && data.emergencyOtWarningSignsBn.length > 0 && (
          <div className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-4 sm:p-5 space-y-3 shadow-xs">
            <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-sm sm:text-base">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <span>অপারেশন-পরবর্তী জরুরি বিপদচিহ্ন (তাৎক্ষণিক ওটি/হাসপাতালে যোগাযোগ করুন):</span>
            </div>
            <ul className="grid sm:grid-cols-2 gap-2 text-xs text-rose-950 dark:text-rose-200">
              {data.emergencyOtWarningSignsBn.map((sign, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5 text-rose-600 shrink-0 mt-0.5" />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Verified Feni Sadar Partner Facilities */}
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="font-heading font-bold text-base sm:text-lg text-foreground flex items-center gap-2">
              <Hospital className="h-4 w-4 text-primary" />
              <span>ফেনী সদরের ভেরিফায়েড পার্টনার হাসপাতাল ও ওটি সুবিধা</span>
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              শুধুমাত্র ফেনী সদরের চুক্তিভুক্ত হাসপাতাল ও ল্যাবে হেলথ ক্লাব মেম্বারশিপ প্রযোজ্য
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {data.feniPartnerFacilities.map((fac, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border/80 bg-card p-4 shadow-xs space-y-3 hover:border-primary/40 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-1.5">
                    <h4 className="font-bold text-sm text-foreground">
                      {fac.nameBn}
                    </h4>
                    {fac.partnerStatus ? (
                      <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full whitespace-nowrap">
                        অফিসিয়াল পার্টনার
                      </span>
                    ) : (
                      <span className="text-[10px] font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full whitespace-nowrap">
                        {fac.typeBn.includes("সরকারি") && !fac.typeBn.includes("বেসরকারি")
                          ? "সরকারি হাসপাতাল"
                          : "নন-পার্টনার"}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{fac.locationBn}</p>
                  <div className="text-xs font-semibold text-primary">
                    হটলাইন: <a href={`tel:${fac.phone}`} className="hover:underline">{fac.phone}</a>
                  </div>
                  <ul className="text-[11px] text-muted-foreground space-y-1 border-t border-border/40 pt-2">
                    {fac.otCapabilitiesBn.map((cap, cIdx) => (
                      <li key={cIdx} className="flex items-start gap-1">
                        <span className="text-primary font-bold">•</span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-border/40 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground text-[11px]">মেম্বার সুবিধা:</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    {fac.healthClubDiscountBn}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reviewer & E-E-A-T Attribution */}
        <div className="rounded-2xl border border-border/80 bg-muted/30 p-4 sm:p-5 text-xs text-muted-foreground space-y-2 leading-relaxed">
          <div className="flex items-center gap-2 font-bold text-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>মেডিকেল তথ্য পর্যালোচনা ও ক্লিনিক্যাল রেফারেন্স (BMDC & WHO Guidelines)</span>
          </div>
          <p>
            এই সার্জারি ও অপারেশন প্রস্তুতি গাইডটি বিশ্ব স্বাস্থ্য সংস্থা (WHO Surgical Safety Checklist), আমেরিকান সোসাইটি অব অ্যানেসথেসিওলজিস্টস (ASA) ফাস্টিং প্রটোকল এবং বিএমডিসি নিবন্ধিত জেনারেল ও ল্যাপারোস্কোপিক সার্জনদের নির্দেশিকা অনুসরণে সংকলিত।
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
            <span className="text-muted-foreground font-semibold">
              মেডিকেল তথ্য পর্যালোচনা করেছেন: হেলথ ক্লাব এডিটোরিয়াল টিম
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
