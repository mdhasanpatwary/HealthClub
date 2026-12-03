"use client";

import { useState } from "react";
import { Calculator, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trackEvent } from "@/lib/analytics";
import type { EnHealthToolSlug } from "@/lib/seo/enHealthToolsData";
import {
  CalcResult,
  calcBmiEn,
  calcBpSugarEn,
  calcBloodSugarConvertEn,
  calcCaloriesEn,
  calcWaterEn,
  calcPregnancyEn,
  calcOvulationEn,
  calcChildGrowthEn,
  calcBodyAgeEn,
} from "./enHealthToolCalc";

const TOOL_ANALYTICS_KEY: Record<
  EnHealthToolSlug,
  "bmi" | "water" | "ovulation" | "pregnancy_edd" | "bp_diabetes" | "calorie" | "child_growth" | "blood_sugar" | "body_age"
> = {
  "bmi-calculator": "bmi",
  "blood-pressure-evaluator": "bp_diabetes",
  "blood-sugar-converter": "blood_sugar",
  "calorie-calculator": "calorie",
  "water-intake-calculator": "water",
  "pregnancy-calculator": "pregnancy_edd",
  "ovulation-calculator": "ovulation",
  "child-growth-calculator": "child_growth",
  "body-age-calculator": "body_age",
};

interface EnHealthToolWidgetProps {
  slug: EnHealthToolSlug;
}

