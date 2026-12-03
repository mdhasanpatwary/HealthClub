import type { Metadata } from "next";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import type { HealthToolTabKey } from "@/app/(bn)/health-tools/components/HealthToolsTabNav";
import type { BilingualToolFaq } from "@/app/(bn)/health-tools/components/healthToolSeoHelpers";
import { BMI_FAQS } from "@/app/(bn)/health-tools/bmi-calculator/bmiSeo";
import { BP_DIABETES_FAQS } from "@/app/(bn)/health-tools/blood-pressure-evaluator/bpDiabetesSeo";
import { BLOOD_SUGAR_FAQS } from "@/app/(bn)/health-tools/blood-sugar-converter/bloodSugarSeo";
import { CALORIE_FAQS } from "@/app/(bn)/health-tools/calorie-calculator/calorieSeo";
import { WATER_FAQS } from "@/app/(bn)/health-tools/water-intake-calculator/waterSeo";
import { PREGNANCY_FAQS } from "@/app/(bn)/health-tools/pregnancy-calculator/pregnancySeo";
import { OVULATION_FAQS } from "@/app/(bn)/health-tools/ovulation-calculator/ovulationSeo";
import { CHILD_GROWTH_FAQS } from "@/app/(bn)/health-tools/child-growth-calculator/childGrowthSeo";
import { BODY_AGE_FAQS } from "@/app/(bn)/health-tools/body-age-calculator/bodyAgeSeo";

export type EnHealthToolSlug =
  | "bmi-calculator"
  | "blood-pressure-evaluator"
  | "blood-sugar-converter"
  | "calorie-calculator"
  | "water-intake-calculator"
  | "pregnancy-calculator"
  | "ovulation-calculator"
  | "child-growth-calculator"
  | "body-age-calculator";

export interface EnHealthToolConfig {
  slug: EnHealthToolSlug;
  tabKey: HealthToolTabKey;
  titleEn: string;
  shortTitleEn: string;
  badgeEn: string;
  taglineEn: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  blufQuestionEn: string;
  blufSummaryEn: string;
  referenceTable: {
    titleEn: string;
    columns: string[];
    rows: string[][];
  };
  faqs: readonly BilingualToolFaq[];
  recommendedDepartmentSlug: string;
  recommendedDepartmentEn: string;
}

