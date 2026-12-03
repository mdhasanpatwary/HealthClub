import { SITE_URL } from "@/lib/siteConfig";
import {
  buildBilingualToolFaqsJsonLd,
  enrichBilingualWebApp,
} from "../components/healthToolSeoHelpers";

export const BLOOD_SUGAR_FAQS = [
  {
    qBn: "mmol/L এবং mg/dL এর মধ্যে পার্থক্য কী এবং কীভাবে কনভার্ট করতে হয়?",
    aBn: "mmol/L (মিলিলেমোল প্রতি লিটার) হলো রক্তের শর্করার আন্তর্জাতিক এসআই (SI) একক যা বাংলাদেশ, যুক্তরাজ্য ও ইউরোপে ব্যবহৃত হয়। আর mg/dL (মিলিগ্রাম প্রতি ডেসিলিটার) প্রধানত যুক্তরাষ্ট্র ও ভারতে প্রচলিত। mmol/L থেকে mg/dL বের করতে ১৮.০১৮২ দিয়ে গুণ করতে হয় এবং mg/dL থেকে mmol/L বের করতে ১৮.০১৮২ দিয়ে ভাগ করতে হয়।",
    qEn: "What is the difference between mmol/L and mg/dL and how to convert them?",
    aEn: "mmol/L is the international standard unit used in Bangladesh and the UK, while mg/dL is widely used in the US and India. Multiply mmol/L by 18.0182 to get mg/dL, or divide mg/dL by 18.0182 to get mmol/L.",
  },
  {
    qBn: "HbA1c থেকে গড় রক্তের শর্করা (eAG) কীভাবে জানা যায়?",
    aBn: "HbA1c রক্তে গত ২-৩ মাসের গড় শর্করার পরিমাণ শতকরা (%) হিসেবে প্রকাশ করে। আমেরিকান ডায়াবেটিস অ্যাসোসিয়েশনের (ADA) ফর্মুলা অনুযায়ী: eAG (mg/dL) = (২৮.৭ × HbA1c) - ৪৬.৭। উদাহরণস্বরূপ, ৭% HbA1c মানে হলো গড় শর্করা প্রায় ৮.৬ mmol/L বা ১৫৪ mg/dL।",
    qEn: "How is estimated Average Glucose (eAG) derived from HbA1c?",
    aEn: "Using the ADA ADAG formula: eAG (mg/dL) = (28.7 * HbA1c) - 46.7. For example, an HbA1c of 7.0% corresponds to an estimated average glucose of 154 mg/dL (8.6 mmol/L).",
  },
  {
    qBn: "খালি পেটে এবং খাওয়ার পর কত শর্করা থাকলে ডায়াবেটিস বলা হয়?",
    aBn: "আন্তর্জাতিক মানদণ্ড অনুযায়ী, কমপক্ষে ৮-১০ ঘণ্টা অভুক্ত থাকার পর খালি পেটের শর্করা (FBS) ৭.০ mmol/L (১২৬ mg/dL) বা তার বেশি হলে এবং ৭৫ গ্রাম গ্লুকোজ খাওয়ার ২ ঘণ্টা পর (2h ABF) শর্করা ১১.১ mmol/L (২০০ mg/dL) বা বেশি হলে ডায়াবেটিস শনাক্ত করা হয়।",
    qEn: "What fasting and post-meal glucose values diagnose diabetes?",
    aEn: "Fasting blood sugar of 7.0 mmol/L (126 mg/dL) or higher, or a 2-hour post-prandial/OGTT glucose of 11.1 mmol/L (200 mg/dL) or higher indicates diabetes mellitus.",
  },
  {
    qBn: "প্রি-ডায়াবেটিস (Pre-diabetes) হলে কি তা রিভার্স করা সম্ভব?",
    aBn: "হ্যাঁ, প্রি-ডায়াবেটিস সম্পূর্ণ নিরাময়যোগ্য ও রিভার্স করা সম্ভব। নিয়মিত দৈনিক ৩০ মিনিট হাঁটা, খাদ্যাভ্যাসে ভাত-চিনি কমিয়ে শাকসবজি ও আঁশযুক্ত খাবার বাড়ানো এবং শরীরের অতিরিক্ত ওজনের ৫% থেকে ৭% কমাতে পারলে ডায়াবেটিসে রূপ নেওয়া সফলভাবে রোধ করা যায়।",
    qEn: "Can pre-diabetes be reversed?",
    aEn: "Yes, pre-diabetes is reversible. Lifestyle modifications including 30 minutes of daily brisk walking, reduced refined carbohydrates and sugars, and a 5-7% weight reduction can effectively prevent progression to type 2 diabetes.",
  },
  {
    qBn: "কতদিন পর পর ডায়াবেটিস রোগীদের HbA1c টেস্ট করানো উচিত?",
    aBn: "যাদের ডায়াবেটিস স্থিতিশীল ও নিয়ন্ত্রণে রয়েছে তাদের প্রতি ৬ মাস পর পর এবং যাদের ডায়াবেটিস অনিয়ন্ত্রিত বা ওষুধে পরিবর্তন আনা হয়েছে তাদের প্রতি ৩ মাস পর পর ল্যাবরেটরিতে HbA1c পরীক্ষা করা উচিত।",
    qEn: "How often should diabetic patients get an HbA1c test?",
    aEn: "Patients with stable glycemic control should be tested every 6 months, while those with uncontrolled sugar levels or recent therapy changes require testing every 3 months.",
  },
];

