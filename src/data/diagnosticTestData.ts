import { ALL_DIAGNOSTIC_TESTS } from "./diagnosticTestsCatalog";

export interface CalculatorTestItem {
  id: string;
  slug: string;
  nameBn: string;
  nameEn: string;
  category: string;
  categoryNameBn: string;
  aliases: string[];
  minPrice: number;
  maxPrice: number;
  regularPriceRangeBn: string;
  memberBenefitBn: string;
  fastingRequired: boolean;
  specimenTypeBn: string;
  turnaroundTimeBn: string;
  popular: boolean;
}

export interface TestPresetPackage {
  id: string;
  nameBn: string;
  nameEn: string;
  descriptionBn: string;
  badgeBn: string;
  iconName: "Stethoscope" | "Activity" | "Heart" | "Baby" | "Thermometer" | "Sparkles";
  testIds: string[];
}

export interface TestSavingsResult {
  selectedTests: CalculatorTestItem[];
  totalMinRegular: number;
  totalMaxRegular: number;
  minSavings: number; // 10% of minRegular
  maxSavings: number; // 30% of maxRegular
  annualFamilyMinSavings: number;
  annualFamilyMaxSavings: number;
  membershipFee: number;
  netAnnualBenefit: number;
}

/**
 * Robust Bengali numeral range parser
 * E.g., "৳৩৫০ - ৳৫৫০" -> { min: 350, max: 550 }
 */
export function parseBengaliRange(str: string): { min: number; max: number } {
  const bnToEn: Record<string, string> = {
    "০": "0",
    "১": "1",
    "২": "2",
    "৩": "3",
    "৪": "4",
    "৫": "5",
    "৬": "6",
    "৭": "7",
    "৮": "8",
    "৯": "9",
  };
  const normalized = str.replace(/[০-৯]/g, (d) => bnToEn[d] || d).replace(/[,৳\s]/g, "");
  const parts = normalized
    .split("-")
    .map((p) => parseInt(p, 10))
    .filter((n) => !isNaN(n));

  if (parts.length >= 2) return { min: parts[0], max: parts[1] };
  if (parts.length === 1) return { min: parts[0], max: parts[0] };
  return { min: 0, max: 0 };
}

/**
 * Master calculator items converted with parsed numeric ranges
 */
export const CALCULATOR_TEST_ITEMS: CalculatorTestItem[] = ALL_DIAGNOSTIC_TESTS.map((test) => {
  const { min, max } = parseBengaliRange(test.regularPriceRangeBn);
  return {
    id: test.id,
    slug: test.slug,
    nameBn: test.nameBn,
    nameEn: test.nameEn,
    category: test.category,
    categoryNameBn: test.categoryNameBn,
    aliases: test.aliases,
    minPrice: min,
    maxPrice: max,
    regularPriceRangeBn: test.regularPriceRangeBn,
    memberBenefitBn: "১০-৩০% মেম্বার ছাড়",
    fastingRequired: test.fastingRequired,
    specimenTypeBn: test.specimenTypeBn,
    turnaroundTimeBn: test.turnaroundTimeBn,
    popular: Boolean(test.popular),
  };
});

/**
 * Pre-curated Popular Test Packages for 1-click selection
 */
