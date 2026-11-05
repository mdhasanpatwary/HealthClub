"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  ArrowRightLeft,
  RotateCcw,
  HeartPulse,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { toBanglaNums } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import {
  convertMmolToMgdl,
  convertMgdlToMmol,
  evaluateSugarLevel,
  evaluateHba1cLevel,
  SugarTiming,
} from "@/data/bloodSugarConverterData";

export default function BloodSugarConverter() {
  const [activeTab, setActiveTab] = useState<"units" | "hba1c">("units");

  // Mode 1: Glucose Units
  const [mmolValue, setMmolValue] = useState("6.5");
  const [mgdlValue, setMgdlValue] = useState("117.1");
  const [timing, setTiming] = useState<SugarTiming>("fasting");

  // Mode 2: HbA1c
  const [hba1cValue, setHba1cValue] = useState("6.8");

  // Calculations
  const currentMmol = parseFloat(mmolValue);
  const sugarEval = !isNaN(currentMmol) && currentMmol > 0
    ? evaluateSugarLevel(currentMmol, timing)
    : null;

  const currentHba1c = parseFloat(hba1cValue);
  const hba1cEval = !isNaN(currentHba1c) && currentHba1c >= 4 && currentHba1c <= 18
    ? evaluateHba1cLevel(currentHba1c)
    : null;

  const handleMmolChange = (val: string) => {
    setMmolValue(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      setMgdlValue(String(convertMmolToMgdl(num)));
    } else {
      setMgdlValue("");
    }
  };

  const handleMgdlChange = (val: string) => {
    setMgdlValue(val);
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      setMmolValue(String(convertMgdlToMmol(num)));
    } else {
      setMmolValue("");
    }
  };

  const setQuickMmol = (val: number) => {
    setMmolValue(String(val));
    setMgdlValue(String(convertMmolToMgdl(val)));
    trackEvent("health_tool_used", {
      tool_name: "blood_sugar",
      result_status: `mmol_${val}`,
    });
  };

  const setQuickHba1c = (val: number) => {
    setHba1cValue(String(val));
    trackEvent("health_tool_used", {
      tool_name: "blood_sugar",
      result_status: `hba1c_${val}`,
    });
  };

  const handleReset = () => {
    setMmolValue("6.5");
    setMgdlValue("117.1");
    setHba1cValue("6.8");
    setTiming("fasting");
    toast.info("ডিফল্ট মানে রিসেট করা হয়েছে।");
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Mode Switcher Tabs */}
      <div className="flex items-center justify-center">
        <div className="bg-muted/80 p-1.5 rounded-2xl border border-border/80 flex items-center gap-1.5 shadow-2xs w-full max-w-md">
          <button
            type="button"
            onClick={() => setActiveTab("units")}
            className={`flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === "units"
                ? "bg-background text-emerald-600 dark:text-emerald-400 shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <ArrowRightLeft className="h-4 w-4" />
            <span>mmol/L ⇄ mg/dL কনভার্টার</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("hba1c")}
            className={`flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === "hba1c"
                ? "bg-background text-rose-600 dark:text-rose-400 shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Activity className="h-4 w-4" />
            <span>HbA1c ⇄ গড় শর্করা (eAG)</span>
          </button>
        </div>
      </div>

      {activeTab === "units" ? (
        /* Tab 1: Unit Converter */
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border border-border/80 bg-card shadow-sm rounded-2xl sm:rounded-3xl overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 p-4 sm:p-6 border-b border-border/60">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <ArrowRightLeft className="h-4 w-4" />
                <span>দ্বিমুখী ব্লাড সুগার কনভার্টার</span>
              </div>
              <h2 className="text-lg sm:text-xl font-heading font-bold text-secondary dark:text-white mt-1">
                mmol/L থেকে mg/dL এবং mg/dL থেকে mmol/L রূপান্তর
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                যেকোনো একটি ঘরে মান লিখলে অন্য ঘরটি স্বয়ংক্রিয়ভাবে পরিবর্তিত হবে।
              </p>
            </div>

            <CardContent className="p-4 sm:p-7 space-y-6">
              {/* Timing Selector */}
              <div className="space-y-2">
                <Label className="text-xs sm:text-sm font-semibold flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-emerald-600" />
                  <span>রক্ত পরীক্ষার অবস্থা (Timing Context)</span>
                </Label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: "fasting", label: "খালি পেটে (Fasting / FBS)", desc: "কমপক্ষে ৮-১০ ঘণ্টা অভুক্ত" },
                    { id: "post_meal", label: "খাওয়ার ২ ঘণ্টা পর (2h ABF)", desc: "খাবারের প্রথম লোকমা থেকে ২ ঘণ্টা" },
                    { id: "random", label: "যেকোনো সময় (Random / RBS)", desc: "খাবারের হিসাব ছাড়া যে কোনো সময়" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTiming(t.id as SugarTiming)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        timing === t.id
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold shadow-2xs"
                          : "bg-muted/40 border-border/70 text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-bold">{t.label}</div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">{t.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Two-Way Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-center">
                {/* mmol/L */}
                <div className="p-4 sm:p-5 rounded-2xl bg-muted/30 border border-border/80 space-y-2">
                  <Label htmlFor="mmolInput" className="text-xs sm:text-sm font-bold flex items-center justify-between">
                    <span>আন্তর্জাতিক মান (mmol/L)</span>
                    <Badge variant="outline" className="text-[10px]">বাংলাদেশ ও ইউরোপ</Badge>
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="mmolInput"
                      type="number"
                      step="0.1"
                      min="1"
                      max="40"
                      value={mmolValue}
                      onChange={(e) => handleMmolChange(e.target.value)}
                      className="h-12 text-lg sm:text-xl font-bold font-mono bg-background border-border"
                    />
                    <span className="text-xs font-bold text-muted-foreground px-2 shrink-0">mmol/L</span>
                  </div>
                </div>

                {/* mg/dL */}
                <div className="p-4 sm:p-5 rounded-2xl bg-muted/30 border border-border/80 space-y-2">
                  <Label htmlFor="mgdlInput" className="text-xs sm:text-sm font-bold flex items-center justify-between">
                    <span>কনভেনশনাল মান (mg/dL)</span>
                    <Badge variant="outline" className="text-[10px]">যুক্তরাষ্ট্র ও ভারত</Badge>
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="mgdlInput"
                      type="number"
                      step="1"
                      min="20"
                      max="720"
                      value={mgdlValue}
                      onChange={(e) => handleMgdlChange(e.target.value)}
                      className="h-12 text-lg sm:text-xl font-bold font-mono bg-background border-border"
                    />
                    <span className="text-xs font-bold text-muted-foreground px-2 shrink-0">mg/dL</span>
                  </div>
                </div>
              </div>

              {/* Quick Preset Buttons */}
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-muted-foreground block">সাধারণ শর্করার মান সিলেক্ট করুন:</span>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { label: "৫.০ mmol/L (খালি পেটে স্বাভাবিক)", val: 5.0 },
                    { label: "৬.০ mmol/L (প্রি-ডায়াবেটিস)", val: 6.0 },
                    { label: "৭.০ mmol/L (ডায়াবেটিস থ্রেশহোল্ড)", val: 7.0 },
                    { label: "৭.৮ mmol/L (খাওয়ার পর স্বাভাবিক)", val: 7.8 },
                    { label: "১১.১ mmol/L (খাওয়ার পর ডায়াবেটিস)", val: 11.1 },
                  ].map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setQuickMmol(p.val)}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-muted/60 hover:bg-muted border border-border/70 text-foreground transition-all"
                    >
                      {p.label}
                    </button>
                  ))}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleReset}
                    className="text-xs h-7 px-2 text-muted-foreground"
                  >
                    <RotateCcw className="h-3 w-3 mr-1" />
                    রিসেট
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Real-time Status Card */}
          {sugarEval && (
            <Card className={`border shadow-sm rounded-2xl sm:rounded-3xl overflow-hidden ${sugarEval.badgeBg}`}>
              <CardContent className="p-5 sm:p-7 space-y-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background/80 text-xs font-bold shadow-2xs">
                      <HeartPulse className="h-3.5 w-3.5 text-emerald-600" />
                      <span>রক্তের শর্করা ক্লিনিক্যাল বিশ্লেষণ</span>
                    </div>
                    <h3 className={`text-xl sm:text-2xl font-extrabold font-heading ${sugarEval.badgeColor}`}>
                      {sugarEval.statusBn}
                    </h3>
                  </div>

                  <div className="shrink-0 p-3 rounded-xl bg-background/90 border border-border/80 text-center">
                    <span className="text-[11px] font-semibold text-muted-foreground block">কনভার্ট করা মান</span>
                    <span className="text-base sm:text-lg font-bold font-mono">
                      {toBanglaNums(mmolValue)} mmol/L = {toBanglaNums(mgdlValue)} mg/dL
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                  {sugarEval.descriptionBn}
                </p>

                <div className="p-4 rounded-xl bg-background/90 border border-border/80 space-y-2">
                  <span className="text-xs font-bold text-secondary dark:text-white flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    চিকিৎসা ও খাদ্যাভ্যাস পরামর্শ:
                  </span>
                  <ul className="space-y-1.5 text-xs text-muted-foreground">
                    {sugarEval.recommendationsBn.map((r, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-emerald-500 font-bold">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      ) : (
        /* Tab 2: HbA1c to eAG Converter */
        <div className="space-y-6 animate-in fade-in duration-200">
          <Card className="border border-border/80 bg-card shadow-sm rounded-2xl sm:rounded-3xl overflow-hidden">
            <div className="bg-gradient-to-r from-rose-500/10 via-pink-500/10 to-purple-500/10 p-4 sm:p-6 border-b border-border/60">
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
                <Activity className="h-4 w-4" />
                <span>HbA1c থেকে ৩ মাসের গড় গ্লুকোজ রূপান্তর</span>
              </div>
              <h2 className="text-lg sm:text-xl font-heading font-bold text-secondary dark:text-white mt-1">
                হিমোগ্লোবিন এওয়ানসি (HbA1c) ও এস্টিমেটেড অ্যাভারেজ গ্লুকোজ (eAG)
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                আমেরিকান ডায়াবেটিস অ্যাসোসিয়েশন (ADA) স্বীকৃত ফর্মুলায় আপনার ৩ মাসের গড় রক্তের শর্করা হিসাব করুন।
              </p>
            </div>

            <CardContent className="p-4 sm:p-7 space-y-6">
              {/* HbA1c Input */}
              <div className="max-w-md space-y-2">
                <Label htmlFor="hba1cInput" className="text-xs sm:text-sm font-bold flex items-center justify-between">
                  <span>আপনার HbA1c টেস্টের মান (%)</span>
                  <Badge variant="outline" className="text-[10px]">৩ মাসের গড়</Badge>
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="hba1cInput"
                    type="number"
                    step="0.1"
                    min="4"
                    max="18"
                    value={hba1cValue}
                    onChange={(e) => setHba1cValue(e.target.value)}
                    className="h-12 text-lg sm:text-xl font-bold font-mono bg-background border-border"
                  />
                  <span className="text-sm font-bold text-muted-foreground px-2 shrink-0">%</span>
                </div>
              </div>

              {/* Quick Presets for HbA1c */}
              <div className="space-y-1.5">
                <span className="text-xs font-semibold text-muted-foreground block">সাধারণ HbA1c মান:</span>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { label: "৫.৪% (স্বাভাবিক নন-ডায়াবেটিক)", val: 5.4 },
                    { label: "৬.০% (প্রি-ডায়াবেটিস)", val: 6.0 },
                    { label: "৬.৫% (ডায়াবেটিস ডায়াগনোসিস)", val: 6.5 },
                    { label: "৭.০% (ডায়াবেটিস রোগীদের লক্ষ্যমাত্রা)", val: 7.0 },
                    { label: "৮.৫% (অনিয়ন্ত্রিত ডায়াবেটিস)", val: 8.5 },
                  ].map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setQuickHba1c(p.val)}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-muted/60 hover:bg-muted border border-border/70 text-foreground transition-all"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* HbA1c Result Card */}
          {hba1cEval && (
            <Card className={`border shadow-sm rounded-2xl sm:rounded-3xl overflow-hidden ${hba1cEval.badgeBg}`}>
              <CardContent className="p-5 sm:p-7 space-y-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-muted-foreground">৩ মাসের সার্বিক নিয়ন্ত্রণ স্ট্যাটাস</span>
                    <h3 className={`text-xl sm:text-2xl font-extrabold font-heading ${hba1cEval.badgeColor}`}>
                      {hba1cEval.statusBn}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-background/90 border border-border/80 text-center">
                      <span className="text-[11px] font-semibold text-muted-foreground block">গড় শর্করা (eAG)</span>
                      <span className="text-base sm:text-lg font-bold font-mono text-secondary dark:text-white">
                        {toBanglaNums(hba1cEval.eagMmol)} mmol/L
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-background/90 border border-border/80 text-center">
                      <span className="text-[11px] font-semibold text-muted-foreground block">গড় শর্করা (mg/dL)</span>
                      <span className="text-base sm:text-lg font-bold font-mono text-secondary dark:text-white">
                        {toBanglaNums(hba1cEval.eagMgdl)} mg/dL
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                  {hba1cEval.descriptionBn}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
