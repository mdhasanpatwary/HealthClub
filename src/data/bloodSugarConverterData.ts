export const GLUCOSE_CONVERSION_FACTOR = 18.0182;

export type SugarTiming = "fasting" | "post_meal" | "random";

export interface SugarStatusResult {
  status: "normal" | "prediabetes" | "diabetes" | "low";
  statusBn: string;
  statusEn: string;
  badgeColor: string;
  badgeBg: string;
  descriptionBn: string;
  recommendationsBn: string[];
}

export interface Hba1cStatusResult {
  status: "normal" | "prediabetes" | "diabetes" | "uncontrolled";
  statusBn: string;
  badgeColor: string;
  badgeBg: string;
  descriptionBn: string;
  eagMmol: number;
  eagMgdl: number;
}

export function convertMmolToMgdl(mmol: number): number {
  return Number((mmol * GLUCOSE_CONVERSION_FACTOR).toFixed(1));
}

export function convertMgdlToMmol(mgdl: number): number {
  return Number((mgdl / GLUCOSE_CONVERSION_FACTOR).toFixed(2));
}

export function convertHba1cToEag(hba1c: number): { eagMgdl: number; eagMmol: number } {
  // ADAG formula: eAG (mg/dL) = 28.7 * A1c - 46.7
  const eagMgdl = Math.max(0, Number((28.7 * hba1c - 46.7).toFixed(1)));
  const eagMmol = Number((eagMgdl / GLUCOSE_CONVERSION_FACTOR).toFixed(2));
  return { eagMgdl, eagMmol };
}

export function convertEagToHba1c(eagMgdl: number): number {
  // Reverse: A1c = (eAG + 46.7) / 28.7
  return Number(((eagMgdl + 46.7) / 28.7).toFixed(1));
}