export function EnHealthToolWidget({ slug }: EnHealthToolWidgetProps) {
  const [heightCm, setHeightCm] = useState("168");
  const [weightKg, setWeightKg] = useState("68");
  const [systolic, setSystolic] = useState("120");
  const [diastolic, setDiastolic] = useState("80");
  const [fbsMmol, setFbsMmol] = useState("5.2");
  const [hba1c, setHba1c] = useState("5.7");
  const [age, setAge] = useState("30");
  const [sex, setSex] = useState<"male" | "female">("male");
  const [activityFactor, setActivityFactor] = useState("1.375");
  const [exerciseMinutes, setExerciseMinutes] = useState("30");
  const [dateStr, setDateStr] = useState(() => {
    const d = new Date(Date.now() - 42 * 86400000);
    return d.toISOString().slice(0, 10);
  });
  const [cycleDays, setCycleDays] = useState("28");
  const [childMonths, setChildMonths] = useState("12");
  const [childSex, setChildSex] = useState<"boy" | "girl">("boy");
  const [sleepHours, setSleepHours] = useState("7");
  const [exerciseDays, setExerciseDays] = useState("3");
  const [smoker, setSmoker] = useState(false);

  const [result, setResult] = useState<CalcResult | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    let computed: CalcResult | null = null;
    switch (slug) {
      case "bmi-calculator": {
        const h = parseFloat(heightCm);
        const w = parseFloat(weightKg);
        if (h > 40 && w > 5) computed = calcBmiEn(h, w);
        break;
      }
      case "blood-pressure-evaluator": {
        const s = parseFloat(systolic);
        const d = parseFloat(diastolic);
        const f = parseFloat(fbsMmol) || 0;
        if (s > 40 && d > 20) computed = calcBpSugarEn(s, d, f);
        break;
      }
      case "blood-sugar-converter": {
        const m = parseFloat(fbsMmol);
        const a1c = parseFloat(hba1c);
        if (m > 0 && a1c > 2) computed = calcBloodSugarConvertEn(m, a1c);
        break;
      }
      case "calorie-calculator": {
        const a = parseFloat(age);
        const w = parseFloat(weightKg);
        const h = parseFloat(heightCm);
        const af = parseFloat(activityFactor);
        if (a > 5 && w > 10 && h > 50) computed = calcCaloriesEn(a, w, h, sex, af);
        break;
      }
      case "water-intake-calculator": {
        const w = parseFloat(weightKg);
        const ex = parseFloat(exerciseMinutes) || 0;
        if (w > 10) computed = calcWaterEn(w, ex);
        break;
      }
      case "pregnancy-calculator":
        computed = calcPregnancyEn(dateStr);
        break;
      case "ovulation-calculator":
        computed = calcOvulationEn(dateStr, parseInt(cycleDays, 10) || 28);
        break;
      case "child-growth-calculator": {
        const mo = Math.min(60, Math.max(0, parseFloat(childMonths) || 0));
        const cw = parseFloat(weightKg);
        if (cw > 1) computed = calcChildGrowthEn(mo, cw, childSex);
        break;
      }
      case "body-age-calculator": {
        const a = parseFloat(age);
        const sl = parseFloat(sleepHours);
        const ed = parseFloat(exerciseDays) || 0;
        if (a >= 18) computed = calcBodyAgeEn(a, sl, ed, smoker);
        break;
      }
    }
    if (computed) {
      setResult(computed);
      trackEvent("health_tool_used", { tool_name: TOOL_ANALYTICS_KEY[slug], result_status: computed.tone });
    }
  };

  const toneStyles =
    result?.tone === "rose"
      ? "border-rose-500/35 bg-rose-500/10 text-rose-800 dark:text-rose-200"
      : result?.tone === "amber"
        ? "border-amber-500/35 bg-amber-500/10 text-amber-900 dark:text-amber-200"
        : "border-emerald-500/35 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200";

  return (
    <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-2xs space-y-6">
      <form onSubmit={handleCalculate} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(slug === "bmi-calculator" || slug === "calorie-calculator") && (
            <div className="space-y-1.5">
              <Label htmlFor="en-height-cm">Height (cm)</Label>
              <Input id="en-height-cm" type="number" step="0.5" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} required />
            </div>
          )}

          {(slug === "bmi-calculator" || slug === "calorie-calculator" || slug === "water-intake-calculator" || slug === "child-growth-calculator") && (
            <div className="space-y-1.5">
              <Label htmlFor="en-weight-kg">
                {slug === "child-growth-calculator" ? "Child Weight (kg)" : "Weight (kg)"}
              </Label>
              <Input id="en-weight-kg" type="number" step="0.1" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} required />
            </div>
          )}

          {slug === "blood-pressure-evaluator" && (
            <>
              <div className="space-y-1.5">
                <Label htmlFor="en-sbp">Systolic BP (mmHg)</Label>
                <Input id="en-sbp" type="number" value={systolic} onChange={(e) => setSystolic(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="en-dbp">Diastolic BP (mmHg)</Label>
                <Input id="en-dbp" type="number" value={diastolic} onChange={(e) => setDiastolic(e.target.value)} required />
              </div>
            </>
          )}

          {(slug === "blood-pressure-evaluator" || slug === "blood-sugar-converter") && (
            <div className="space-y-1.5">
              <Label htmlFor="en-fbs">Blood Glucose (mmol/L)</Label>
              <Input id="en-fbs" type="number" step="0.1" value={fbsMmol} onChange={(e) => setFbsMmol(e.target.value)} required />
            </div>
          )}

          {slug === "blood-sugar-converter" && (
            <div className="space-y-1.5">
              <Label htmlFor="en-a1c">HbA1c (%)</Label>
              <Input id="en-a1c" type="number" step="0.1" value={hba1c} onChange={(e) => setHba1c(e.target.value)} required />
            </div>
          )}

          {(slug === "calorie-calculator" || slug === "body-age-calculator") && (
            <div className="space-y-1.5">
              <Label htmlFor="en-age">Age (years)</Label>
              <Input id="en-age" type="number" value={age} onChange={(e) => setAge(e.target.value)} required />
            </div>
          )}

          {slug === "calorie-calculator" && (
            <>
              <div className="space-y-1.5">
                <Label htmlFor="en-sex">Biological Sex</Label>
                <select
                  id="en-sex"
                  value={sex}
                  onChange={(e) => setSex(e.target.value as "male" | "female")}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="en-act">Activity Level</Label>
                <select
                  id="en-act"
                  value={activityFactor}
                  onChange={(e) => setActivityFactor(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="1.2">Sedentary (Desk Job)</option>
                  <option value="1.375">Lightly Active (1-3x/wk)</option>
                  <option value="1.55">Moderately Active (3-5x/wk)</option>
                  <option value="1.725">Very Active (Daily)</option>
                </select>
              </div>
            </>
          )}

          {slug === "water-intake-calculator" && (
            <div className="space-y-1.5">
              <Label htmlFor="en-ex-mins">Daily Exercise (minutes)</Label>
              <Input id="en-ex-mins" type="number" value={exerciseMinutes} onChange={(e) => setExerciseMinutes(e.target.value)} />
            </div>
          )}

          {(slug === "pregnancy-calculator" || slug === "ovulation-calculator") && (
            <div className="space-y-1.5">
              <Label htmlFor="en-lmp">First Day of Last Period (LMP)</Label>
              <Input id="en-lmp" type="date" value={dateStr} onChange={(e) => setDateStr(e.target.value)} required />
            </div>
          )}

          {slug === "ovulation-calculator" && (
            <div className="space-y-1.5">
              <Label htmlFor="en-cycle">Average Cycle Length (days)</Label>
              <Input id="en-cycle" type="number" min={21} max={40} value={cycleDays} onChange={(e) => setCycleDays(e.target.value)} required />
            </div>
          )}

          {slug === "child-growth-calculator" && (
            <>
              <div className="space-y-1.5">
                <Label htmlFor="en-months">Child Age (0-60 months)</Label>
                <Input id="en-months" type="number" min={0} max={60} value={childMonths} onChange={(e) => setChildMonths(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="en-child-sex">Child Sex</Label>
                <select
                  id="en-child-sex"
                  value={childSex}
                  onChange={(e) => setChildSex(e.target.value as "boy" | "girl")}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <option value="boy">Boy</option>
                  <option value="girl">Girl</option>
                </select>
              </div>
            </>
          )}

          {slug === "body-age-calculator" && (
            <>
              <div className="space-y-1.5">
                <Label htmlFor="en-sleep">Average Sleep (hours/night)</Label>
                <Input id="en-sleep" type="number" step="0.5" value={sleepHours} onChange={(e) => setSleepHours(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="en-ex-days">Exercise Days / Week</Label>
                <Input id="en-ex-days" type="number" min={0} max={7} value={exerciseDays} onChange={(e) => setExerciseDays(e.target.value)} required />
              </div>
              <div className="flex items-center gap-2 pt-6">
                <input id="en-smoker" type="checkbox" checked={smoker} onChange={(e) => setSmoker(e.target.checked)} className="h-4 w-4 rounded border-input" />
                <Label htmlFor="en-smoker" className="text-sm font-normal cursor-pointer">Current smoker</Label>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit" className="gap-2">
            <Calculator className="h-4 w-4" />
            <span>Calculate Result</span>
          </Button>
          {result && (
            <Button type="button" variant="outline" onClick={() => setResult(null)} className="gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </Button>
          )}
        </div>
      </form>

      {result && (
        <div className={`rounded-2xl border p-5 space-y-2 ${toneStyles}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xl font-extrabold">{result.headline}</p>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-background/70 border border-current/20">
              {result.badge}
            </span>
          </div>
          <ul className="space-y-1 text-xs sm:text-sm opacity-90 list-disc pl-4">
            {result.details.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
