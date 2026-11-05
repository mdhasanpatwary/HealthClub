"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Calendar,
  RotateCcw,
  Heart,
  CalendarDays,
  Baby,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { toBanglaNums } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import {
  calculateOvulation,
  generateUpcomingCycles,
  OvulationResult,
  CyclePrediction,
  OVULATION_SYMPTOMS,
} from "@/data/ovulationCalculatorData";

function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getTodayLocalDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function OvulationCalculator() {
  const [lmpDate, setLmpDate] = useState("");
  const [cycleLength, setCycleLength] = useState("28");
  const [result, setResult] = useState<OvulationResult | null>(null);
  const [upcomingCycles, setUpcomingCycles] = useState<CyclePrediction[]>([]);
  const [showPredictions, setShowPredictions] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const formatDisplayDate = (date: Date) => {
    return date.toLocaleDateString("bn-BD", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatShortDate = (date: Date) => {
    return date.toLocaleDateString("bn-BD", {
      month: "short",
      day: "numeric",
    });
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!lmpDate) {
      toast.error("অনুগ্রহ করে শেষ মাসিকের প্রথম দিন সিলেক্ট করুন।");
      return;
    }

    const lmp = parseLocalDate(lmpDate);
    const now = new Date();
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (lmp > todayMid) {
      toast.error("শেষ মাসিকের তারিখ ভবিষ্যতের হতে পারে না।");
      return;
    }

    const daysDiff = (todayMid.getTime() - lmp.getTime()) / (24 * 60 * 60 * 1000);
    if (daysDiff > 90) {
      toast.error("শেষ মাসিকের তারিখ ৯০ দিনের বেশি অতীত। অনুগ্রহ করে সাম্প্রতিক তারিখ দিন।");
      return;
    }

    const cycle = parseInt(cycleLength, 10) || 28;
    if (cycle < 20 || cycle > 45) {
      toast.error("মাসিক চক্র ২০ থেকে ৪৫ দিনের মধ্যে হওয়া উচিত।");
      return;
    }

    const calcResult = calculateOvulation(lmp, cycle);
    const predictions = generateUpcomingCycles(lmp, cycle, 4);

    setResult(calcResult);
    setUpcomingCycles(predictions);

    setTimeout(() => {
      if (resultRef.current) {
        resultRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }, 100);

    trackEvent("health_tool_used", {
      tool_name: "ovulation",
      result_status: `Cycle_${cycle}`,
    });

    toast.success("ওভুলেশন ও উর্বর দিনের হিসাব সফলভাবে সম্পন্ন হয়েছে!");
  };

  const handleReset = () => {
    setLmpDate("");
    setCycleLength("28");
    setResult(null);
    setUpcomingCycles([]);
    setShowPredictions(false);
    toast.info("ক্যালকুলেটর ফর্ম রিসেট করা হয়েছে।");
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Input Form Card */}
      <Card className="border border-border/80 bg-card shadow-sm rounded-2xl sm:rounded-3xl overflow-hidden">
        <div className="bg-gradient-to-r from-rose-500/10 via-pink-500/10 to-purple-500/10 p-4 sm:p-6 border-b border-border/60">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="h-4 w-4" />
            <span>মাসিক চক্রের তথ্য দিন</span>
          </div>
          <h2 className="text-lg sm:text-xl font-heading font-bold text-secondary dark:text-white mt-1">
            ওভুলেশন ও সর্বোচ্চ উর্বর দিন নির্ধারণ ফর্ম
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            আপনার শেষ মাসিকের প্রথম দিন এবং গড় সাইকেল দৈর্ঘ্য দিয়ে ডিম্বস্ফোটনের সম্ভাব্য তারিখ বের করুন।
          </p>
        </div>

        <CardContent className="p-4 sm:p-7">
          <form onSubmit={handleCalculate} className="space-y-5 sm:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* LMP Date Input */}
              <div className="space-y-2">
                <Label htmlFor="lmpDate" className="text-xs sm:text-sm font-semibold flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-rose-500" />
                  <span>শেষ মাসিকের প্রথম দিন (LMP)</span>
                  <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="lmpDate"
                  type="date"
                  max={getTodayLocalDateString()}
                  value={lmpDate}
                  onChange={(e) => setLmpDate(e.target.value)}
                  className="h-11 rounded-xl text-sm bg-background border-border"
                  required
                />
                <p className="text-[11px] sm:text-xs text-muted-foreground">
                  আপনার শেষ পিরিয়ডের রক্তপাত যেদিন শুরু হয়েছিল সেই তারিখটি দিন।
                </p>
              </div>

              {/* Cycle Length Input */}
              <div className="space-y-2">
                <Label htmlFor="cycleLength" className="text-xs sm:text-sm font-semibold flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-rose-500" />
                  <span>গড় মাসিক চক্রের দৈর্ঘ্য (দিন)</span>
                  <span className="text-red-500">*</span>
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="cycleLength"
                    type="number"
                    min="20"
                    max="45"
                    value={cycleLength}
                    onChange={(e) => setCycleLength(e.target.value)}
                    className="h-11 rounded-xl text-sm bg-background border-border font-medium"
                    required
                  />
                  <span className="text-xs font-semibold text-muted-foreground shrink-0 px-2">দিন</span>
                </div>
                {/* Quick Presets */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] text-muted-foreground mr-1">সাধারণ দৈর্ঘ্য:</span>
                  {[26, 28, 30, 32].map((len) => (
                    <button
                      key={len}
                      type="button"
                      onClick={() => setCycleLength(String(len))}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border transition-all ${
                        cycleLength === String(len)
                          ? "bg-rose-500 text-white border-rose-500 font-bold shadow-xs"
                          : "bg-muted/60 text-muted-foreground hover:bg-muted border-border/80"
                      }`}
                    >
                      {toBanglaNums(len)} দিন
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto min-w-[200px] h-11 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl shadow-md text-sm"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                <span>ওভুলেশন হিসাব করুন</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleReset}
                className="w-full sm:w-auto h-11 rounded-xl text-sm font-medium border-border/80"
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                <span>রিসেট</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Results Section */}
      {result && (
        <div ref={resultRef} className="space-y-6 sm:space-y-8 animate-in fade-in duration-300">
          {/* Hero Result Banner */}
          <Card className="border border-rose-500/30 bg-gradient-to-br from-rose-500/10 via-pink-500/5 to-purple-500/10 shadow-md rounded-2xl sm:rounded-3xl overflow-hidden">
            <CardContent className="p-5 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-rose-500/20 pb-5 text-center sm:text-left">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 text-xs font-bold">
                    <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                    <span>সম্ভাব্য ডিম্বস্ফোটন বা ওভুলেশন দিবস</span>
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-extrabold font-heading text-secondary dark:text-white">
                    {formatDisplayDate(result.ovulationDate)}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    আপনার {toBanglaNums(result.cycleLength)} দিনের সাইকেল অনুযায়ী ডিম্বাশয় থেকে ডিম্বাণু নির্গমনের সম্ভাব্য দিন।
                  </p>
                </div>

                <div className="shrink-0 p-3.5 sm:p-4 rounded-2xl bg-background/80 border border-rose-500/20 text-center shadow-xs">
                  <span className="text-[11px] font-semibold text-muted-foreground block">বাকি সময়</span>
                  <span className="text-lg sm:text-2xl font-extrabold text-rose-600 dark:text-rose-400 font-heading">
                    {result.isOvulationPast
                      ? `${toBanglaNums(Math.abs(result.daysUntilOvulation))} দিন পূর্বে`
                      : result.daysUntilOvulation === 0
                      ? "আজই ওভুলেশন দিবস!"
                      : `${toBanglaNums(result.daysUntilOvulation)} দিন বাকি`}
                  </span>
                </div>
              </div>

              {/* 3 Key Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                {/* Fertile Window */}
                <div className="p-4 rounded-2xl bg-card border border-rose-500/20 shadow-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-600 dark:text-rose-400">সর্বোচ্চ উর্বর দিন</span>
                    <Badge variant="secondary" className="text-[10px] bg-rose-500/10 text-rose-600 border-0">
                      ৬ দিনের উইন্ডো
                    </Badge>
                  </div>
                  <div className="text-sm sm:text-base font-bold text-secondary dark:text-white">
                    {formatShortDate(result.fertileWindowStart)} - {formatShortDate(result.fertileWindowEnd)}
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    এই দিনগুলোতে নিয়মিত সহবাসে গর্ভধারণের সর্বোচ্চ ৯৫% সম্ভাবনা থাকে।
                  </p>
                </div>

                {/* Next Period Date */}
                <div className="p-4 rounded-2xl bg-card border border-border/80 shadow-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-secondary dark:text-white">পরবর্তী পিরিয়ডের তারিখ</span>
                    <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                  </div>
                  <div className="text-sm sm:text-base font-bold text-secondary dark:text-white">
                    {formatDisplayDate(result.nextPeriodDate)}
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    গর্ভধারণ না হলে এই তারিখে পরবর্তী মাসিক চক্র শুরু হতে পারে।
                  </p>
                </div>

                {/* Pregnancy Test & Due Date */}
                <div className="p-4 rounded-2xl bg-card border border-border/80 shadow-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">প্রেগন্যান্সি টেস্ট করার দিন</span>
                    <Baby className="h-3.5 w-3.5 text-emerald-500" />
                  </div>
                  <div className="text-sm sm:text-base font-bold text-secondary dark:text-white">
                    {formatShortDate(result.pregnancyTestDate)} এর পর
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    পিরিয়ড মিস হওয়ার পর টেস্ট করলে ৯৯% নির্ভুল ফলাফল পাওয়া যায়।
                  </p>
                </div>
              </div>

              {/* If Conceived: Estimated Due Date Banner */}
              <div className="p-3.5 sm:p-4 rounded-xl bg-background/90 border border-border/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <Baby className="h-4 w-4 text-rose-500 shrink-0" />
                  <span>
                    যদি এই সাইকেলে গর্ভধারণ ঘটে, তবে সম্ভাব্য প্রসবের তারিখ (EDD):{" "}
                    <strong className="text-rose-600 dark:text-rose-400 font-bold">
                      {formatDisplayDate(result.estimatedDueDate)}
                    </strong>
                  </span>
                </div>
                <Badge variant="outline" className="border-rose-500/30 text-rose-600 shrink-0">
                  ৪০ সপ্তাহের গর্ভাবস্থা
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming 4-Month Cycle Forecast */}
          <Card className="border border-border/80 bg-card rounded-2xl sm:rounded-3xl shadow-sm overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-border/60 flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-rose-500" />
                  <span>পরবর্তী ৪ মাসের সম্ভাব্য ওভুলেশন ক্যালেন্ডার</span>
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  আগামী মাসগুলোর উর্বর দিন অনুযায়ী আপনার পারিবারিক পরিকল্পনা আগেভাগেই সাজিয়ে নিন।
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPredictions(!showPredictions)}
                className="text-xs font-semibold text-rose-600 dark:text-rose-400"
              >
                {showPredictions ? "সংক্ষেপ করুন" : "সব দেখুন"}
              </Button>
            </div>

            <CardContent className="p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {upcomingCycles.map((cycle) => (
                  <div
                    key={cycle.cycleNumber}
                    className="p-4 rounded-2xl bg-muted/40 border border-border/70 space-y-2 hover:border-rose-500/40 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-secondary dark:text-white">{cycle.monthNameBn}</span>
                      <Badge variant="secondary" className="text-[10px] font-mono">
                        সাইকেল #{toBanglaNums(cycle.cycleNumber)}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="text-rose-600 dark:text-rose-400 font-bold">
                        ওভুলেশন: {cycle.ovulationDateBn}
                      </div>
                      <div className="text-muted-foreground text-[11px]">
                        উর্বর দিন: {cycle.fertileWindowBn}
                      </div>
                      <div className="text-muted-foreground text-[11px]">
                        পরবর্তী পিরিয়ড: {cycle.nextPeriodBn}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Ovulation Symptoms Guide */}
      <section className="space-y-3 sm:space-y-4">
        <div className="space-y-1">
          <h3 className="font-heading font-bold text-base sm:text-xl text-secondary dark:text-white flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-rose-500" />
            <span>ওভুলেশন বা ডিম্বস্ফোটন বোঝার প্রধান শারীরিক লক্ষণসমূহ</span>
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            ক্যালকুলেটরের পাশাপাশি আপনার শরীরের এই ৪টি প্রাকৃতিক লক্ষণ খেয়াল করলে উর্বর দিন নিশ্চিত করা সহজ হয়:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {OVULATION_SYMPTOMS.map((symptom, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl bg-card border border-border/70 space-y-2 shadow-2xs hover:border-rose-500/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400">
                  {symptom.badgeBn}
                </span>
                <span className="text-[11px] font-mono text-muted-foreground">{symptom.titleEn}</span>
              </div>
              <h4 className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white">
                {symptom.titleBn}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {symptom.descriptionBn}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