export const POPULAR_TEST_PRESETS: TestPresetPackage[] = [
  {
    id: "general-health",
    nameBn: "সাধারণ স্বাস্থ্য স্ক্রিনিং",
    nameEn: "General Health Screening",
    descriptionBn: "সিবিসি, রক্তের সুগার, ক্রিয়েটিনিন ও প্রস্রাবের রুটিন টেস্ট",
    badgeBn: "জনপ্রিয় প্রাথমিক প্যানেল",
    iconName: "Stethoscope",
    testIds: [
      "cbc-with-esr",
      "fasting-blood-sugar-fbs",
      "serum-creatinine-kidney",
      "urine-routine-rme",
    ],
  },
  {
    id: "diabetes-kidney",
    nameBn: "ডায়াবেটিস ও কিডনি কেয়ার",
    nameEn: "Diabetes & Kidney Care",
    descriptionBn: "ফাস্টিং সুগার, এইচবিএ১সি, ক্রিয়েটিনিন, ইলেক্ট্রোলাইটস ও ইউরিন টেস্ট",
    badgeBn: "ডায়াবেটিক রোগীদের জন্য",
    iconName: "Activity",
    testIds: [
      "fasting-blood-sugar-fbs",
      "hba1c-glycated-hemoglobin",
      "serum-creatinine-kidney",
      "serum-electrolytes-panel",
      "urine-routine-rme",
    ],
  },
  {
    id: "cardiac-lipid",
    nameBn: "হার্ট ও লিপিড প্রোফাইল",
    nameEn: "Heart & Lipid Profile",
    descriptionBn: "লিপিড প্রোফাইল (কোলেস্টেরল), ১২-লিড ইসিজি, ইকো ও ক্রিয়েটিনিন",
    badgeBn: "হৃদরোগ সতর্কতা",
    iconName: "Heart",
    testIds: [
      "lipid-profile-cholesterol",
      "ecg-12-lead-cardiac",
      "echocardiogram-2d-color-doppler",
      "serum-creatinine-kidney",
      "cbc-with-esr",
    ],
  },
  {
    id: "antenatal-care",
    nameBn: "গর্ভকালীন রুটিন প্যানেল",
    nameEn: "Antenatal Checkup Panel",
    descriptionBn: "সিবিসি, ব্লাড গ্রুপিং, প্রেগন্যান্সি আল্ট্রাসাউন্ড, আরবিএস ও ইউরিন",
    badgeBn: "গর্ভবতী মায়েদের জন্য",
    iconName: "Baby",
    testIds: [
      "cbc-with-esr",
      "blood-grouping-rh",
      "usg-pregnancy-routine",
      "random-blood-sugar-rbs",
      "urine-routine-rme",
    ],
  },
  {
    id: "fever-infection",
    nameBn: "জ্বর ও ইনফেকশন স্ক্রিনিং",
    nameEn: "Fever & Infection Screening",
    descriptionBn: "সিবিসি, ডেঙ্গু এনএস১ ডুও ও ব্লাড কালচার টেস্ট",
    badgeBn: "জ্বর ও ইনফেকশনে",
    iconName: "Thermometer",
    testIds: [
      "cbc-with-esr",
      "dengue-ns1-igm-igg",
      "blood-culture-sensitivity-cs",
      "urine-routine-rme",
    ],
  },
  {
    id: "full-body-master",
    nameBn: "এক্সিকিউটিভ ফুল বডি মাস্টার",
    nameEn: "Executive Full Body Master",
    descriptionBn: "সিবিসি, সুগার, লিপিড, লিভার, কিডনি, ইউএসজি ও চেস্ট এক্স-রে",
    badgeBn: "সম্পূর্ণ চেকআপ",
    iconName: "Sparkles",
    testIds: [
      "cbc-with-esr",
      "fasting-blood-sugar-fbs",
      "hba1c-glycated-hemoglobin",
      "lipid-profile-cholesterol",
      "serum-creatinine-kidney",
      "serum-uric-acid-gout",
      "liver-function-test-lft",
      "digital-xray-chest-pa",
      "usg-whole-abdomen",
      "ecg-12-lead-cardiac",
      "urine-routine-rme",
    ],
  },
];

/**
 * Calculate dynamic test savings from selected test IDs.
 * Health Club discount rate is 10% to 30% at verified Feni Sadar partner centers.
 */
export function calculateTestSavings(selectedIds: string[]): TestSavingsResult {
  const selectedMap = new Set(selectedIds);
  const selectedTests = CALCULATOR_TEST_ITEMS.filter((item) => selectedMap.has(item.id));

  let totalMinRegular = 0;
  let totalMaxRegular = 0;

  for (const test of selectedTests) {
    totalMinRegular += test.minPrice;
    totalMaxRegular += test.maxPrice;
  }

  // 10% minimum discount on min market price
  const minSavings = Math.round(totalMinRegular * 0.1);
  // 30% maximum discount on max market price
  const maxSavings = Math.round(totalMaxRegular * 0.3);

  // Annual projection: average Bangladeshi family performs diagnostic tests 2-3 times a year
  const annualMultiplierMin = 2.5;
  const annualMultiplierMax = 3.5;
  const annualFamilyMinSavings = Math.round(minSavings * annualMultiplierMin);
  const annualFamilyMaxSavings = Math.round(maxSavings * annualMultiplierMax);

  const membershipFee = 500; // Annual membership fee in BDT
  const netAnnualBenefit = Math.max(0, annualFamilyMinSavings - membershipFee);

  return {
    selectedTests,
    totalMinRegular,
    totalMaxRegular,
    minSavings,
    maxSavings,
    annualFamilyMinSavings,
    annualFamilyMaxSavings,
    membershipFee,
    netAnnualBenefit,
  };
}

/**
 * Helper to format Bengali Currency string
 */
export function formatTakaBn(amount: number): string {
  return `৳${amount.toLocaleString("bn-BD")}`;
}
