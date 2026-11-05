export type ChildGender = "boy" | "girl";

export interface WhoGrowthPoint {
  month: number;
  // Weight in kg: -2SD, Median (0SD), +2SD
  weightNeg2Sd: number;
  weightNeg1Sd: number;
  weightMedian: number;
  weightPos1Sd: number;
  weightPos2Sd: number;
  // Height/Length in cm: -2SD, Median, +2SD
  heightNeg2Sd: number;
  heightMedian: number;
  heightPos2Sd: number;
}

export interface ChildGrowthEvaluation {
  ageMonths: number;
  gender: ChildGender;
  weightKg: number;
  heightCm?: number;
  weightStatus: "underweight" | "mildly_underweight" | "normal" | "above_average" | "overweight";
  weightStatusBn: string;
  weightStatusColor: string;
  weightStatusBg: string;
  idealWeightMedian: number;
  idealWeightRangeBn: string;
  weightDiffKg: number;
  heightStatus?: "stunted" | "normal" | "tall";
  heightStatusBn?: string;
  idealHeightMedian?: number;
  idealHeightRangeBn?: string;
  nutritionalAdviceBn: string[];
  warningSignsBn: string[];
}

export const WHO_BOYS_STANDARDS: WhoGrowthPoint[] = [
  { month: 0, weightNeg2Sd: 2.5, weightNeg1Sd: 2.9, weightMedian: 3.3, weightPos1Sd: 3.9, weightPos2Sd: 4.4, heightNeg2Sd: 46.1, heightMedian: 49.9, heightPos2Sd: 53.7 },
  { month: 1, weightNeg2Sd: 3.4, weightNeg1Sd: 3.9, weightMedian: 4.5, weightPos1Sd: 5.1, weightPos2Sd: 5.8, heightNeg2Sd: 50.8, heightMedian: 54.7, heightPos2Sd: 58.6 },
  { month: 2, weightNeg2Sd: 4.3, weightNeg1Sd: 4.9, weightMedian: 5.6, weightPos1Sd: 6.3, weightPos2Sd: 7.1, heightNeg2Sd: 54.4, heightMedian: 58.4, heightPos2Sd: 62.4 },
  { month: 3, weightNeg2Sd: 5.0, weightNeg1Sd: 5.7, weightMedian: 6.4, weightPos1Sd: 7.2, weightPos2Sd: 8.0, heightNeg2Sd: 57.3, heightMedian: 61.4, heightPos2Sd: 65.5 },
  { month: 4, weightNeg2Sd: 5.6, weightNeg1Sd: 6.2, weightMedian: 7.0, weightPos1Sd: 7.8, weightPos2Sd: 8.7, heightNeg2Sd: 59.7, heightMedian: 63.9, heightPos2Sd: 68.0 },
  { month: 5, weightNeg2Sd: 6.0, weightNeg1Sd: 6.7, weightMedian: 7.5, weightPos1Sd: 8.4, weightPos2Sd: 9.3, heightNeg2Sd: 61.7, heightMedian: 65.9, heightPos2Sd: 70.1 },
  { month: 6, weightNeg2Sd: 6.4, weightNeg1Sd: 7.1, weightMedian: 7.9, weightPos1Sd: 8.8, weightPos2Sd: 9.8, heightNeg2Sd: 63.6, heightMedian: 67.6, heightPos2Sd: 71.6 },
  { month: 9, weightNeg2Sd: 7.2, weightNeg1Sd: 8.0, weightMedian: 8.9, weightPos1Sd: 9.9, weightPos2Sd: 10.9, heightNeg2Sd: 67.7, heightMedian: 72.0, heightPos2Sd: 76.3 },
  { month: 12, weightNeg2Sd: 7.7, weightNeg1Sd: 8.6, weightMedian: 9.6, weightPos1Sd: 10.8, weightPos2Sd: 11.8, heightNeg2Sd: 71.0, heightMedian: 75.7, heightPos2Sd: 80.5 },
  { month: 15, weightNeg2Sd: 8.3, weightNeg1Sd: 9.2, weightMedian: 10.3, weightPos1Sd: 11.5, weightPos2Sd: 12.8, heightNeg2Sd: 74.1, heightMedian: 79.1, heightPos2Sd: 84.2 },
  { month: 18, weightNeg2Sd: 8.8, weightNeg1Sd: 9.8, weightMedian: 10.9, weightPos1Sd: 12.2, weightPos2Sd: 13.5, heightNeg2Sd: 76.9, heightMedian: 82.3, heightPos2Sd: 87.7 },
  { month: 24, weightNeg2Sd: 9.7, weightNeg1Sd: 10.8, weightMedian: 12.2, weightPos1Sd: 13.6, weightPos2Sd: 15.3, heightNeg2Sd: 81.7, heightMedian: 87.8, heightPos2Sd: 93.9 },
  { month: 30, weightNeg2Sd: 10.5, weightNeg1Sd: 11.8, weightMedian: 13.3, weightPos1Sd: 15.0, weightPos2Sd: 16.9, heightNeg2Sd: 85.5, heightMedian: 92.3, heightPos2Sd: 99.1 },
  { month: 36, weightNeg2Sd: 11.3, weightNeg1Sd: 12.7, weightMedian: 14.3, weightPos1Sd: 16.2, weightPos2Sd: 18.3, heightNeg2Sd: 88.7, heightMedian: 96.1, heightPos2Sd: 103.5 },
  { month: 42, weightNeg2Sd: 12.0, weightNeg1Sd: 13.6, weightMedian: 15.3, weightPos1Sd: 17.4, weightPos2Sd: 19.7, heightNeg2Sd: 91.9, heightMedian: 99.9, heightPos2Sd: 107.8 },
  { month: 48, weightNeg2Sd: 12.7, weightNeg1Sd: 14.4, weightMedian: 16.3, weightPos1Sd: 18.6, weightPos2Sd: 21.2, heightNeg2Sd: 94.9, heightMedian: 103.3, heightPos2Sd: 111.7 },
  { month: 54, weightNeg2Sd: 13.4, weightNeg1Sd: 15.2, weightMedian: 17.3, weightPos1Sd: 19.8, weightPos2Sd: 22.7, heightNeg2Sd: 97.8, heightMedian: 106.7, heightPos2Sd: 115.5 },
  { month: 60, weightNeg2Sd: 14.1, weightNeg1Sd: 16.1, weightMedian: 18.3, weightPos1Sd: 21.0, weightPos2Sd: 24.2, heightNeg2Sd: 100.7, heightMedian: 110.0, heightPos2Sd: 119.2 },
];