export function generateBloodSugarJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "হোম",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "স্বাস্থ্য ক্যালকুলেটর",
          item: `${SITE_URL}/health-tools`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "ডায়াবেটিস রক্তের শর্করা কনভার্টার",
          item: `${SITE_URL}/health-tools/blood-sugar-converter`,
        },
      ],
    },
    enrichBilingualWebApp(
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "হেলথ ক্লাব ডায়াবেটিস রক্তের শর্করা কনভার্টার (mmol/L to mg/dL)",
        url: `${SITE_URL}/health-tools/blood-sugar-converter`,
        applicationCategory: "HealthApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          name: "ফ্রি ডায়াবেটিস ও রক্তের শর্করা ইউনিট কনভার্টার",
        },
        description:
          "রক্তের শর্করার মান সহজে mmol/L থেকে mg/dL এবং HbA1c থেকে গড় শর্করায় (eAG) দ্বিমুখী রূপান্তর ও ডায়াবেটিস রেফারেন্স চার্ট বিশ্লেষণের ফ্রি ডিজিটাল টুল।",
        provider: {
          "@type": "Organization",
          name: "Health Club",
          url: SITE_URL,
        },
        featureList: [
          "mmol/L থেকে mg/dL এবং mg/dL থেকে mmol/L তাৎক্ষণিক দ্বিমুখী রূপান্তর",
          "HbA1c (%) থেকে ৩ মাসের গড় গ্লুকোজ (eAG) হিসাব",
          "খালি পেট (FBS), খাওয়ার ২ ঘণ্টা পর ও র‍্যান্ডম শর্করার ক্লিনিক্যাল মূল্যায়ন",
          "স্বাভাবিক, প্রি-ডায়াবেটিস ও ডায়াবেটিস ঝুঁকির তাৎক্ষণিক স্ট্যাটাস",
          "আমেরিকান ডায়াবেটিস অ্যাসোসিয়েশন (ADA) ও বাংলাদেশ এন্ডোক্রাইন সোসাইটি রেফারেন্স রেঞ্জ",
        ],
      },
      "Blood Sugar Unit Converter (mmol/L to mg/dL) & HbA1c eAG Calculator",
      "Convert blood glucose between mmol/L and mg/dL and calculate estimated Average Glucose (eAG) from HbA1c percentages using ADA clinical criteria."
    ),
    buildBilingualToolFaqsJsonLd(BLOOD_SUGAR_FAQS),
  ];
}

