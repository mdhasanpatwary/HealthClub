"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  HeartPulse,
  Sparkles,
  RotateCcw,
  Activity,
} from "lucide-react";
import { toast } from "sonner";
import {
  evaluateBloodPressure,
  BpEvaluationResult,
} from "@/data/clinicalEvaluatorData";
import { trackEvent } from "@/lib/analytics";
import { BpResultView } from "./BpResultView";

export function BpEvaluatorTab() {
  const resultRef = useRef<HTMLDivElement>(null);
  const [systolic, setSystolic] = useState("120");
  const [diastolic, setDiastolic] = useState("80");
  const [result, setResult] = useState<BpEvaluationResult | null>(() =>
    evaluateBloodPressure(120, 80)
  );

  const scrollToResult = () => {
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 100);
  };

  const handleEvaluate = (e: React.FormEvent) => {
    e.preventDefault();
    const sys = parseFloat(systolic);
    const dia = parseFloat(diastolic);

    if (isNaN(sys) || isNaN(dia)) {
      toast.error("অনুগ্রহ করে সিস্টোলিক এবং ডায়াস্টোলিক রক্তচাপের সঠিক মান প্রদান করুন।");
      return;
    }

    if (sys < 50 || sys > 260) {
      toast.error("সিস্টোলিক রক্তচাপ সাধারণত ৫০ থেকে ২৬০ mmHg এর মধ্যে হয়ে থাকে।");
      return;
    }

    if (dia < 30 || dia > 180) {
      toast.error("ডায়াস্টোলিক রক্তচাপ সাধারণত ৩০ থেকে ১৮০ mmHg এর মধ্যে হয়ে থাকে।");
      return;
    }

    if (sys <= dia) {
      toast.error("সিস্টোলিক রক্তচাপ অবশ্যই ডায়াস্টোলিক রক্তচাপের চেয়ে বেশি হতে হবে।");
      return;
    }

    const evaluation = evaluateBloodPressure(sys, dia);
    setResult(evaluation);
    trackEvent("health_tool_used", {
      tool_name: "bp_diabetes",
      result_status: `BP_${evaluation.category}`,
    });
    toast.success("রক্তচাপের মূল্যায়ন সম্পন্ন হয়েছে!");
    scrollToResult();
  };

  const handleReset = () => {
    setSystolic("120");
    setDiastolic("80");
    setResult(evaluateBloodPressure(120, 80));
  };

  const applyPreset = (sys: number, dia: number) => {
    setSystolic(sys.toString());
    setDiastolic(dia.toString());
    setResult(evaluateBloodPressure(sys, dia));
    scrollToResult();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
      {/* Form Input Section */}
      <Card className="lg:col-span-5 border border-border/80 bg-background shadow-xs rounded-2xl sm:rounded-3xl">
        <CardContent className="p-4 sm:p-7 space-y-5">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl sm:rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-600 dark:text-rose-400 shrink-0">
              <HeartPulse className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white leading-tight">
                রক্তচাপ মূল্যায়ন (BP Evaluator)
              </h3>
              <p className="text-[11px] sm:text-xs text-muted-foreground">
                আন্তর্জাতিক হৃদরোগ গাইডলাইন অনুযায়ী শ্রেণীবিভাগ
              </p>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-muted-foreground">
              উদাহরণ মান (ট্যাপ করে দেখুন):
            </Label>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth pb-1 -mx-1 px-1 touch-pan-x">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="shrink-0 text-xs h-8 px-2.5 rounded-lg border-primary/30 hover:bg-primary/10 cursor-pointer"
                onClick={() => applyPreset(118, 76)}
              >
                118/76 (স্বাভাবিক)
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="shrink-0 text-xs h-8 px-2.5 rounded-lg border-amber-500/30 hover:bg-amber-500/10 cursor-pointer"
                onClick={() => applyPreset(126, 78)}
              >
                126/78 (উত্তোলিত)
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="shrink-0 text-xs h-8 px-2.5 rounded-lg border-orange-500/30 hover:bg-orange-500/10 cursor-pointer"
                onClick={() => applyPreset(136, 86)}
              >
                136/86 (স্টেজ ১)
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="shrink-0 text-xs h-8 px-2.5 rounded-lg border-red-500/30 hover:bg-red-500/10 cursor-pointer"
                onClick={() => applyPreset(150, 95)}
              >
                150/95 (স্টেজ ২)
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="shrink-0 text-xs h-8 px-2.5 rounded-lg border-rose-600/30 hover:bg-rose-600/10 cursor-pointer"
                onClick={() => applyPreset(188, 124)}
              >
                188/124 (ক্রাইসিস)
              </Button>
            </div>
          </div>

          <form onSubmit={handleEvaluate} className="space-y-4">
            {/* Systolic */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="bp-systolic" className="text-xs font-bold text-secondary dark:text-white">
                  সিস্টোলিক রক্তচাপ (উপরের সংখ্যা)
                </Label>
                <span className="text-[11px] font-mono text-muted-foreground">mmHg</span>
              </div>
              <div className="relative">
                <Input
                  id="bp-systolic"
                  type="number"
                  inputMode="numeric"
                  min="50"
                  max="260"
                  step="1"
                  placeholder="যেমন: ১২০"
                  value={systolic}
                  onChange={(e) => setSystolic(e.target.value)}
                  required
                  className="h-11 sm:h-10 font-mono text-base sm:text-lg font-bold pr-14"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-muted-foreground pointer-events-none">
                  mmHg
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                হৃৎপিণ্ডের সংকোচনকালীন চাপ (আদর্শ: ১২০ এর নিচে)
              </p>
            </div>

            {/* Diastolic */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="bp-diastolic" className="text-xs font-bold text-secondary dark:text-white">
                  ডায়াস্টোলিক রক্তচাপ (নিচের সংখ্যা)
                </Label>
                <span className="text-[11px] font-mono text-muted-foreground">mmHg</span>
              </div>
              <div className="relative">
                <Input
                  id="bp-diastolic"
                  type="number"
                  inputMode="numeric"
                  min="30"
                  max="180"
                  step="1"
                  placeholder="যেমন: ৮০"
                  value={diastolic}
                  onChange={(e) => setDiastolic(e.target.value)}
                  required
                  className="h-11 sm:h-10 font-mono text-base sm:text-lg font-bold pr-14"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-muted-foreground pointer-events-none">
                  mmHg
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                হৃৎপিণ্ডের প্রসারণকালীন চাপ (আদর্শ: ৮০ এর নিচে)
              </p>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2 pt-1 sm:pt-2">
              <Button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-xs h-11 text-sm sm:text-base cursor-pointer active:scale-[0.99] transition-transform"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                <span>রক্তচাপ মূল্যায়ন করুন</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                size="icon"
                className="h-11 w-11 shrink-0 rounded-xl cursor-pointer"
                title="রিসেট করুন"
              >
                <RotateCcw className="h-4 w-4 text-muted-foreground" />
              </Button>
            </div>
          </form>

          {/* Reference Info Card */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-muted/50 border border-border/60 text-xs space-y-2">
            <div className="font-semibold text-secondary dark:text-white flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-primary" />
              <span>আদর্শ রক্তচাপের আন্তর্জাতিক রেফারেন্স:</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-[11px] text-muted-foreground">
              <div>🟢 স্বাভাবিক: &lt;120 / &lt;80</div>
              <div>🟡 উত্তোলিত: 120-129 / &lt;80</div>
              <div>🟠 স্টেজ ১: 130-139 / 80-89</div>
              <div>🔴 স্টেজ ২: ≥140 / ≥90</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results & Guidelines Section */}
      <div ref={resultRef} className="lg:col-span-7 space-y-6 scroll-mt-28">
        <BpResultView result={result} />
      </div>
    </div>
  );
}
