"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Baby,
  Scale,
  Ruler,
  Calendar,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Utensils,
  CheckCircle2,
  HeartPulse,
} from "lucide-react";
import { toast } from "sonner";
import { toBanglaNums } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import {
  evaluateChildGrowth,
  ChildGender,
  ChildGrowthEvaluation,
} from "@/data/childGrowthData";

function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function calculateMonthsFromDob(dob: Date): number {
  const now = new Date();
  const yearsDiff = now.getFullYear() - dob.getFullYear();
  const monthsDiff = now.getMonth() - dob.getMonth();
  const daysDiff = now.getDate() - dob.getDate();

  let totalMonths = yearsDiff * 12 + monthsDiff;
  if (daysDiff < 0) {
    totalMonths -= 1;
  }
  return Math.max(0, Math.min(60, totalMonths));
}

function getTodayLocalDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function ChildGrowthCalculator() {
  const [gender, setGender] = useState<ChildGender>("boy");
  const [ageMode, setAgeMode] = useState<"dob" | "months">("dob");
  const [dobString, setDobString] = useState("");
  const [directMonths, setDirectMonths] = useState("12");
  const [weightKg, setWeightKg] = useState("");
  const [heightCm, setHeightCm] = useState("");

  const [result, setResult] = useState<ChildGrowthEvaluation | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();

    let computedMonths = 0;
    if (ageMode === "dob") {
      if (!dobString) {
        toast.error("অনুগ্রহ করে শিশুর জন্ম তারিখ দিন।");
        return;
      }
      const dob = parseLocalDate(dobString);
      const now = new Date();
      if (dob > now) {
        toast.error("জন্ম তারিখ ভবিষ্যতের হতে পারে না।");
        return;
      }
      computedMonths = calculateMonthsFromDob(dob);
    } else {
      const parsed = parseInt(directMonths, 10);
      if (isNaN(parsed) || parsed < 0 || parsed > 60) {
        toast.error("বয়স ০ থেকে ৬০ মাসের মধ্যে হতে হবে (৫ বছর পর্যন্ত)।");
        return;
      }
      computedMonths = parsed;
    }

    const weight = parseFloat(weightKg);
    if (isNaN(weight) || weight <= 1 || weight > 40) {
      toast.error("অনুগ্রহ করে শিশুর সঠিক ওজন দিন (১.৫ থেকে ৪০ কেজি)।");
      return;
    }

    let parsedHeight: number | undefined;
    if (heightCm.trim()) {
      const h = parseFloat(heightCm);
      if (isNaN(h) || h < 35 || h > 135) {
        toast.error("উচ্চতা ৩৫ থেকে ১৩৫ সেমির মধ্যে হওয়া উচিত।");
        return;
      }
      parsedHeight = h;
    }

    const evaluation = evaluateChildGrowth(gender, computedMonths, weight, parsedHeight);
    setResult(evaluation);

    setTimeout(() => {
      if (resultRef.current) {
        resultRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }, 100);

    trackEvent("health_tool_used", {
      tool_name: "child_growth",
      result_status: `${gender}_${evaluation.weightStatus}`,
    });

    toast.success("শিশুর শারীরিক বৃদ্ধি মূল্যায়ন সম্পন্ন হয়েছে!");
  };

  const handleReset = () => {
    setDobString("");
    setDirectMonths("12");
    setWeightKg("");
    setHeightCm("");
    setResult(null);
    toast.info("ফর্ম রিসেট করা হয়েছে।");
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Input Card */}
      <Card className="border border-border/80 bg-card shadow-sm rounded-2xl sm:rounded-3xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-emerald-500/10 p-4 sm:p-6 border-b border-border/60">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-wider">
            <Baby className="h-4 w-4" />
            <span>WHO শিশু বৃদ্ধি মূল্যায়ন ফরম</span>
          </div>
          <h2 className="text-lg sm:text-xl font-heading font-bold text-secondary dark:text-white mt-1">
            শিশুর বয়স অনুযায়ী আদর্শ ওজন ও উচ্চতা নির্ণয়
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            বিশ্ব স্বাস্থ্য সংস্থা (WHO) এর আন্তর্জাতিক চার্ট অনুযায়ী ০-৫ বছর বয়সী শিশুর সুষম পুষ্টি স্ট্যাটাস যাচাই করুন।
          </p>
        </div>

        <CardContent className="p-4 sm:p-7">
          <form onSubmit={handleCalculate} className="space-y-5 sm:space-y-6">
            {/* Gender Toggle */}
            <div className="space-y-2">
              <Label className="text-xs sm:text-sm font-semibold text-secondary dark:text-white">
                শিশুর লিঙ্গ সিলেক্ট করুন <span className="text-red-500">*</span>
              </Label>
              <div className="grid grid-cols-2 gap-3 max-w-md">
                <button
                  type="button"
                  onClick={() => setGender("boy")}
                  className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs sm:text-sm font-bold transition-all ${gender === "boy"
                      ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted border-border/80"
                    }`}
                >
                  <span>ছেলে শিশু (Boy)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGender("girl")}
                  className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs sm:text-sm font-bold transition-all ${gender === "girl"
                      ? "bg-pink-600 text-white border-pink-600 shadow-sm"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted border-border/80"
                    }`}
                >
                  <span>মেয়ে শিশু (Girl)</span>
                </button>
              </div>
            </div>

            {/* Age Mode Switcher */}
            <div className="space-y-3">
              <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="ageMode"
                    checked={ageMode === "dob"}
                    onChange={() => setAgeMode("dob")}
                    className="accent-primary"
                  />
                  <span>জন্ম তারিখ দিয়ে হিসাব</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="ageMode"
                    checked={ageMode === "months"}
                    onChange={() => setAgeMode("months")}
                    className="accent-primary"
                  />
                  <span>সরাসরি বয়স (মাসে)</span>
                </label>
              </div>

              {ageMode === "dob" ? (
                <div className="space-y-1.5 max-w-md">
                  <Label htmlFor="childDob" className="text-xs sm:text-sm font-semibold flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-blue-500" />
                    <span>জন্ম তারিখ</span>
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="childDob"
                    type="date"
                    max={getTodayLocalDateString()}
                    value={dobString}
                    onChange={(e) => setDobString(e.target.value)}
                    className="h-11 rounded-xl text-sm bg-background border-border"
                    required
                  />
                </div>
              ) : (
                <div className="space-y-1.5 max-w-md">
                  <Label htmlFor="directMonths" className="text-xs sm:text-sm font-semibold flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-blue-500" />
                    <span>শিশুর বয়স (মাস হিসেবে: ০-৬০)</span>
                    <span className="text-red-500">*</span>
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="directMonths"
                      type="number"
                      min="0"
                      max="60"
                      value={directMonths}
                      onChange={(e) => setDirectMonths(e.target.value)}
                      className="h-11 rounded-xl text-sm bg-background border-border"
                      required
                    />
                    <span className="text-xs font-semibold text-muted-foreground shrink-0 px-2">মাস</span>
                  </div>
                </div>
              )}
            </div>

            {/* Weight and Height */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Weight */}
              <div className="space-y-1.5">
                <Label htmlFor="weightKg" className="text-xs sm:text-sm font-semibold flex items-center gap-1.5">
                  <Scale className="h-4 w-4 text-blue-500" />
                  <span>বর্তমান ওজন (কেজি)</span>
                  <span className="text-red-500">*</span>
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="weightKg"
                    type="number"
                    step="0.1"
                    min="1.5"
                    max="40"
                    placeholder="যেমন: ৮.৫"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="h-11 rounded-xl text-sm bg-background border-border font-medium"
                    required
                  />
                  <span className="text-xs font-semibold text-muted-foreground shrink-0 px-2">কেজি</span>
                </div>
              </div>

              {/* Height */}
              <div className="space-y-1.5">
                <Label htmlFor="heightCm" className="text-xs sm:text-sm font-semibold flex items-center gap-1.5">
                  <Ruler className="h-4 w-4 text-blue-500" />
                  <span>বর্তমান উচ্চতা / দৈর্ঘ্য (সেমি - ঐচ্ছিক)</span>
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="heightCm"
                    type="number"
                    step="0.5"
                    min="35"
                    max="135"
                    placeholder="যেমন: ৭৫.৫"
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    className="h-11 rounded-xl text-sm bg-background border-border"
                  />
                  <span className="text-xs font-semibold text-muted-foreground shrink-0 px-2">সেমি</span>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto min-w-[200px] h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md text-sm"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                <span>বৃদ্ধি ও ওজন মূল্যায়ন করুন</span>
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
          <Card className={`border shadow-md rounded-2xl sm:rounded-3xl overflow-hidden ${result.weightStatusBg}`}>
            <CardContent className="p-5 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-border/60 pb-5 text-center sm:text-left">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background/80 text-xs font-bold shadow-2xs">
                    <Baby className="h-3.5 w-3.5 text-blue-600" />
                    <span>
                      {result.gender === "boy" ? "ছেলে শিশুর" : "মেয়ে শিশুর"} বয়স: {toBanglaNums(result.ageMonths)} মাস
                    </span>
                  </div>
                  <h3 className={`text-2xl sm:text-3xl font-extrabold font-heading ${result.weightStatusColor}`}>
                    {result.weightStatusBn}
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground/80">
                    বিশ্ব স্বাস্থ্য সংস্থার (WHO) স্ট্যান্ডার্ড মানদণ্ডে আপনার শিশুর বর্তমান ওজন মূল্যায়ন।
                  </p>
                </div>

                <div className="shrink-0 p-3.5 sm:p-4 rounded-2xl bg-background/90 border border-border/80 text-center shadow-xs">
                  <span className="text-[11px] font-semibold text-muted-foreground block">বর্তমান ওজন</span>
                  <span className="text-xl sm:text-2xl font-extrabold text-foreground font-heading">
                    {toBanglaNums(result.weightKg)} কেজি
                  </span>
                </div>
              </div>

              {/* 3 Metric Comparison Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
                {/* Ideal Median Weight */}
                <div className="p-4 rounded-2xl bg-background/90 border border-border/80 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-muted-foreground">WHO আদর্শ মধ্যম ওজন</span>
                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  </div>
                  <div className="text-lg sm:text-xl font-extrabold text-secondary dark:text-white">
                    {toBanglaNums(result.idealWeightMedian)} কেজি
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    ৫০তম পার্সেন্টাইলে এই বয়সের শিশুদের প্রত্যাশিত স্ট্যান্ডার্ড ওজন।
                  </p>
                </div>

                {/* Healthy Range */}
                <div className="p-4 rounded-2xl bg-background/90 border border-border/80 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-muted-foreground">স্বাভাবিক ওজনের রেঞ্জ</span>
                    <HeartPulse className="h-4 w-4 text-blue-500" />
                  </div>
                  <div className="text-sm sm:text-base font-bold text-secondary dark:text-white">
                    {toBanglaNums(result.idealWeightRangeBn)}
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    এই সীমার মধ্যে থাকা শিশুদের বৃদ্ধি চিকিৎসাগতভাবে সুষম ও নিরাপদ।
                  </p>
                </div>

                {/* Weight Difference */}
                <div className="p-4 rounded-2xl bg-background/90 border border-border/80 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-muted-foreground">মধ্যম ওজনের সাথে পার্থক্য</span>
                    <Scale className="h-4 w-4 text-primary" />
                  </div>
                  <div className="text-sm sm:text-base font-bold text-secondary dark:text-white">
                    {result.weightDiffKg > 0 ? "+" : ""}
                    {toBanglaNums(result.weightDiffKg)} কেজি
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    {result.weightDiffKg >= 0 ? "আদর্শ গড়ের চেয়ে ভারী" : "আদর্শ গড়ের চেয়ে কম"}
                  </p>
                </div>
              </div>

              {/* Height Status (if provided) */}
              {result.heightStatus && (
                <div className="p-3.5 sm:p-4 rounded-xl bg-background/90 border border-border/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-2">
                    <Ruler className="h-4 w-4 text-blue-500 shrink-0" />
                    <span>
                      উচ্চতা মূল্যায়ন ({toBanglaNums(result.heightCm)} সেমি):{" "}
                      <strong className="font-bold text-secondary dark:text-white">
                        {result.heightStatusBn}
                      </strong>{" "}
                      (স্বাভাবিক রেঞ্জ: {toBanglaNums(result.idealHeightRangeBn)})
                    </span>
                  </div>
                  <Badge variant="outline" className="border-blue-500/30 text-blue-600 shrink-0">
                    WHO গ্রোথ চার্ট
                  </Badge>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Age-Specific Nutritional Guidance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Nutritional Advice */}
            <Card className="border border-border/80 bg-card rounded-2xl shadow-xs">
              <CardContent className="p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                  <Utensils className="h-4 w-4" />
                  <span>বয়স উপযোগী খাদ্য ও পুষ্টি নির্দেশিকা ({toBanglaNums(result.ageMonths)} মাস)</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                  {result.nutritionalAdviceBn.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Warning Red Flags */}
            <Card className="border border-red-500/30 bg-red-500/5 dark:bg-red-950/10 rounded-2xl shadow-xs">
              <CardContent className="p-5 sm:p-6 space-y-3">
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-bold text-sm">
                  <AlertTriangle className="h-4 w-4" />
                  <span>কখন শিশু বিশেষজ্ঞের পরামর্শ নিবেন?</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-foreground/80">
                  {result.warningSignsBn.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">•</span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

