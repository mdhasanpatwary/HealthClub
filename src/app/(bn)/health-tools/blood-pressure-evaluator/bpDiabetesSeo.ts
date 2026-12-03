import { SITE_URL } from "@/lib/siteConfig";
import {
  buildBilingualToolFaqsJsonLd,
  enrichBilingualWebApp,
} from "../components/healthToolSeoHelpers";

export const BP_DIABETES_FAQS = [
  {
    qBn: "স্বাভাবিক রক্তচাপ (Blood Pressure) কত থাকা উচিত?",
    aBn: "আমেরিকান হার্ট অ্যাসোসিয়েশন (AHA) অনুযায়ী একজন প্রাপ্তবয়স্ক মানুষের আদর্শ বা স্বাভাবিক রক্তচাপ হলো ১২০/৮০ mmHg-এর নিচে (সিস্টোলিক ১২০ এর নিচে এবং ডায়াস্টোলিক ৮০ এর নিচে)। সিস্টোলিক ১২০-১২৯ হলে তাকে এলিভেটেড, ১৩০-১৩৯ হলে স্টেজ-১ হাইপারটেনশন এবং ১৪০ বা তার বেশি হলে স্টেজ-২ হাইপারটেনশন হিসেবে চিহ্নিত করা হয়।",
    qEn: "What is considered normal blood pressure?",
    aEn: "According to the American Heart Association (AHA), normal blood pressure is below 120/80 mmHg. Systolic 120-129 is elevated, 130-139 is Stage 1 hypertension, and 140+ is Stage 2 hypertension.",
  },
  {
    qBn: "ডায়াবেটিস নির্ণয়ে রক্তের শর্করার (Blood Sugar) স্বাভাবিক মাত্রা কত?",
    aBn: "আমেরিকান ডায়াবেটিস অ্যাসোসিয়েশন (ADA) অনুযায়ী খালি পেটে (Fasting) রক্তের সুগার ৫.৬ mmol/L বা ১০০ mg/dL-এর নিচে থাকা স্বাভাবিক। খালি পেটে ৫.৬ থেকে ৬.৯ mmol/L হলে প্রি-ডায়াবেটিস এবং ৭.০ mmol/L বা তার বেশি হলে ডায়াবেটিস বলে গণ্য করা হয়। খাওয়ার ২ ঘণ্টা পর সুগার ৭.৮ mmol/L-এর নিচে থাকা স্বাভাবিক।",
    qEn: "What are the normal blood sugar ranges for diabetes diagnosis?",
    aEn: "Normal fasting plasma glucose is below 5.6 mmol/L (<100 mg/dL). Fasting 5.6–6.9 mmol/L indicates prediabetes, and 7.0+ mmol/L indicates diabetes. Post-prandial (2 hours after meal) should be below 7.8 mmol/L.",
  },
  {
    qBn: "HbA1c টেস্ট কী এবং এর স্বাভাবিক মাত্রা কত?",
    aBn: "HbA1c বা গ্লাইকেটেড হিমোগ্লোবিন টেস্ট হলো গত ৩ মাসের গড় রক্তের শর্করার পরিমাপ। এর ফলাফল ৫.৭% এর নিচে থাকা স্বাভাবিক, ৫.৭% থেকে ৬.৪% হলে প্রি-ডায়াবেটিস এবং ৬.৫% বা তার বেশি হলে নিশ্চিত ডায়াবেটিস নির্দেশ করে।",
    qEn: "What is the HbA1c test and its normal range?",
    aEn: "HbA1c reflects average blood sugar over the preceding 2–3 months. Below 5.7% is normal, 5.7% to 6.4% indicates prediabetes, and 6.5% or higher confirms diabetes.",
  },
  {
    qBn: "উচ্চ রক্তচাপ ও ডায়াবেটিসের প্রাথমিক লক্ষণগুলো কী কী?",
    aBn: "উচ্চ রক্তচাপকে 'নীরব ঘাতক' (Silent Killer) বলা হয় কারণ অনেকের ক্ষেত্রে প্রাথমিক অবস্থায় কোনো লক্ষণই থাকে না; কারও কারও মাথা ব্যথা, ঘাড়ে চাপ বা বুক ধড়ফড় করতে পারে। ডায়াবেটিসের ক্ষেত্রে ঘন ঘন প্রস্রাব হওয়া, অতিরিক্ত পানির তৃষ্ণা, ক্লান্তি ও ক্ষত দেরিতে শুকানো প্রধান লক্ষণ।",
    qEn: "What are the common symptoms of high blood pressure and diabetes?",
    aEn: "Hypertension is often asymptomatic ('silent killer') but can cause morning headaches and palpitations. Diabetes commonly causes frequent urination (polyuria), excessive thirst (polydipsia), unexplained weight loss, and slow-healing sores.",
  },
  {
    qBn: "রক্তচাপ মাপার আগে কী কী সতর্কতা মেনে চলা উচিত?",
    aBn: "রক্তচাপ মাপার অন্তত ৩০ মিনিট আগে চা, কফি বা ধূমপান পরিহার করতে হবে। মাপার আগে ৫ মিনিট চেয়ারে পিঠ ঠেস দিয়ে শান্তভাবে বসে থাকতে হবে এবং মাপার সময় কথা বলা যাবে না। সঠিক ফলাফল পেতে দিনে ভিন্ন ভিন্ন সময়ে অন্তত ২ বার মেপে গড় হিসাব করা উচিত।",
    qEn: "What precautions should be taken before measuring blood pressure?",
    aEn: "Avoid caffeine, exercise, and smoking for 30 minutes prior. Sit quietly with back supported for 5 minutes before measurement, and avoid talking during the reading.",
  },
];

