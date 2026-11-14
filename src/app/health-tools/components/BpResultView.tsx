"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  HeartHandshake,
  Apple,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Stethoscope,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { toBanglaNums } from "@/lib/utils";
import { BpEvaluationResult } from "@/data/clinicalEvaluatorData";

interface BpResultViewProps {
  result: BpEvaluationResult | null;
}

export function BpResultView({ result }: BpResultViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<"action" | "diet" | "warnings">("action");

  if (!result) return null;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Main Result Card */}
      <Card
        className={`border shadow-xs rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-300 ${result.bgColor} ${result.borderColor}`}
      >
        <CardContent className="p-4 sm:p-7 space-y-5">
          {/* Header Badge & Category */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-bold text-muted-foreground">
                ক্লিনিক্যাল ফলাফল
              </span>
              <h4 className="text-lg sm:text-2xl font-heading font-black text-secondary dark:text-white leading-tight">
                {result.titleBn}
              </h4>
            </div>
            <Badge className={`${result.badgeBg} font-bold text-xs py-1 px-3 rounded-full shrink-0 self-start sm:self-auto shadow-xs`}>
              {result.badgeBn}
            </Badge>
          </div>

          {/* Numbers Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            <div className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-background/80 backdrop-blur-xs border border-border/60 text-center">
              <span className="text-[10px] sm:text-[11px] text-muted-foreground font-medium block">
                সিস্টোলিক
              </span>
              <div className="text-lg sm:text-2xl font-black font-mono text-secondary dark:text-white">
                {toBanglaNums(result.systolic)}
                <span className="text-[10px] sm:text-xs font-normal text-muted-foreground ml-1">mmHg</span>
              </div>
            </div>

            <div className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-background/80 backdrop-blur-xs border border-border/60 text-center">
              <span className="text-[10px] sm:text-[11px] text-muted-foreground font-medium block">
                ডায়াস্টোলিক
              </span>
              <div className="text-lg sm:text-2xl font-black font-mono text-secondary dark:text-white">
                {toBanglaNums(result.diastolic)}
                <span className="text-[10px] sm:text-xs font-normal text-muted-foreground ml-1">mmHg</span>
              </div>
            </div>

            <div className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-background/80 backdrop-blur-xs border border-border/60 text-center">
              <span className="text-[10px] sm:text-[11px] text-muted-foreground font-medium block">
                পালস প্রেসার
              </span>
              <div className="text-lg sm:text-2xl font-black font-mono text-secondary dark:text-white">
                {toBanglaNums(result.pulsePressure)}
                <span className="text-[10px] sm:text-xs font-normal text-muted-foreground ml-1">mmHg</span>
              </div>
            </div>

            <div className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-background/80 backdrop-blur-xs border border-border/60 text-center">
              <span className="text-[10px] sm:text-[11px] text-muted-foreground font-medium block">
                গড় ধমনী চাপ
              </span>
              <div className="text-lg sm:text-2xl font-black font-mono text-secondary dark:text-white">
                {toBanglaNums(result.meanArterialPressure)}
                <span className="text-[10px] sm:text-xs font-normal text-muted-foreground ml-1">mmHg</span>
              </div>
            </div>
          </div>

          {/* Summary Text */}
          <p className="text-xs sm:text-sm text-secondary/90 dark:text-white/90 leading-relaxed font-medium">
            {result.summaryBn}
          </p>

          {/* Visual BP Spectrum Bar */}
          <div className="space-y-1.5 pt-1">
            <div className="flex justify-between text-[9px] sm:text-[10px] font-bold text-muted-foreground px-0.5">
              <span>লো</span>
              <span>স্বাভাবিক</span>
              <span>উত্তোলিত</span>
              <span>স্টেজ ১</span>
              <span>স্টেজ ২</span>
              <span>ক্রাইসিস</span>
            </div>
            <div className="h-3 sm:h-3.5 w-full bg-muted rounded-full overflow-hidden flex gap-0.5 p-0.5 border border-border/80">
              <div
                className={`h-full flex-1 rounded-l-full ${
                  result.category === "hypotension" ? "bg-sky-500 ring-2 ring-sky-300" : "bg-sky-400/40"
                }`}
              />
              <div
                className={`h-full flex-1 ${
                  result.category === "normal" ? "bg-primary ring-2 ring-emerald-300" : "bg-primary/40"
                }`}
              />
              <div
                className={`h-full flex-1 ${
                  result.category === "elevated" ? "bg-amber-500 ring-2 ring-amber-300" : "bg-amber-400/40"
                }`}
              />
              <div
                className={`h-full flex-1 ${
                  result.category === "stage1" ? "bg-orange-500 ring-2 ring-orange-300" : "bg-orange-400/40"
                }`}
              />
              <div
                className={`h-full flex-1 ${
                  result.category === "stage2" ? "bg-red-500 ring-2 ring-red-300" : "bg-red-400/40"
                }`}
              />
              <div
                className={`h-full flex-1 rounded-r-full ${
                  result.category === "crisis" ? "bg-rose-600 ring-2 ring-rose-300 animate-pulse" : "bg-rose-600/40"
                }`}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interactive Clinical Guidance Sub-Tabs */}
      <Card className="border border-border/80 bg-background shadow-xs rounded-2xl sm:rounded-3xl overflow-hidden">
        <CardContent className="p-4 sm:p-7 space-y-5">
          {/* Sub-tab Switchers */}
          <div className="flex border-b border-border/80 pb-2.5 gap-1.5 overflow-x-auto no-scrollbar scroll-smooth -mx-1 px-1 touch-pan-x">
            <button
              type="button"
              onClick={() => setActiveSubTab("action")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeSubTab === "action"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>অ্যাকশন প্ল্যান</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSubTab("diet")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeSubTab === "diet"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <Apple className="h-4 w-4" />
              <span>খাদ্যাভ্যাস ও পুষ্টি</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSubTab("warnings")}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                activeSubTab === "warnings"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <ShieldAlert className="h-4 w-4" />
              <span>সতর্কবার্তা</span>
            </button>
          </div>

          {/* Sub-Tab Contents */}
          {activeSubTab === "action" && (
            <div className="space-y-3 animate-in fade-in-50 duration-200">
              <h5 className="text-xs font-bold text-secondary dark:text-white uppercase tracking-wider">
                করণীয় পদক্ষেপ ও জীবনযাত্রা:
              </h5>
              <ul className="space-y-2.5">
                {result.actionPlanBn.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeSubTab === "diet" && (
            <div className="space-y-3 animate-in fade-in-50 duration-200">
              <h5 className="text-xs font-bold text-secondary dark:text-white uppercase tracking-wider">
                সোডিয়াম ও খাদ্যতালিকা নির্দেশনা:
              </h5>
              <ul className="space-y-2.5">
                {result.dietTipsBn.map((diet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed">
                    <Apple className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{diet}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeSubTab === "warnings" && (
            <div className="space-y-3 animate-in fade-in-50 duration-200">
              <h5 className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
                বিপদচিহ্ন বা জরুরি লক্ষণ:
              </h5>
              <ul className="space-y-2.5">
                {result.warningSignsBn.map((warn, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-muted-foreground leading-relaxed">
                    <AlertTriangle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{warn}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Doctor Referral Link Banner */}
          <div className="pt-2 border-t border-border/60">
            <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div className="text-xs">
                  <div className="font-bold text-secondary dark:text-white">
                    পরামর্শযোগ্য বিশেষজ্ঞ:
                  </div>
                  <div className="text-muted-foreground font-medium">
                    {result.recommendedDoctorBn}
                  </div>
                </div>
              </div>
              <Link
                prefetch={false}
                href="/consultants"
                className={buttonVariants({
                  size: "sm",
                  className: "w-full sm:w-auto text-xs font-bold shrink-0 h-10 px-4",
                })}
              >
                <span>ফেনীতে ডাক্তার খুঁজুন</span>
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