export function evaluateSugarLevel(mmol: number, timing: SugarTiming): SugarStatusResult {
  if (mmol < 3.9) {
    return {
      status: "low",
      statusBn: "হাইপোগ্লাইসেমিয়া / রক্তে শর্করা বিপজ্জনকভাবে কম",
      statusEn: "Hypoglycemia",
      badgeColor: "text-red-600 dark:text-red-400",
      badgeBg: "bg-red-500/10 border-red-500/20",
      descriptionBn: "রক্তে শর্করা ৩.৯ mmol/L বা ৭০ mg/dL এর নিচে নেমে যাওয়া বিপজ্জনক। অবিলম্বে চিনিযুক্ত পানীয় বা মিষ্টি খাবার গ্রহণ করুন।",
      recommendationsBn: [
        "১৫ গ্রাম দ্রুত শোষণযোগ্য চিনি বা গ্লুকোজ খান (যেমন: ৩ চা চামচ চিনি বা ফলের জুস)।",
        "১৫ মিনিট পর পুনরায় রক্তের শর্করা পরীক্ষা করুন।",
        "ঘন ঘন লো সুগার হলে চিকিৎসকের পরামর্শে ওষুধের ডোজ সমন্বয় করুন।",
      ],
    };
  }

  if (timing === "fasting") {
    if (mmol < 5.6) {
      return {
        status: "normal",
        statusBn: "স্বাভাবিক খালি পেটের শর্করা (Normal Fasting)",
        statusEn: "Normal",
        badgeColor: "text-emerald-600 dark:text-emerald-400",
        badgeBg: "bg-emerald-500/10 border-emerald-500/20",
        descriptionBn: "আপনার খালি পেটের রক্তের গ্লুকোজ লেভেল চমৎকার ও স্বাস্থ্যকর স্বাভাবিক সীমার মধ্যে রয়েছে।",
        recommendationsBn: [
          "সুষম খাদ্যাভ্যাস বজায় রাখুন ও নিয়মিত কায়িক পরিশ্রম করুন।",
          "বছরে অন্তত একবার রুটিন স্বাস্থ্য চেকআপ ও ফাস্টিং ব্লাড সুগার পরীক্ষা করুন।",
        ],
      };
    } else if (mmol <= 6.9) {
      return {
        status: "prediabetes",
        statusBn: "প্রি-ডায়াবেটিস / ডায়াবেটিসের ঝুঁকি (Impaired Fasting)",
        statusEn: "Pre-diabetes",
        badgeColor: "text-amber-600 dark:text-amber-400",
        badgeBg: "bg-amber-500/10 border-amber-500/20",
        descriptionBn: "আপনার শর্করা স্বাভাবিকের চেয়ে বেশি কিন্তু ডায়াবেটিসের পূর্ণ মাত্রার নিচে। জীবনযাত্রায় পরিবর্তন আনলে ডায়াবেটিস ঠেকানো সম্ভব।",
        recommendationsBn: [
          "অতিরিক্ত শর্করা, ভাত, মিষ্টি ও কোমল পানীয়ের পরিমাণ কমিয়ে আনুন।",
          "প্রতিদিন অন্তত ৩০ মিনিট দ্রুত হাঁটা বা ব্যায়াম করুন।",
          "পরবর্তী ৩ মাসের মধ্যে একটি HbA1c টেস্ট করিয়ে ডায়াবেটিস বিশেষজ্ঞের পরামর্শ নিন।",
        ],
      };
    } else {
      return {
        status: "diabetes",
        statusBn: "ডায়াবেটিস নির্দেশক মাত্রা (Diabetes Range)",
        statusEn: "Diabetes",
        badgeColor: "text-rose-600 dark:text-rose-400",
        badgeBg: "bg-rose-500/10 border-rose-500/20",
        descriptionBn: "খালি পেটে শর্করা ৭.০ mmol/L বা ১২৬ mg/dL বা তার বেশি হওয়া ডায়াবেটিসের ডায়াগনস্টিক লক্ষণ।",
        recommendationsBn: [
          "নিশ্চিত হওয়ার জন্য ল্যাবে ফাস্টিং ও খাওয়ার ২ ঘণ্টা পরের সুগারসহ HbA1c টেস্ট করুন।",
          "অবিলম্বে একজন মেডিসিন বা এন্ডোক্রাইনোলজি বিশেষজ্ঞের সাথে যোগাযোগ করুন।",
          "অনুমোদিত প্রেসক্রিপশন ছাড়া নিজে নিজে কোনো ডায়াবেটিসের ওষুধ শুরু করবেন না।",
        ],
      };
    }
  } else {
    // Post-meal (2h ABF) or Random
    if (mmol < 7.8) {
      return {
        status: "normal",
        statusBn: "স্বাভাবিক পোস্ট-প্রান্ডিয়াল শর্করা (Normal Post-Meal)",
        statusEn: "Normal",
        badgeColor: "text-emerald-600 dark:text-emerald-400",
        badgeBg: "bg-emerald-500/10 border-emerald-500/20",
        descriptionBn: "খাওয়ার পর আপনার রক্তের শর্করা আদর্শ স্বাস্থ্যকর মাত্রার ভেতরেই নিয়ন্ত্রিত রয়েছে।",
        recommendationsBn: [
          "স্বাস্থ্যকর ফাইবার সমৃদ্ধ সুষম খাবার খান।",
          "অতিরিক্ত প্রক্রিয়াজাত খাদ্য বর্জন করুন।",
        ],
      };
    } else if (mmol <= 11.0) {
      return {
        status: "prediabetes",
        statusBn: "ইম্পেয়ার্ড গ্লুকোজ টলারেন্স (প্রি-ডায়াবেটিস)",
        statusEn: "Impaired Glucose Tolerance",
        badgeColor: "text-amber-600 dark:text-amber-400",
        badgeBg: "bg-amber-500/10 border-amber-500/20",
        descriptionBn: "খাওয়ার পর শর্করা ৭.৮ থেকে ১১.০ mmol/L এর মধ্যে থাকা প্রি-ডায়াবেটিসের লক্ষণ। সতর্ক পদক্ষেপ নেওয়া জরুরি।",
        recommendationsBn: [
          "খাবারের প্লেটে ৫০% শাকসবজি, ২৫% প্রোটিন ও ২৫% জটিল কার্বোহাইড্রেট রাখুন।",
          "ওজন অতিরিক্ত হলে ৫-৭% ওজন কমানোর লক্ষ্য নির্ধারণ করুন।",
        ],
      };
    } else {
      return {
        status: "diabetes",
        statusBn: "ডায়াবেটিস নির্দেশক মাত্রা (Diabetes Range)",
        statusEn: "Diabetes",
        badgeColor: "text-rose-600 dark:text-rose-400",
        badgeBg: "bg-rose-500/10 border-rose-500/20",
        descriptionBn: "খাওয়ার পর শর্করা ১১.১ mmol/L বা ২০০ mg/dL বা তার বেশি হওয়া ডায়াবেটিস নির্দেশ করে।",
        recommendationsBn: [
          "ল্যাবরেটরিতে রক্ত পরীক্ষা করে ডায়াবেটিস নিশ্চিত হন।",
          "বিশেষজ্ঞ চিকিৎসকের পরামর্শে লাইফস্টাইল ও ওষুধ নির্ধারণ করুন।",
        ],
      };
    }
  }
}

