import type { EnHealthToolSlug } from "@/lib/seo/enHealthToolsData";

export interface CalcResult {
  headline: string;
  badge: string;
  tone: "emerald" | "amber" | "rose";
  details: string[];
}

export function calcBmiEn(heightCm: number, weightKg: number): CalcResult {
  const m = heightCm / 100;
  const bmi = weightKg / (m * m);
  const idealMin = Math.round(18.5 * m * m);
  const idealMax = Math.round(22.9 * m * m);
  let badge = "Normal Weight (South Asian)";
  let tone: CalcResult["tone"] = "emerald";
  if (bmi < 18.5) {
    badge = "Underweight (< 18.5)";
    tone = "amber";
  } else if (bmi >= 25) {
    badge = "Obesity (>= 25.0 South Asian)";
    tone = "rose";
  } else if (bmi >= 23) {
    badge = "Overweight (23.0 - 24.9 South Asian)";
    tone = "amber";
  }
  return {
    headline: `BMI: ${bmi.toFixed(1)} kg/m²`,
    badge,
    tone,
    details: [
      `Recommended South Asian healthy weight for ${Math.round(heightCm)} cm: ${idealMin} - ${idealMax} kg`,
      "South Asian obesity cut-off starts at BMI 25.0 (earlier than the global 30.0 threshold).",
    ],
  };
}

export function calcBpSugarEn(systolic: number, diastolic: number, fbsMmol: number): CalcResult {
  let badge = "Normal Cardiovascular & Glucose Profile";
  let tone: CalcResult["tone"] = "emerald";
  const details: string[] = [];

  if (systolic >= 180 || diastolic >= 120) {
    badge = "Hypertensive Crisis — Urgent Medical Care";
    tone = "rose";
    details.push("Blood pressure >= 180/120 mmHg requires emergency hospital evaluation immediately.");
  } else if (systolic >= 140 || diastolic >= 90) {
    badge = "Stage 2 Hypertension";
    tone = "rose";
    details.push("Elevated blood pressure; schedule an Internal Medicine or Cardiology consultation.");
  } else if (systolic >= 130 || diastolic >= 80) {
    badge = "Stage 1 Hypertension / Elevated BP";
    tone = "amber";
    details.push("Monitor BP morning & evening over 7 days and limit dietary sodium.");
  } else {
    details.push("Blood pressure is within healthy adult range (< 120/80 mmHg).");
  }

  if (fbsMmol > 0) {
    if (fbsMmol < 3.9) {
      tone = "rose";
      details.push(`Fasting glucose ${fbsMmol.toFixed(1)} mmol/L indicates hypoglycemia (< 3.9).`);
    } else if (fbsMmol >= 7.0) {
      tone = tone === "emerald" ? "amber" : tone;
      details.push(`Fasting glucose ${fbsMmol.toFixed(1)} mmol/L meets diabetes criteria (>= 7.0); confirm with HbA1c.`);
    } else if (fbsMmol >= 5.6) {
      if (tone === "emerald") tone = "amber";
      details.push(`Fasting glucose ${fbsMmol.toFixed(1)} mmol/L falls in the prediabetes range (5.6 - 6.9).`);
    } else {
      details.push(`Fasting glucose ${fbsMmol.toFixed(1)} mmol/L is normal (3.9 - 5.5).`);
    }
  }

  return {
    headline: `BP: ${Math.round(systolic)}/${Math.round(diastolic)} mmHg`,
    badge,
    tone,
    details,
  };
}

export function calcBloodSugarConvertEn(mmol: number, hba1c: number): CalcResult {
  const mgdl = mmol * 18.018;
  const eagMgdl = 28.7 * hba1c - 46.7;
  const eagMmol = eagMgdl / 18.018;
  const tone: CalcResult["tone"] = hba1c >= 6.5 || mmol >= 7.0 ? "amber" : "emerald";
  return {
    headline: `${mmol.toFixed(1)} mmol/L = ${Math.round(mgdl)} mg/dL`,
    badge: hba1c >= 6.5 ? "Diabetes Range (HbA1c >= 6.5%)" : "Lab Conversion Complete",
    tone,
    details: [
      `HbA1c ${hba1c.toFixed(1)}% estimated 3-month average glucose (eAG): ${Math.round(eagMgdl)} mg/dL (${eagMmol.toFixed(1)} mmol/L)`,
      "Conversion formula: mg/dL = mmol/L x 18.018",
    ],
  };
}

export function calcCaloriesEn(age: number, weightKg: number, heightCm: number, sex: "male" | "female", activityFactor: number): CalcResult {
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === "male" ? 5 : -161);
  const tdee = Math.round(bmr * activityFactor);
  const deficit = Math.max(sex === "female" ? 1200 : 1500, tdee - 500);
  return {
    headline: `Maintenance: ${tdee} kcal/day`,
    badge: `BMR: ${Math.round(bmr)} kcal/day`,
    tone: "emerald",
    details: [
      `Safe fat-loss target (~0.5 kg/week): ${deficit} kcal/day`,
      `Lean weight-gain surplus: ${tdee + 350} kcal/day`,
    ],
  };
}