export const EN_HEALTH_TOOLS: EnHealthToolConfig[] = [
  {
    slug: "bmi-calculator",
    tabKey: "bmi",
    titleEn: "BMI & Ideal Body Weight Calculator",
    shortTitleEn: "BMI Calculator",
    badgeEn: "WHO & South Asian Criteria",
    taglineEn:
      "Calculate your Body Mass Index (kg/m²) and ideal weight range using both global WHO and South Asian clinical cut-offs.",
    metaTitle: "BMI & Ideal Weight Calculator (Asian Criteria) | Health Club",
    metaDescription:
      "Free BMI & Ideal Body Weight Calculator using WHO and South Asian criteria (18.5-22.9 normal). Instant weight status check & obesity risk guidance.",
    keywords: [
      "bmi calculator bangladesh",
      "asian bmi chart",
      "ideal body weight calculator",
      "healthy weight range kg",
    ],
    blufQuestionEn: "What is a healthy BMI for South Asian and Bangladeshi adults?",
    blufSummaryEn:
      "Body Mass Index (BMI) equals weight in kilograms divided by height in meters squared (kg/m²). Under WHO South Asian guidelines, the healthy BMI range is 18.5 to 22.9 kg/m², overweight begins at 23.0 kg/m², and obesity is 25.0 kg/m² or higher due to elevated visceral fat and diabetes risk.",
    referenceTable: {
      titleEn: "South Asian vs Global WHO BMI Classification",
      columns: ["Category", "South Asian Cut-off", "Global WHO Cut-off", "Clinical Risk"],
      rows: [
        ["Underweight", "< 18.5", "< 18.5", "Nutritional deficiency / low reserve"],
        ["Healthy / Normal", "18.5 – 22.9", "18.5 – 24.9", "Lowest metabolic risk"],
        ["Overweight", "23.0 – 24.9", "25.0 – 29.9", "Moderate insulin resistance risk"],
        ["Obese", ">= 25.0", ">= 30.0", "High diabetes, HTN & fatty liver risk"],
      ],
    },
    faqs: BMI_FAQS,
    recommendedDepartmentSlug: "medicine",
    recommendedDepartmentEn: "Internal Medicine",
  },
  {
    slug: "blood-pressure-evaluator",
    tabKey: "bp-diabetes",
    titleEn: "Blood Pressure & Fasting Sugar Evaluator",
    shortTitleEn: "BP & Diabetes Check",
    badgeEn: "AHA & ADA Guidelines",
    taglineEn:
      "Check whether your systolic/diastolic blood pressure and fasting or 2-hour blood sugar fall in normal, pre-disease, or urgent ranges.",
    metaTitle: "Blood Pressure & Blood Sugar Risk Checker | Health Club",
    metaDescription:
      "Evaluate systolic/diastolic blood pressure (AHA stages) and fasting blood glucose (mmol/L) instantly. Identify hypertension and diabetes warning signs.",
    keywords: [
      "blood pressure chart normal range",
      "hypertension stage checker",
      "fasting blood sugar normal mmol l",
      "diabetes risk evaluator",
    ],
    blufQuestionEn: "What are normal blood pressure and fasting blood glucose levels?",
    blufSummaryEn:
      "Normal adult blood pressure is below 120/80 mmHg; readings persistently >= 140/90 mmHg (or >= 130/80 mmHg under AHA) require medical review, and >= 180/120 mmHg is an emergency hypertensive crisis. Normal fasting blood glucose is 3.9–5.5 mmol/L, prediabetes is 5.6–6.9 mmol/L, and >= 7.0 mmol/L indicates diabetes.",
    referenceTable: {
      titleEn: "Blood Pressure (mmHg) & Fasting Glucose (mmol/L) Thresholds",
      columns: ["Clinical Status", "Blood Pressure", "Fasting Sugar", "Recommended Action"],
      rows: [
        ["Normal", "< 120 / < 80", "3.9 – 5.5 mmol/L", "Maintain low-salt diet & annual checkup"],
        ["Elevated / Borderline", "120–129 / < 80", "5.6 – 6.9 mmol/L", "Lifestyle change & repeat HbA1c / FBS"],
        ["Stage 1–2 / Diabetes", ">= 130 / >= 80", ">= 7.0 mmol/L", "Consult Medicine or Cardiology/Endocrinology"],
        ["Urgent / Crisis", ">= 180 / >= 120", ">= 16.7 or < 3.5", "Seek urgent hospital evaluation immediately"],
      ],
    },
    faqs: BP_DIABETES_FAQS,
    recommendedDepartmentSlug: "cardiology",
    recommendedDepartmentEn: "Cardiology & Heart Care",
  },
  {
    slug: "blood-sugar-converter",
    tabKey: "blood-sugar",
    titleEn: "Blood Sugar Converter (mmol/L ⇄ mg/dL & HbA1c)",
    shortTitleEn: "Blood Sugar Converter",
    badgeEn: "Lab Unit & HbA1c ADAG",
    taglineEn:
      "Instantly convert blood glucose between mmol/L and mg/dL, and estimate 3-month average glucose (eAG) from HbA1c percentage.",
    metaTitle: "Blood Sugar Converter (mmol/L to mg/dL & HbA1c) | Health Club",
    metaDescription:
      "Convert diabetes blood glucose readings between mmol/L and mg/dL (factor 18.018) and calculate estimated 3-month average glucose from HbA1c.",
    keywords: [
      "mmol l to mg dl converter",
      "blood sugar unit converter",
      "hba1c to average blood glucose",
      "diabetes test report converter",
    ],
    blufQuestionEn: "How do you convert blood glucose from mmol/L to mg/dL?",
    blufSummaryEn:
      "Multiply a blood sugar reading in mmol/L by 18.018 to get mg/dL, or divide mg/dL by 18.018 to convert back to mmol/L. For example, 7.0 mmol/L equals approximately 126 mg/dL (the diabetes diagnostic fasting threshold). HbA1c measures 3-month average glucose (6.5% equals roughly 140 mg/dL or 7.8 mmol/L).",
    referenceTable: {
      titleEn: "Quick Glucose & HbA1c Conversion Reference",
      columns: ["Fasting / Lab Metric", "mmol/L", "mg/dL", "Clinical Interpretation"],
      rows: [
        ["Hypoglycemia", "< 3.9", "< 70", "Immediate fast-acting sugar needed"],
        ["Normal Fasting", "3.9 – 5.5", "70 – 99", "Healthy fasting range"],
        ["Prediabetes Fasting", "5.6 – 6.9", "100 – 125", "Impaired fasting glucose; lifestyle action"],
        ["Diabetes Threshold", ">= 7.0 (or HbA1c >= 6.5%)", ">= 126", "Consult Diabetes / Endocrinology doctor"],
      ],
    },
    faqs: BLOOD_SUGAR_FAQS,
    recommendedDepartmentSlug: "diabetes",
    recommendedDepartmentEn: "Diabetes & Endocrinology",
  },
  {
    slug: "calorie-calculator",
    tabKey: "calories",
    titleEn: "Daily Calorie, BMR & Macro Needs Calculator",
    shortTitleEn: "Calorie & BMR",
    badgeEn: "Mifflin-St Jeor Equation",
    taglineEn:
      "Estimate your Basal Metabolic Rate (BMR) and daily calorie targets for weight maintenance, healthy fat loss, or lean muscle gain.",
    metaTitle: "Daily Calorie & BMR Calculator (Weight Loss/Gain) | Health Club",
    metaDescription:
      "Calculate your Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE) with safe daily calorie goals for fat loss or weight gain.",
    keywords: [
      "daily calorie calculator",
      "bmr tdee calculator",
      "weight loss calorie deficit calculator",
      "daily energy requirement",
    ],
    blufQuestionEn: "How many calories should I eat daily to lose weight safely?",
    blufSummaryEn:
      "Start from your Total Daily Energy Expenditure (TDEE), which multiplies your Mifflin-St Jeor BMR by your activity level. A safe, sustainable fat-loss deficit is 400 to 500 kcal below maintenance per day (yielding roughly 0.5 kg loss per week) without dropping below 1,200 kcal for women or 1,500 kcal for men.",
    referenceTable: {
      titleEn: "Activity Multipliers & Safe Calorie Adjustment",
      columns: ["Activity Level", "TDEE Factor", "Goal Adjustment", "Expected Pace"],
      rows: [
        ["Sedentary (Desk work)", "BMR x 1.2", "-500 kcal/day", "~0.45 kg weight loss / week"],
        ["Lightly Active (1-3 days/wk)", "BMR x 1.375", "TDEE +/- 0", "Weight maintenance"],
        ["Moderately Active (3-5 days/wk)", "BMR x 1.55", "+300 to +400 kcal", "Lean muscle gain"],
        ["Very Active (Daily exercise)", "BMR x 1.725", "Balanced macros", "Athletic recovery support"],
      ],
    },
    faqs: CALORIE_FAQS,
    recommendedDepartmentSlug: "nutrition",
    recommendedDepartmentEn: "Nutrition & Dietetics",
  },
  {
    slug: "water-intake-calculator",
    tabKey: "water",
    titleEn: "Daily Water Intake & Hydration Calculator",
    shortTitleEn: "Water Intake",
    badgeEn: "Climate & Activity Adjusted",
    taglineEn:
      "Determine your optimal daily water intake in liters and glasses based on body weight, daily exercise, and Bangladesh climate conditions.",
    metaTitle: "Daily Water Intake Calculator (Liters & Glasses) | Health Club",
    metaDescription:
      "Calculate how much water to drink daily by weight, exercise duration, and humid climate. Prevent dehydration, kidney stones & urinary infections.",
    keywords: [
      "daily water intake calculator",
      "how much water to drink per day by weight",
      "hydration calculator liters",
      "kidney stone water prevention",
    ],
    blufQuestionEn: "How much water should an adult drink each day?",
    blufSummaryEn:
      "A reliable clinical baseline is 30 to 35 ml of fluid per kilogram of body weight daily (about 2.0 to 2.5 liters or 8–10 standard 250 ml glasses for a 60–70 kg adult), adding extra fluids during hot tropical weather or exercise. Patients with kidney failure or heart failure must follow doctor-prescribed fluid limits.",
    referenceTable: {
      titleEn: "Estimated Daily Fluid Guide by Body Weight",
      columns: ["Body Weight", "Baseline Daily Water", "250 ml Glasses", "Warm Weather / Exercise"],
      rows: [
        ["50 kg", "1.6 – 1.75 Liters", "7 glasses", "+350 to +500 ml"],
        ["65 kg", "2.1 – 2.3 Liters", "9 glasses", "+500 to +700 ml"],
        ["80 kg", "2.6 – 2.8 Liters", "11 glasses", "+500 to +800 ml"],
        ["Kidney / Heart Disease", "Doctor-prescribed limit", "Strict tracking", "Avoid self-forcing fluids"],
      ],
    },
    faqs: WATER_FAQS,
    recommendedDepartmentSlug: "nephrology",
    recommendedDepartmentEn: "Kidney & Nephrology",
  },
  {
    slug: "pregnancy-calculator",
    tabKey: "pregnancy",
    titleEn: "Pregnancy Due Date (EDD) & Trimester Calculator",
    shortTitleEn: "Pregnancy EDD",
    badgeEn: "Obstetric Clinical Rule",
    taglineEn:
      "Calculate your Expected Delivery Date (EDD), current gestational week, and pregnancy trimester from your Last Menstrual Period (LMP).",
    metaTitle: "Pregnancy Due Date (EDD) & Week Calculator | Health Club",
    metaDescription:
      "Calculate your estimated pregnancy due date (EDD), gestational age in weeks, and trimester milestones from Last Menstrual Period (LMP).",
    keywords: [
      "pregnancy due date calculator",
      "edd calculator lmp",
      "gestational week calculator",
      "pregnancy trimester tracker",
    ],
    blufQuestionEn: "How is pregnancy due date (EDD) calculated from LMP?",
    blufSummaryEn:
      "Using Naegele's clinical rule, the Estimated Due Date (EDD) is 280 days (40 weeks) after the first day of your Last Menstrual Period (LMP) assuming a 28-day cycle. First-trimester ultrasound (8–12 weeks) confirms gestational age most accurately for antenatal scheduling and anomaly scan planning.",
    referenceTable: {
      titleEn: "Pregnancy Trimester Milestones & Recommended Scans",
      columns: ["Trimester", "Weeks", "Key Maternal Milestone", "Recommended Test / Visit"],
      rows: [
        ["First Trimester", "Week 1 – 12", "Early fetal heartbeat & organ formation", "Dating USG, CBC, Blood Group, TSH, Urine RE"],
        ["Second Trimester", "Week 13 – 27", "Fetal movements & rapid growth", "18–22 wk Anomaly Scan, OGTT (24–28 wk)"],
        ["Third Trimester", "Week 28 – 40", "Fetal weight gain & birth positioning", "Growth/Biophysical USG & OB checkups"],
        ["Full Term Window", "Week 39 – 40+6", "Optimal timing for spontaneous/planned delivery", "Hospital bag & emergency OB plan ready"],
      ],
    },
    faqs: PREGNANCY_FAQS,
    recommendedDepartmentSlug: "gynecology",
    recommendedDepartmentEn: "Gynecology & Obstetrics",
  },
  {
    slug: "ovulation-calculator",
    tabKey: "ovulation",
    titleEn: "Ovulation Day & Fertile Window Calculator",
    shortTitleEn: "Ovulation Tracker",
    badgeEn: "Cycle & Fertility Science",
    taglineEn:
      "Estimate your likely ovulation date, peak 6-day fertile window, and next expected period date based on your average cycle length.",
    metaTitle: "Ovulation & Fertile Window Calculator | Health Club",
    metaDescription:
      "Predict your ovulation date and highest-fertility 6-day window using Last Menstrual Period (LMP) and menstrual cycle length (21-35 days).",
    keywords: [
      "ovulation calculator fertile window",
      "most fertile days calculator",
      "conception window tracker",
      "ovulation day predictor",
    ],
    blufQuestionEn: "When is a woman's peak fertile window during her menstrual cycle?",
    blufSummaryEn:
      "Ovulation typically happens about 14 days before the next menstrual period (Day 14 in a 28-day cycle, or Day 16 in a 30-day cycle). Because sperm survive up to 5 days and an egg survives 12–24 hours, the fertile window spans the 5 days before ovulation plus ovulation day itself.",
    referenceTable: {
      titleEn: "Estimated Ovulation by Average Cycle Length",
      columns: ["Cycle Length", "Likely Ovulation Day", "Peak Fertile Window", "Notes"],
      rows: [
        ["26 Days", "Cycle Day 12", "Days 8 – 13", "Shorter follicular phase"],
        ["28 Days", "Cycle Day 14", "Days 10 – 15", "Standard clinical benchmark"],
        ["30 Days", "Cycle Day 16", "Days 12 – 17", "Count back 14 days from next expected period"],
        ["32 Days", "Cycle Day 18", "Days 14 – 19", "Irregular cycles benefit from LH kit / TVS"],
      ],
    },
    faqs: OVULATION_FAQS,
    recommendedDepartmentSlug: "gynecology",
    recommendedDepartmentEn: "Gynecology & Fertility",
  },
  {
    slug: "child-growth-calculator",
    tabKey: "child-growth",
    titleEn: "WHO Child Growth & Ideal Weight Checker (0–5 Years)",
    shortTitleEn: "Child Growth (WHO)",
    badgeEn: "WHO Child Growth Standards",
    taglineEn:
      "Compare your child's weight (in kg) and age against World Health Organization (WHO) reference medians for boys and girls from birth to 60 months.",
    metaTitle: "Child Growth & Ideal Weight Checker (0-5 Yrs WHO) | Health Club",
    metaDescription:
      "Check if your baby or toddler's weight meets WHO child growth standards for boys and girls (0-60 months). Early screening for underweight & nutrition.",
    keywords: [
      "who child weight chart kg",
      "baby ideal weight by age in months",
      "child growth percentile calculator",
      "pediatric weight checker",
    ],
    blufQuestionEn: "How fast should a healthy infant gain weight in the first year?",
    blufSummaryEn:
      "Under World Health Organization (WHO) growth standards, a healthy full-term baby typically doubles their birth weight by 5 months and triples it by 12 months (reaching roughly 9.0 to 9.6 kg at 1 year). Sudden flattening or dropping across growth percentiles warrants evaluation by a Pediatrician.",
    referenceTable: {
      titleEn: "WHO Median Weight Benchmarks (Birth to 5 Years)",
      columns: ["Child Age", "Boys Median Weight", "Girls Median Weight", "Healthy Screening Range"],
      rows: [
        ["Birth (0 mo)", "3.3 kg", "3.2 kg", "2.5 – 4.3 kg"],
        ["6 Months", "7.9 kg", "7.3 kg", "6.2 – 9.5 kg"],
        ["12 Months (1 yr)", "9.6 kg", "8.9 kg", "7.6 – 11.6 kg"],
        ["24 Months (2 yr)", "12.2 kg", "11.5 kg", "9.6 – 14.8 kg"],
        ["60 Months (5 yr)", "18.3 kg", "18.2 kg", "14.2 – 23.8 kg"],
      ],
    },
    faqs: CHILD_GROWTH_FAQS,
    recommendedDepartmentSlug: "pediatrics",
    recommendedDepartmentEn: "Pediatrics & Child Health",
  },
  {
    slug: "body-age-calculator",
    tabKey: "body-age",
    titleEn: "Lifestyle Body Age & Metabolic Health Estimator",
    shortTitleEn: "Body Age Estimator",
    badgeEn: "Preventive Fitness Quiz",
    taglineEn:
      "Compare your chronological age with an estimated biological body age based on sleep, physical activity, BMI, hydration, and daily habits.",
    metaTitle: "Biological Body Age & Lifestyle Health Calculator | Health Club",
    metaDescription:
      "Estimate your biological body age from daily sleep, exercise, smoking/diet habits & BMI. Discover actionable steps to lower metabolic health risks.",
    keywords: [
      "body age calculator",
      "biological age vs chronological age quiz",
      "metabolic health estimator",
      "preventive health checkup feni",
    ],
    blufQuestionEn: "Can healthy lifestyle habits lower your biological body age?",
    blufSummaryEn:
      "Chronological age counts birthdays, whereas biological fitness reflects cardiovascular endurance, visceral weight, sleep recovery, and oxidative stress. Maintaining 7–8 hours of sleep, 150+ weekly minutes of brisk activity, a non-smoking lifestyle, and a healthy BMI can meaningfully improve metabolic longevity.",
    referenceTable: {
      titleEn: "Key Modifiable Drivers of Metabolic Body Age",
      columns: ["Lifestyle Pillar", "Optimal Target", "Impact on Risk", "Recommended Screening"],
      rows: [
        ["Aerobic & Strength Activity", "150+ mins/week", "Improves insulin sensitivity & VO2 max", "Annual ECG if > 40 yrs"],
        ["Restorative Sleep", "7 – 8 hours/night", "Regulates cortisol & blood pressure", "BP check if fatigued"],
        ["South Asian BMI", "18.5 – 22.9 kg/m²", "Reduces fatty liver & joint strain", "Lipid profile & HbA1c"],
        ["Zero Tobacco", "0 cigarettes / jorda", "Rapid vascular recovery", "Annual chest/cardiac review"],
      ],
    },
    faqs: BODY_AGE_FAQS,
    recommendedDepartmentSlug: "medicine",
    recommendedDepartmentEn: "Preventive & Internal Medicine",
  },
];