export const WHO_GIRLS_STANDARDS: WhoGrowthPoint[] = [
  { month: 0, weightNeg2Sd: 2.4, weightNeg1Sd: 2.8, weightMedian: 3.2, weightPos1Sd: 3.7, weightPos2Sd: 4.2, heightNeg2Sd: 45.4, heightMedian: 49.1, heightPos2Sd: 52.9 },
  { month: 1, weightNeg2Sd: 3.2, weightNeg1Sd: 3.6, weightMedian: 4.2, weightPos1Sd: 4.8, weightPos2Sd: 5.5, heightNeg2Sd: 49.8, heightMedian: 53.7, heightPos2Sd: 57.6 },
  { month: 2, weightNeg2Sd: 3.9, weightNeg1Sd: 4.5, weightMedian: 5.1, weightPos1Sd: 5.8, weightPos2Sd: 6.6, heightNeg2Sd: 53.0, heightMedian: 57.1, heightPos2Sd: 61.1 },
  { month: 3, weightNeg2Sd: 4.5, weightNeg1Sd: 5.2, weightMedian: 5.8, weightPos1Sd: 6.6, weightPos2Sd: 7.5, heightNeg2Sd: 55.6, heightMedian: 59.8, heightPos2Sd: 64.0 },
  { month: 4, weightNeg2Sd: 5.0, weightNeg1Sd: 5.7, weightMedian: 6.4, weightPos1Sd: 7.3, weightPos2Sd: 8.2, heightNeg2Sd: 57.8, heightMedian: 62.1, heightPos2Sd: 66.4 },
  { month: 5, weightNeg2Sd: 5.4, weightNeg1Sd: 6.1, weightMedian: 6.9, weightPos1Sd: 7.8, weightPos2Sd: 8.8, heightNeg2Sd: 59.6, heightMedian: 64.0, heightPos2Sd: 68.5 },
  { month: 6, weightNeg2Sd: 5.7, weightNeg1Sd: 6.5, weightMedian: 7.3, weightPos1Sd: 8.2, weightPos2Sd: 9.3, heightNeg2Sd: 61.2, heightMedian: 65.7, heightPos2Sd: 70.3 },
  { month: 9, weightNeg2Sd: 6.5, weightNeg1Sd: 7.3, weightMedian: 8.2, weightPos1Sd: 9.3, weightPos2Sd: 10.4, heightNeg2Sd: 65.3, heightMedian: 70.1, heightPos2Sd: 75.0 },
  { month: 12, weightNeg2Sd: 7.0, weightNeg1Sd: 7.9, weightMedian: 8.9, weightPos1Sd: 10.1, weightPos2Sd: 11.3, heightNeg2Sd: 68.9, heightMedian: 74.0, heightPos2Sd: 79.2 },
  { month: 15, weightNeg2Sd: 7.6, weightNeg1Sd: 8.5, weightMedian: 9.6, weightPos1Sd: 10.9, weightPos2Sd: 12.2, heightNeg2Sd: 72.0, heightMedian: 77.5, heightPos2Sd: 83.0 },
  { month: 18, weightNeg2Sd: 8.1, weightNeg1Sd: 9.1, weightMedian: 10.2, weightPos1Sd: 11.6, weightPos2Sd: 13.0, heightNeg2Sd: 74.9, heightMedian: 80.7, heightPos2Sd: 86.5 },
  { month: 24, weightNeg2Sd: 9.0, weightNeg1Sd: 10.2, weightMedian: 11.5, weightPos1Sd: 13.0, weightPos2Sd: 14.8, heightNeg2Sd: 80.0, heightMedian: 86.4, heightPos2Sd: 92.9 },
  { month: 30, weightNeg2Sd: 9.9, weightNeg1Sd: 11.2, weightMedian: 12.7, weightPos1Sd: 14.4, weightPos2Sd: 16.5, heightNeg2Sd: 84.2, heightMedian: 91.2, heightPos2Sd: 98.3 },
  { month: 36, weightNeg2Sd: 10.8, weightNeg1Sd: 12.2, weightMedian: 13.9, weightPos1Sd: 15.8, weightPos2Sd: 18.1, heightNeg2Sd: 87.4, heightMedian: 95.1, heightPos2Sd: 102.7 },
  { month: 42, weightNeg2Sd: 11.5, weightNeg1Sd: 13.1, weightMedian: 15.0, weightPos1Sd: 17.2, weightPos2Sd: 19.8, heightNeg2Sd: 90.9, heightMedian: 99.0, heightPos2Sd: 107.2 },
  { month: 48, weightNeg2Sd: 12.3, weightNeg1Sd: 14.0, weightMedian: 16.1, weightPos1Sd: 18.5, weightPos2Sd: 21.5, heightNeg2Sd: 94.1, heightMedian: 102.7, heightPos2Sd: 111.3 },
  { month: 54, weightNeg2Sd: 13.0, weightNeg1Sd: 14.9, weightMedian: 17.2, weightPos1Sd: 19.8, weightPos2Sd: 23.2, heightNeg2Sd: 97.1, heightMedian: 106.2, heightPos2Sd: 115.2 },
  { month: 60, weightNeg2Sd: 13.7, weightNeg1Sd: 15.8, weightMedian: 18.2, weightPos1Sd: 21.2, weightPos2Sd: 24.9, heightNeg2Sd: 99.9, heightMedian: 109.4, heightPos2Sd: 118.9 },
];