export function generateBpDiabetesJsonLd() {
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
          name: "রক্তচাপ ও ডায়াবেটিস মূল্যায়ন টুল",
          item: `${SITE_URL}/health-tools/blood-pressure-evaluator`,
        },
      ],
    },
    enrichBilingualWebApp(
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "হেলথ ক্লাব রক্তচাপ ও ডায়াবেটিস মূল্যায়ন টুল",
        url: `${SITE_URL}/health-tools/blood-pressure-evaluator`,
        applicationCategory: "HealthApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          name: "ফ্রি রক্তচাপ ও ব্লাড সুগার রেঞ্জ ক্যালকুলেটর",
        },
        description:
          "আমেরিকান হার্ট অ্যাসোসিয়েশন (AHA) ও ডায়াবেটিস অ্যাসোসিয়েশন (ADA) মানদণ্ডে রক্তচাপ ও রক্তের শর্করা রিডিংয়ের তাৎক্ষণিক মূল্যায়ন ও স্বাস্থ্য পরামর্শ টুল।",
        provider: {
          "@type": "Organization",
          name: "Health Club",
          url: SITE_URL,
        },
        featureList: [
          "সিস্টোলিক ও ডায়াস্টোলিক রিডিং অনুযায়ী রক্তচাপের পর্যায় মূল্যায়ন",
          "খালি পেটে ও খাওয়ার পর ব্লাড সুগার রিডিংয়ের তাৎক্ষণিক বিশ্লেষণ",
          "HbA1c তিন মাসের গড় সুগার লেভেলের চিকিৎসা মানদণ্ড যাচাই",
          "উচ্চ রক্তচাপ ও ডায়াবেটিস নিয়ন্ত্রণের খাদ্য ও জীবনযাপন পরামর্শ",
        ],
      },
      "Free Blood Pressure & Diabetes Risk Evaluator (AHA & ADA)",
      "Check your systolic/diastolic blood pressure stage and fasting, post-meal, or HbA1c blood glucose levels against AHA and ADA guidelines."
    ),
    buildBilingualToolFaqsJsonLd(BP_DIABETES_FAQS),
  ];
}