export const EN_HEALTH_TOOLS_BY_SLUG = new Map<string, EnHealthToolConfig>(
  EN_HEALTH_TOOLS.map((t) => [t.slug, t])
);

export function getEnHealthToolBySlug(slug: string): EnHealthToolConfig | undefined {
  return EN_HEALTH_TOOLS_BY_SLUG.get(slug);
}

export function buildEnHealthToolMetadata(tool: EnHealthToolConfig): Metadata {
  const enUrl = `${SITE_URL}/en/health-tools/${tool.slug}`;
  const bnUrl = `${SITE_URL}/health-tools/${tool.slug}`;

  return {
    title: tool.metaTitle,
    description: tool.metaDescription,
    keywords: tool.keywords,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    openGraph: {
      title: tool.metaTitle,
      description: tool.metaDescription,
      url: enUrl,
      siteName: "Health Club Feni",
      type: "website",
      locale: "en_BD",
      alternateLocale: ["bn_BD"],
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: tool.metaTitle,
      description: tool.metaDescription,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export function buildEnHealthToolJsonLd(tool: EnHealthToolConfig) {
  const enUrl = `${SITE_URL}/en/health-tools/${tool.slug}`;
  const enFaqs = tool.faqs.filter((f) => f.qEn && f.aEn);

  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Health Tools (EN)", item: `${SITE_URL}/en/health-tools` },
        { "@type": "ListItem", position: 3, name: tool.shortTitleEn, item: enUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: tool.titleEn,
      url: enUrl,
      inLanguage: "en-BD",
      applicationCategory: "HealthApplication",
      operatingSystem: "All",
      browserRequirements: "Requires JavaScript. Requires HTML5.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "BDT",
        availability: "https://schema.org/InStock",
      },
      description: tool.metaDescription,
      provider: { "@type": "Organization", name: "Health Club Feni", url: SITE_URL },
    },
    ...(enFaqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "en-BD",
            mainEntity: enFaqs.map((f) => ({
              "@type": "Question",
              name: f.qEn!,
              acceptedAnswer: { "@type": "Answer", text: f.aEn! },
            })),
          },
        ]
      : []),
  ];
}