function interpolatePoint(standards: WhoGrowthPoint[], month: number): WhoGrowthPoint {
  const safeMonth = Math.max(0, Math.min(60, month));
  const exact = standards.find((p) => p.month === safeMonth);
  if (exact) return exact;

  let lower = standards[0];
  let upper = standards[standards.length - 1];

  for (let i = 0; i < standards.length - 1; i++) {
    if (standards[i].month <= safeMonth && standards[i + 1].month >= safeMonth) {
      lower = standards[i];
      upper = standards[i + 1];
      break;
    }
  }

  const factor = (safeMonth - lower.month) / (upper.month - lower.month);
  const lerp = (a: number, b: number) => Number((a + (b - a) * factor).toFixed(2));

  return {
    month: safeMonth,
    weightNeg2Sd: lerp(lower.weightNeg2Sd, upper.weightNeg2Sd),
    weightNeg1Sd: lerp(lower.weightNeg1Sd, upper.weightNeg1Sd),
    weightMedian: lerp(lower.weightMedian, upper.weightMedian),
    weightPos1Sd: lerp(lower.weightPos1Sd, upper.weightPos1Sd),
    weightPos2Sd: lerp(lower.weightPos2Sd, upper.weightPos2Sd),
    heightNeg2Sd: lerp(lower.heightNeg2Sd, upper.heightNeg2Sd),
    heightMedian: lerp(lower.heightMedian, upper.heightMedian),
    heightPos2Sd: lerp(lower.heightPos2Sd, upper.heightPos2Sd),
  };
}