export function calcWaterEn(weightKg: number, exerciseMinutes: number): CalcResult {
  const liters = (weightKg * 33 + exerciseMinutes * 12) / 1000;
  const glasses = Math.round((liters * 1000) / 250);
  return {
    headline: `${liters.toFixed(2)} Liters / day`,
    badge: `~${glasses} glasses (250 ml)`,
    tone: "emerald",
    details: [
      "Increase slightly on humid days; check urine color (pale yellow indicates adequate hydration).",
      "If diagnosed with kidney or heart failure, strictly follow your specialist's fluid cap.",
    ],
  };
}

export function calcPregnancyEn(lmpDateStr: string): CalcResult | null {
  const lmp = new Date(`${lmpDateStr}T00:00:00`);
  if (Number.isNaN(lmp.getTime())) return null;
  const edd = new Date(lmp.getTime() + 280 * 86400000);
  const now = new Date();
  const diffDays = Math.max(0, Math.floor((now.getTime() - lmp.getTime()) / 86400000));
  const weeks = Math.floor(diffDays / 7);
  const days = diffDays % 7;
  const trimester = weeks < 13 ? "1st Trimester" : weeks < 28 ? "2nd Trimester" : "3rd Trimester";
  return {
    headline: `EDD: ${edd.toISOString().slice(0, 10)}`,
    badge: `Week ${weeks} + ${days}d (${trimester})`,
    tone: "emerald",
    details: [
      "Calculated using Naegele's clinical rule (+280 days from LMP).",
      "Confirm gestational age with a first-trimester dating ultrasound between weeks 8 and 12.",
    ],
  };
}

export function calcOvulationEn(lmpDateStr: string, cycleDays: number): CalcResult | null {
  const lmp = new Date(`${lmpDateStr}T00:00:00`);
  if (Number.isNaN(lmp.getTime())) return null;
  const ovulationOffset = Math.max(7, cycleDays - 14);
  const ovulationDate = new Date(lmp.getTime() + ovulationOffset * 86400000);
  const fertileStart = new Date(ovulationDate.getTime() - 5 * 86400000);
  const nextPeriod = new Date(lmp.getTime() + cycleDays * 86400000);
  return {
    headline: `Estimated Ovulation: ${ovulationDate.toISOString().slice(0, 10)}`,
    badge: "6-Day Fertile Window",
    tone: "emerald",
    details: [
      `Peak fertile window: ${fertileStart.toISOString().slice(0, 10)} to ${ovulationDate.toISOString().slice(0, 10)}`,
      `Next expected period date: ${nextPeriod.toISOString().slice(0, 10)}`,
    ],
  };
}

export function calcChildGrowthEn(months: number, weightKg: number, sex: "boy" | "girl"): CalcResult {
  // Simplified WHO median weight anchor points (0, 6, 12, 24, 36, 48, 60 months)
  const anchors = sex === "boy"
    ? [[0, 3.3], [6, 7.9], [12, 9.6], [24, 12.2], [36, 14.3], [48, 16.3], [60, 18.3]]
    : [[0, 3.2], [6, 7.3], [12, 8.9], [24, 11.5], [36, 13.9], [48, 16.1], [60, 18.2]];
  let median = anchors[0][1];
  for (let i = 0; i < anchors.length - 1; i++) {
    const [m1, w1] = anchors[i];
    const [m2, w2] = anchors[i + 1];
    if (months >= m1 && months <= m2) {
      median = w1 + ((months - m1) / (m2 - m1)) * (w2 - w1);
      break;
    }
    if (months > anchors[anchors.length - 1][0]) median = anchors[anchors.length - 1][1];
  }
  const low = median * 0.78;
  const high = median * 1.25;
  let badge = "Within Healthy WHO Reference Range";
  let tone: CalcResult["tone"] = "emerald";
  if (weightKg < low) {
    badge = "Below Expected Weight-for-Age — Pediatric Review Advised";
    tone = "amber";
  } else if (weightKg > high) {
    badge = "Above Expected Weight-for-Age — Nutrition Review Advised";
    tone = "amber";
  }
  return {
    headline: `${weightKg.toFixed(1)} kg (WHO Median: ${median.toFixed(1)} kg)`,
    badge,
    tone,
    details: [
      `Expected WHO screening band at ${months} months (${sex}): ${low.toFixed(1)} - ${high.toFixed(1)} kg`,
      "Always evaluate growth trend across multiple visits with a Pediatrician.",
    ],
  };
}

export function calcBodyAgeEn(age: number, sleepHours: number, exerciseDays: number, smoker: boolean): CalcResult {
  let offset = 0;
  if (sleepHours >= 7 && sleepHours <= 8.5) offset -= 2;
  else if (sleepHours < 6) offset += 3;
  if (exerciseDays >= 4) offset -= 3;
  else if (exerciseDays === 0) offset += 4;
  if (smoker) offset += 5;
  const bodyAge = Math.max(18, Math.round(age + offset));
  const tone: CalcResult["tone"] = bodyAge <= age ? "emerald" : bodyAge <= age + 3 ? "amber" : "rose";
  return {
    headline: `Estimated Body Age: ${bodyAge} yrs`,
    badge: bodyAge <= age ? `${age - bodyAge} yrs Younger Profile` : `${bodyAge - age} yrs Higher Risk Profile`,
    tone,
    details: [
      `Chronological Age: ${age} yrs`,
      "Regular aerobic movement, 7-8h sleep, and smoke-free habits support lower cardiometabolic age.",
    ],
  };
}

export type SupportedWidgetSlug = EnHealthToolSlug;
