"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Flame, Sparkles, RotateCcw } from "lucide-react";
import { toBanglaNums } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

export function CalorieCalculator() {
  const resultRef = useRef<HTMLDivElement>(null);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [activity, setActivity] = useState<"sedentary" | "light" | "moderate" | "active">("sedentary");

  const [result, setResult] = useState<{
    bmr: number;
    maintenance: number;
    weightLoss: number;
    weightGain: number;
  } | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const a = parseFloat(age) || 0;
    const h = parseFloat(heightCm) || 0;
    const w = parseFloat(weightKg) || 0;

    if (a <= 0 || h <= 0 || w <= 0) return;

    // Mifflin-St Jeor Equation
    let bmr = 10 * w + 6.25 * h - 5 * a;
    if (gender === "male") {
      bmr += 5;
    } else {
      bmr -= 161;
    }

    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
    };

    const maintenance = Math.round(bmr * activityMultipliers[activity]);
    const weightLoss = Math.max(1200, maintenance - 500);
    const weightGain = maintenance + 400;

    setResult({
      bmr: Math.round(bmr),
      maintenance,
      weightLoss,
      weightGain,
    });

    trackEvent("health_tool_used", {
      tool_name: "calorie",
      result_status: `${maintenance}kcal`,
    });

    // Auto-scroll on mobile to result
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 100);
  };

  const handleReset = () => {
    setAge("");
    setHeightCm("");
    setWeightKg("");
    setActivity("sedentary");
    setResult(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
      {/* Form Card */}
      <Card className="lg:col-span-6 border border-border/80 bg-background shadow-xs rounded-2xl sm:rounded-3xl">
        <CardContent className="p-4 sm:p-7 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-600 shrink-0">
              <Flame className="h-5 w-5 fill-orange-500/20" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white leading-tight">
                দৈনিক ক্যালোরি ও BMR ক্যালকুলেটর
              </h3>
              <p className="text-[11px] sm:text-xs text-muted-foreground">
                ওজন নিয়ন্ত্রণ ও ফিটনেসের জন্য প্রয়োজনীয় ক্যালোরি
              </p>
            </div>
          </div>

          <form onSubmit={handleCalculate} className="space-y-4">
            {/* Gender */}
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">
                লিঙ্গ
              </Label>
              <div
                role="radiogroup"
                aria-label="লিঙ্গ"
                className="grid grid-cols-2 gap-2"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={gender === "male"}
                  onClick={() => setGender("male")}
                  className={`py-2.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                    gender === "male"
                      ? "bg-orange-600 text-white border-orange-600 shadow-xs"
                      : "bg-background hover:bg-muted text-muted-foreground border-border"
                  }`}
                >
                  পুরুষ
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={gender === "female"}
                  onClick={() => setGender("female")}
                  className={`py-2.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                    gender === "female"
                      ? "bg-orange-600 text-white border-orange-600 shadow-xs"
                      : "bg-background hover:bg-muted text-muted-foreground border-border"
                  }`}
                >
                  নারী
                </button>
              </div>
            </div>

            {/* Age, Height, Weight */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="cal-age" className="text-[11px] sm:text-xs font-semibold">
                  বয়স (বছর)
                </Label>
                <Input
                  id="cal-age"
                  type="number"
                  inputMode="numeric"
                  placeholder="যেমন: ২৮"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  required
                  className="h-11 sm:h-10 text-base sm:text-sm font-semibold text-center sm:text-left"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cal-height" className="text-[11px] sm:text-xs font-semibold">
                  উচ্চতা (CM)
                </Label>
                <Input
                  id="cal-height"
                  type="number"
                  inputMode="decimal"
                  placeholder="যেমন: ১৭০"
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  required
                  className="h-11 sm:h-10 text-base sm:text-sm font-semibold text-center sm:text-left"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cal-weight" className="text-[11px] sm:text-xs font-semibold">
                  ওজন (কেজি)
                </Label>
                <Input
                  id="cal-weight"
                  type="number"
                  inputMode="decimal"
                  placeholder="যেমন: ৬৫"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  required
                  className="h-11 sm:h-10 text-base sm:text-sm font-semibold text-center sm:text-left"
                />
              </div>
            </div>

            {/* Activity Level */}
            <div className="space-y-1.5">
              <Label htmlFor="cal-activity" className="text-xs font-semibold">
                দৈনিক অ্যাক্টিভিটি লেভেল
              </Label>
              <select
                id="cal-activity"
                value={activity}
                onChange={(e) => setActivity(e.target.value as typeof activity)}
                className="w-full h-11 sm:h-10 px-3 rounded-xl border border-border bg-background text-xs sm:text-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary/20"
              >
                <option value="sedentary">
                  ডেস্ক জব / স্বাভাবিক চলাফেরা
                </option>
                <option value="light">
                  হালকা ব্যায়াম (সপ্তাহে ১-৩ দিন)
                </option>
                <option value="moderate">
                  মাঝারি ব্যায়াম (সপ্তাহে ৩-৫ দিন)
                </option>
                <option value="active">
                  ভারী শরীরচর্চা / সক্রিয় অ্যাথলেট
                </option>
              </select>
            </div>

            <div className="flex gap-2 pt-1 sm:pt-2">
              <Button type="submit" className="flex-1 h-11 bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm sm:text-base cursor-pointer shadow-xs active:scale-[0.99] transition-transform">
                <Flame className="mr-2 h-4 w-4 fill-white" />
                ক্যালোরি হিসেব করুন
              </Button>
              {result && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  size="icon"
                  aria-label="ক্যালকুলেটর রিসেট করুন"
                  className="h-11 w-11 rounded-xl cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Results Card */}
      <div ref={resultRef} className="lg:col-span-6 scroll-mt-28">
        <Card className="border border-border/80 bg-background shadow-xs rounded-2xl sm:rounded-3xl h-full flex flex-col justify-center">
          <CardContent className="p-4 sm:p-7">
            {result ? (
              <div className="space-y-4 animate-in fade-in-50 duration-200">
                <div className="text-center space-y-1">
                  <span className="text-[11px] sm:text-xs text-muted-foreground uppercase font-bold tracking-wider">
                    ওজন ঠিক রাখতে দৈনিক ক্যালোরি
                  </span>
                  <div className="flex items-baseline justify-center gap-1.5">
                    <span className="text-5xl font-black font-mono text-orange-600">
                      {toBanglaNums(result.maintenance)}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-muted-foreground">ক্যালোরি / দিন</span>
                  </div>
                </div>

                {/* Breakdown Grid */}
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5 pt-2">
                  <div className="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-muted/60 border border-border/60 text-center space-y-1">
                    <span className="text-[9px] sm:text-[10px] text-muted-foreground font-semibold block uppercase">
                      বেসিক BMR
                    </span>
                    <span className="text-xs sm:text-sm font-bold font-mono text-foreground">
                      {toBanglaNums(result.bmr)}
                    </span>
                  </div>
                  <div className="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-1">
                    <span className="text-[9px] sm:text-[10px] text-emerald-700 dark:text-emerald-300 font-semibold block uppercase">
                      ওজন কমাতে
                    </span>
                    <span className="text-xs sm:text-sm font-bold font-mono text-emerald-600">
                      {toBanglaNums(result.weightLoss)}
                    </span>
                  </div>
                  <div className="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-blue-500/10 border border-blue-500/20 text-center space-y-1">
                    <span className="text-[9px] sm:text-[10px] text-blue-700 dark:text-blue-300 font-semibold block uppercase">
                      ওজন বাড়াতে
                    </span>
                    <span className="text-xs sm:text-sm font-bold font-mono text-blue-600">
                      {toBanglaNums(result.weightGain)}
                    </span>
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 rounded-2xl bg-muted/40 border border-border text-xs text-muted-foreground flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-orange-500 shrink-0" />
                  <span className="text-[11px] sm:text-xs leading-relaxed">
                    বিজ্ঞানের প্রখ্যাত মিফলিন ফর্মুলা দ্বারা গণনাকৃত। বিশেষ ডায়েট চার্টের জন্য পুষ্টিবিদের পরামর্শ নিন।
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 sm:py-10 space-y-3">
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-orange-500/10 text-orange-600 flex items-center justify-center mx-auto">
                  <Flame className="h-7 w-7 sm:h-8 sm:w-8 fill-orange-500/20" />
                </div>
                <div className="space-y-1 max-w-sm mx-auto">
                  <h4 className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white">
                    স্মার্ট ক্যালোরি ট্র্যাকার
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    ফিটনেস ও সুস্বাস্থ্যের জন্য প্রতিদিন কত ক্যালোরি গ্রহণ করা উচিত তা উপরের ফর্মে সঠিক মান দিয়ে সহজেই গণনা করুন।
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