export function evaluateHba1cLevel(hba1c: number): Hba1cStatusResult {
  const { eagMgdl, eagMmol } = convertHba1cToEag(hba1c);

  if (hba1c < 5.7) {
    return {
      status: "normal",
      statusBn: "স্বাভাবিক ও স্বাস্থ্যকর (Normal)",
      badgeColor: "text-emerald-600 dark:text-emerald-400",
      badgeBg: "bg-emerald-500/10 border-emerald-500/20",
      descriptionBn: "আপনার বিগত ৩ মাসের গড় শর্করা সম্পূর্ণ স্বাভাবিক রয়েছে। কোনো ডায়াবেটিসের লক্ষণ নেই।",
      eagMmol,
      eagMgdl,
    };
  } else if (hba1c <= 6.4) {
    return {
      status: "prediabetes",
      statusBn: "প্রি-ডায়াবেটিস পর্যায় (Pre-diabetes)",
      badgeColor: "text-amber-600 dark:text-amber-400",
      badgeBg: "bg-amber-500/10 border-amber-500/20",
      descriptionBn: "আপনার বিগত ৩ মাসের গড় শর্করা কিছুটা বেশি। জীবনযাত্রার সুশৃঙ্খল পরিবর্তনে এটি স্বাভাবিক করা সম্ভব।",
      eagMmol,
      eagMgdl,
    };
  } else if (hba1c <= 8.0) {
    return {
      status: "diabetes",
      statusBn: "ডায়াবেটিস (নিয়ন্ত্রিত বা প্রাথমিক)",
      badgeColor: "text-rose-600 dark:text-rose-400",
      badgeBg: "bg-rose-500/10 border-rose-500/20",
      descriptionBn: "এটি ডায়াবেটিস নিশ্চিত করে। ডায়াবেটিস রোগীদের ক্ষেত্রে লক্ষ্য সাধারণত ৭.০% এর নিচে রাখা।",
      eagMmol,
      eagMgdl,
    };
  } else {
    return {
      status: "uncontrolled",
      statusBn: "অনিয়ন্ত্রিত ডায়াবেটিস (উচ্চ ঝুঁকি)",
      badgeColor: "text-red-600 dark:text-red-400",
      badgeBg: "bg-red-500/10 border-red-500/20",
      descriptionBn: "HbA1c ৮.০% এর বেশি হওয়া দীর্ঘমেয়াদী কিডনি, চোখ ও হার্টের জটিলতার ঝুঁকি অনেক বাড়িয়ে দেয়।",
      eagMmol,
      eagMgdl,
    };
  }
}

export const BLOOD_SUGAR_REFERENCE_TABLE = [
  { testNameBn: "খালি পেটে শর্করা (FBS)", normalBn: "< ৫.৬ mmol/L (< ১০০ mg/dL)", prediabetesBn: "৫.৬ - ৬.৯ mmol/L (১০০ - ১২৫ mg/dL)", diabetesBn: "≥ ৭.০ mmol/L (≥ ১২৬ mg/dL)" },
  { testNameBn: "খাওয়ার ২ ঘণ্টা পর (2h ABF / OGTT)", normalBn: "< ৭.৮ mmol/L (< ১৪০ mg/dL)", prediabetesBn: "৭.৮ - ১১.০ mmol/L (১৪০ - ১৯৯ mg/dL)", diabetesBn: "≥ ১১.১ mmol/L (≥ ২০০ mg/dL)" },
  { testNameBn: "র‍্যান্ডম শর্করা (RBS)", normalBn: "< ৭.৮ mmol/L (< ১৪০ mg/dL)", prediabetesBn: "৭.৮ - ১১.০ mmol/L (১৪০ - ১৯৯ mg/dL)", diabetesBn: "≥ ১১.১ mmol/L (≥ ২০০ mg/dL)" },
  { testNameBn: "৩ মাসের গড় শর্করা (HbA1c)", normalBn: "< ৫.৭%", prediabetesBn: "৫.৭% - ৬.৪%", diabetesBn: "≥ ৬.৫%" },
];

