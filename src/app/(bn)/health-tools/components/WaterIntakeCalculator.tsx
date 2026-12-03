"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Droplet, Sparkles, GlassWater, RotateCcw } from "lucide-react";
import { toBanglaNums } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

export function WaterIntakeCalculator() {
  const resultRef = useRef<HTMLDivElement>(null);
  const [weightKg, setWeightKg] = useState("");
  const [activityLevel, setActivityLevel] = useState<"sedentary" | "moderate" | "heavy">("sedentary");
  const [weather, setWeather] = useState<"normal" | "hot">("normal");

  const [result, setResult] = useState<{
    liters: number;
    glasses: number;
  } | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const weight = parseFloat(weightKg) || 0;
    if (weight <= 0) return;

    // Base: 35ml per kg of body weight
    let totalMl = weight * 35;

    // Activity adjustment
    if (activityLevel === "moderate") totalMl += 500;
    if (activityLevel === "heavy") totalMl += 1000;

    // Weather adjustment
    if (weather === "hot") totalMl += 500;

    const liters = totalMl / 1000;
    const glasses = Math.round(totalMl / 250);

    setResult({
      liters: parseFloat(liters.toFixed(1)),
      glasses,
    });

    trackEvent("health_tool_used", {
      tool_name: "water",
      result_status: `${liters.toFixed(1)}L`,
    });

    // Auto-scroll on mobile to result
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 100);
  };

  const handleReset = () => {
    setWeightKg("");
    setActivityLevel("sedentary");
    setWeather("normal");
    setResult(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
      {/* Input Form */}
      <Card className="lg:col-span-6 border border-border/80 bg-background shadow-xs rounded-2xl sm:rounded-3xl">
        <CardContent className="p-4 sm:p-7 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 shrink-0">
              <Droplet className="h-5 w-5 fill-cyan-500/20" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white leading-tight">
                দৈনিক পানির চাহিদা ক্যালকুলেটর
              </h3>
              <p className="text-[11px] sm:text-xs text-muted-foreground">
                ওজন ও পরিশ্রমের ভিত্তিতে পানির পরিমাণ
              </p>
            </div>
          </div>

          <form onSubmit={handleCalculate} className="space-y-4">
            {/* Weight */}
            <div className="space-y-1.5">
              <Label htmlFor="water-weight" className="text-xs font-semibold">
                আপনার ওজন (কেজি - KG)
              </Label>
              <div className="relative">
                <Input
                  id="water-weight"
                  type="number"
                  inputMode="decimal"
                  step="0.5"
                  min="10"
                  max="250"
                  placeholder="যেমন: ৬৫"
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  required
                  className="h-11 sm:h-10 text-base sm:text-sm font-semibold pr-12"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground pointer-events-none">
                  কেজি
                </span>
              </div>
            </div>

            {/* Activity */}
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">
                দৈনিক কাজের / শারীরিক সক্রিয়তার মাত্রা
              </Label>
              <div
                role="radiogroup"
                aria-label="দৈনিক কাজের / শারীরিক সক্রিয়তার মাত্রা"
                className="grid grid-cols-3 gap-1.5 sm:gap-2"
              >
                {[
                  { id: "sedentary", label: "স্বাভাবিক / কম" },
                  { id: "moderate", label: "মাঝারি পরিশ্রম" },
                  { id: "heavy", label: "ভারী ব্যায়াম" },
                ].map((item) => (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={activityLevel === item.id}
                    key={item.id}
                    onClick={() => setActivityLevel(item.id as typeof activityLevel)}
                    className={`py-2.5 px-1 text-[11px] sm:text-xs font-bold rounded-xl border transition-all text-center cursor-pointer ${
                      activityLevel === item.id
                        ? "bg-cyan-600 text-white border-cyan-600 shadow-xs"
                        : "bg-background hover:bg-muted text-muted-foreground border-border"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Climate / Weather */}
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">
                আবহাওয়া ও পরিবেশ
              </Label>
              <div
                role="radiogroup"
                aria-label="আবহাওয়া ও পরিবেশ"
                className="grid grid-cols-2 gap-2"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={weather === "normal"}
                  onClick={() => setWeather("normal")}
                  className={`py-2.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                    weather === "normal"
                      ? "bg-cyan-600 text-white border-cyan-600 shadow-xs"
                      : "bg-background hover:bg-muted text-muted-foreground border-border"
                  }`}
                >
                  স্বাভাবিক / শীতকাল
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={weather === "hot"}
                  onClick={() => setWeather("hot")}
                  className={`py-2.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                    weather === "hot"
                      ? "bg-cyan-600 text-white border-cyan-600 shadow-xs"
                      : "bg-background hover:bg-muted text-muted-foreground border-border"
                  }`}
                >
                  গরম / অতিরিক্ত ঘাম
                </button>
              </div>
            </div>

            <div className="flex gap-2 pt-1 sm:pt-2">
              <Button type="submit" className="flex-1 h-11 bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm sm:text-base cursor-pointer shadow-xs active:scale-[0.99] transition-transform">
                <Droplet className="mr-2 h-4 w-4 fill-white" />
                পানির পরিমাণ হিসেব করুন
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

      {/* Result Card */}
      <div ref={resultRef} className="lg:col-span-6 scroll-mt-28">
        <Card className="border border-border/80 bg-background shadow-xs rounded-2xl sm:rounded-3xl h-full flex flex-col justify-center">
          <CardContent className="p-4 sm:p-7">
            {result ? (
              <div className="space-y-5 text-center animate-in fade-in-50 duration-200">
                <div className="space-y-2">
                  <span className="text-[11px] sm:text-xs text-muted-foreground uppercase font-bold tracking-wider">
                    আপনার দৈনিক পানির লক্ষ্যমাত্রা
                  </span>
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-5xl sm:text-6xl font-black font-mono text-cyan-600">
                      {toBanglaNums(result.liters)}
                    </span>
                    <span className="text-base sm:text-lg font-bold text-muted-foreground">
                      লিটার / দিন
                    </span>
                  </div>
                </div>

                {/* Glass Visualizer */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center gap-3">
                  <GlassWater className="h-6 w-6 text-cyan-600 shrink-0" />
                  <span className="text-xs sm:text-base font-bold text-secondary dark:text-white">
                    আনুমানিক{" "}
                    <strong className="text-cyan-600 font-mono text-base sm:text-lg">{toBanglaNums(result.glasses)}</strong>{" "}
                    গ্লাস (২৫০ মি.লি.) পানি
                  </span>
                </div>

                {/* Hydration Tips */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-muted/60 border border-border text-left space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-cyan-600 shrink-0" />
                    <span>সুস্থ থাকার হাইড্রেশন টিপস</span>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1.5 list-disc list-inside leading-relaxed">
                    <li>ঘুম থেকে উঠে সকালে ১ গ্লাস স্বাভাবিক তাপমাত্রার পানি পান করুন।</li>
                    <li>ভারী খাবার খাওয়ার ঠিক সাথে সাথে অতিরিক্ত পানি না খেয়ে ৩০ মিনিট আগে বা পরে পান করুন।</li>
                    <li>বাইরে বের হলে সব সময় সাথে পানির বোতল রাখুন।</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 sm:py-10 space-y-3">
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-cyan-500/10 text-cyan-600 flex items-center justify-center mx-auto">
                  <Droplet className="h-7 w-7 sm:h-8 sm:w-8 fill-cyan-500/20" />
                </div>
                <div className="space-y-1 max-w-sm mx-auto">
                  <h4 className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white">
                    জানুন দৈনিক কতটুকু পানি প্রয়োজন
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    পর্যাপ্ত পানি পানে কিডনি ও ত্বক সুস্থ থাকে। উপরের ফর্মে আপনার ওজন দিয়ে সঠিক চাহিদা বের করুন।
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