export function evaluateChildGrowth(
  gender: ChildGender,
  ageMonths: number,
  weightKg: number,
  heightCm?: number
): ChildGrowthEvaluation {
  const standards = gender === "boy" ? WHO_BOYS_STANDARDS : WHO_GIRLS_STANDARDS;
  const point = interpolatePoint(standards, ageMonths);

  let weightStatus: ChildGrowthEvaluation["weightStatus"] = "normal";
  let weightStatusBn = "আদর্শ ও স্বাভাবিক ওজন";
  let weightStatusColor = "text-emerald-600 dark:text-emerald-400";
  let weightStatusBg = "bg-emerald-500/10 border-emerald-500/20";

  if (weightKg < point.weightNeg2Sd) {
    weightStatus = "underweight";
    weightStatusBn = "কম ওজন / অপুষ্টি ঝুঁকি (Underweight)";
    weightStatusColor = "text-red-600 dark:text-red-400";
    weightStatusBg = "bg-red-500/10 border-red-500/20";
  } else if (weightKg < point.weightNeg1Sd) {
    weightStatus = "mildly_underweight";
    weightStatusBn = "সামান্য কম ওজন (Borderline)";
    weightStatusColor = "text-amber-600 dark:text-amber-400";
    weightStatusBg = "bg-amber-500/10 border-amber-500/20";
  } else if (weightKg > point.weightPos2Sd) {
    weightStatus = "overweight";
    weightStatusBn = "অতিরিক্ত ওজন (Overweight)";
    weightStatusColor = "text-rose-600 dark:text-rose-400";
    weightStatusBg = "bg-rose-500/10 border-rose-500/20";
  } else if (weightKg > point.weightPos1Sd) {
    weightStatus = "above_average";
    weightStatusBn = "স্বাভাবিকের চেয়ে কিছুটা ভারী";
    weightStatusColor = "text-blue-600 dark:text-blue-400";
    weightStatusBg = "bg-blue-500/10 border-blue-500/20";
  }

  const weightDiffKg = Number((weightKg - point.weightMedian).toFixed(2));
  const idealWeightRangeBn = `${point.weightNeg1Sd.toFixed(1)} - ${point.weightPos1Sd.toFixed(1)} কেজি`;

  let heightStatus: ChildGrowthEvaluation["heightStatus"];
  let heightStatusBn: string | undefined;
  let idealHeightMedian: number | undefined;
  let idealHeightRangeBn: string | undefined;

  if (heightCm && heightCm > 0) {
    idealHeightMedian = point.heightMedian;
    idealHeightRangeBn = `${point.heightNeg2Sd.toFixed(1)} - ${point.heightPos2Sd.toFixed(1)} সেমি`;
    if (heightCm < point.heightNeg2Sd) {
      heightStatus = "stunted";
      heightStatusBn = "বয়সের তুলনায় কম উচ্চতা (খর্বকায়)";
    } else if (heightCm > point.heightPos2Sd) {
      heightStatus = "tall";
      heightStatusBn = "বয়সের তুলনায় বেশি লম্বা";
    } else {
      heightStatus = "normal";
      heightStatusBn = "স্বাভাবিক উচ্চতা";
    }
  }

  const nutritionalAdviceBn: string[] = [];
  const warningSignsBn: string[] = [];

  if (ageMonths <= 6) {
    nutritionalAdviceBn.push("প্রথম ৬ মাস শিশুকে শুধুমাত্র মায়ের বুকের দুধ (Exclusive Breastfeeding) দিন, এক ফোঁটা পানিও নয়।");
    nutritionalAdviceBn.push("প্রতি ২-৩ ঘণ্টা পর পর অথবা শিশুর চাহিদা অনুযায়ী দিনে অন্তত ৮-১২ বার বুকের দুধ পান করান।");
    nutritionalAdviceBn.push("মায়ের খাদ্যতালিকায় পর্যাপ্ত পানি, দুধ, শাকসবজি ও প্রোটিন রাখুন।");
  } else if (ageMonths <= 12) {
    nutritionalAdviceBn.push("বুকের দুধের পাশাপাশি ঘরে তৈরি পুষ্টিকর খিচুড়ি (চাল, ডাল, তেল, ডিমের কুসুম ও শাকসবজি) শুরু করুন।");
    nutritionalAdviceBn.push("কোনো কৃত্রিম কৌটার দুধ বা প্যাকেটজাত প্রক্রিয়াজাত সেরিল্যাক নয়, প্রাকৃতিক খাবার খাওয়ানোর অভ্যাস গড়ুন।");
    nutritionalAdviceBn.push("দিনে ২-৩ বার নরম পুষ্টিকর খাবার এবং ১-২ বার ফলমূলের পিউরি দিন।");
  } else if (ageMonths <= 24) {
    nutritionalAdviceBn.push("পরিবারের স্বাভাবিক খাবার ছোট টুকরো করে নরম করে দিন। প্রতিদিন ডিম, মাছ বা মুরগির মাংস রাখুন।");
    nutritionalAdviceBn.push("খাবারে পর্যাপ্ত প্রাকৃতিক ফ্যাট ও খাঁটি ঘি/তেল ব্যবহার করুন যা শিশুর মস্তিষ্ক বিকাশে সহায়ক।");
    nutritionalAdviceBn.push("চিনিযুক্ত চিপস, চকোলেট ও কোমল পানীয় সম্পূর্ণ পরিহার করুন।");
  } else {
    nutritionalAdviceBn.push("দিনে ৩ বার মূল খাবার এবং ২ বার স্বাস্থ্যকর স্ন্যাক্স (ফল, বাদাম, দুধ, ডিম) নিশ্চিত করুন।");
    nutritionalAdviceBn.push("শিশুকে প্রতিদিন খোলা মাঠে খেলাধুলা ও দৌড়াদৌড়ির সুযোগ দিন যা হাড় ও পেশি মজবুত করে।");
    nutritionalAdviceBn.push("প্রতি ৬ মাস পর পর চিকিৎসকের পরামর্শ অনুযায়ী কৃমিনাশক ও ভিটামিন-এ ক্যাপসুল নিশ্চিত করুন।");
  }

  warningSignsBn.push("টানা ২-৩ মাস ওজন না বাড়া বা ক্রমাগত ওজন কমে যাওয়া।");
  warningSignsBn.push("শিশু নিস্তেজ থাকা, বুকের দুধ বা খাবার টেনে খেতে অনীহা প্রকাশ করা।");
  warningSignsBn.push("ঘন ঘন ডায়রিয়া, নিউমোনিয়া বা দীর্ঘমেয়াদী পেটের সমস্যা।");
  warningSignsBn.push("হাত-পা শুকিয়ে যাওয়া অথবা পেট অস্বাভাবিক ফুলে যাওয়া।");

  return {
    ageMonths,
    gender,
    weightKg,
    heightCm,
    weightStatus,
    weightStatusBn,
    weightStatusColor,
    weightStatusBg,
    idealWeightMedian: point.weightMedian,
    idealWeightRangeBn,
    weightDiffKg,
    heightStatus,
    heightStatusBn,
    idealHeightMedian,
    idealHeightRangeBn,
    nutritionalAdviceBn,
    warningSignsBn,
  };
}

