import { SITE_URL } from "@/lib/siteConfig";
import {
  buildBilingualToolFaqsJsonLd,
  enrichBilingualWebApp,
} from "../components/healthToolSeoHelpers";

export const PREGNANCY_FAQS = [
  {
    qBn: "গর্ভকালীন প্রসবের সম্ভাব্য তারিখ (EDD) কীভাবে হিসাব করা হয়?",
    aBn: "সাধারণত চিকিৎসাবিজ্ঞানের 'নেগেলস রুল' (Naegele's Rule) অনুযায়ী শেষ মাসিকের প্রথম দিন (LMP)-এর সাথে ১ বছর ও ৭ দিন যোগ করে ৩ মাস বিয়োগ করে প্রসবের আনুমানিক ৪০ সপ্তাহের দিনটি বের করা হয়। এছাড়া প্রথম ট্রাইমেস্টারের আল্ট্রাসাউন্ড স্ক্যানের মাধ্যমে ভ্রূণের আকার মেপে সবচেয়ে নির্ভুল EDD নির্ধারণ করা সম্ভব।",
    qEn: "How is the Estimated Due Date (EDD) calculated?",
    aEn: "According to Naegele's Rule, EDD is estimated by adding 1 year and 7 days to the first day of the last menstrual period (LMP) and subtracting 3 months. Early first-trimester ultrasound dating also provides high accuracy.",
  },
  {
    qBn: "প্রসবের সম্ভাব্য তারিখে কি ঠিক তখনই সন্তান জন্ম নেয়?",
    aBn: "চিকিৎসকদের মতে মাত্র ৪% থেকে ৫% শিশু ঠিক নির্ধারিত EDD-র তারিখে জন্মায়। স্বাভাবিকভাবে গর্ভকালীন ৩৭ থেকে ৪২ সপ্তাহের যেকোনো দিন সন্তান জন্ম নেওয়া সম্পূর্ণ নিরাপদ ও স্বাভাবিক। এই তারিখটি মূলত প্রসব প্রস্তুতির একটি আন্তর্জাতিক চিকিৎসা নির্দেশক।",
    qEn: "Do babies always deliver on their exact estimated due date?",
    aEn: "Only about 4% to 5% of babies are born precisely on their estimated due date. Delivering between 37 and 42 weeks of gestation is medically considered full-term and normal.",
  },
  {
    qBn: "অনিয়মিত মাসিক হলে প্রসবের তারিখ কীভাবে জানব?",
    aBn: "যাদের মাসিক অনিয়মিত বা শেষ পিরিয়ডের তারিখ মনে নেই, তাদের ক্ষেত্রে গর্ভধারণের ৬ থেকে ১২ সপ্তাহের মধ্যে করা আল্ট্রাসাউন্ড বা ডেটিং স্ক্যান (Crown-Rump Length - CRL) হলো প্রসবের সম্ভাব্য তারিখ জানার সবচেয়ে নির্ভরযোগ্য উপায়।",
    qEn: "How to estimate the due date if periods are irregular?",
    aEn: "For irregular cycles or uncertain LMP, a first-trimester ultrasound dating scan (measuring Crown-Rump Length) between 6 to 12 weeks provides the most reliable due date.",
  },
  {
    qBn: "গর্ভাবস্থাকে কয়টি ট্রাইমেস্টারে ভাগ করা হয়?",
    aBn: "গর্ভাবস্থার মোট ৪০ সপ্তাহকে তিনটি ট্রাইমেস্টারে ভাগ করা হয়: প্রথম ট্রাইমেস্টার (১ থেকে ১৩ সপ্তাহ), দ্বিতীয় ট্রাইমেস্টার (১৪ থেকে ২৭ সপ্তাহ) এবং তৃতীয় ট্রাইমেস্টার (২৮ থেকে ৪০+ সপ্তাহ)। প্রতিটি ধাপে শিশুর গঠন ও মায়ের পুষ্টির চাহিদা ভিন্ন হয়।",
    qEn: "How is pregnancy divided into trimesters?",
    aEn: "Pregnancy spans 40 weeks across three trimesters: First Trimester (weeks 1-13), Second Trimester (weeks 14-27), and Third Trimester (weeks 28-40+).",
  },
  {
    qBn: "গর্ভাবস্থায় কখন ডাক্তারের শরণাপন্ন হওয়া জরুরি?",
    aBn: "যোনিপথে রক্তপাত, তীব্র পেটব্যথা বা খিল ধরা, অবিরাম বমি বা মাথা ঘোরা, উচ্চ রক্তচাপ, হাত-পা অস্বাভাবিক ফুলে যাওয়া অথবা শিশুর নড়াচড়া কমে যাওয়ার মতো লক্ষণ দেখা দিলে অবিলম্বে গাইনি বিশেষজ্ঞ ডাক্তারের পরামর্শ নেওয়া উচিত।",
    qEn: "When should an expecting mother seek immediate medical care?",
    aEn: "Consult a gynecologist immediately if experiencing vaginal bleeding, severe cramping, persistent vomiting, high blood pressure, extreme swelling, or decreased fetal movement.",
  },
];

export function generatePregnancyJsonLd() {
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
          name: "গর্ভকালীন ডেলিভারি ডেট (EDD) ক্যালকুলেটর",
          item: `${SITE_URL}/health-tools/pregnancy-calculator`,
        },
      ],
    },
    enrichBilingualWebApp(
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "হেলথ ক্লাব গর্ভকালীন ডেলিভারি ডেট (EDD) ক্যালকুলেটর",
        url: `${SITE_URL}/health-tools/pregnancy-calculator`,
        applicationCategory: "HealthApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          name: "ফ্রি প্রেগন্যান্সি ও প্রসবের তারিখ ক্যালকুলেটর",
        },
        description:
          "শেষ মাসিকের তারিখ (LMP) বা আল্ট্রাসাউন্ড দিয়ে প্রসবের সম্ভাব্য তারিখ (EDD), গর্ভকালীন সপ্তাহ, ট্রাইমেস্টার ও শিশুর সাপ্তাহিক বিকাশের ফ্রি মূল্যায়ন টুল।",
        provider: {
          "@type": "Organization",
          name: "Health Club",
          url: SITE_URL,
        },
        featureList: [
          "শেষ মাসিকের প্রথম দিন (LMP) ও সাইকেল দৈর্ঘ্য দিয়ে প্রসবের তারিখ নির্ধারণ",
          "আল্ট্রাসাউন্ড স্ক্যানের রিপোর্ট অনুযায়ী নির্ভুল ডেটিং হিসাব",
          "গর্ভকালীন বর্তমান সপ্তাহ, অবশিষ্ট দিন ও ট্রাইমেস্টার মূল্যায়ন",
          "সাপ্তাহিক শিশুর ফলের আকারের সাথে তুলনা ও অঙ্গপ্রত্যঙ্গের বিকাশ গাইড",
          "প্রতি ট্রাইমেস্টারের পুষ্টি ও বিপৎচিহ্ন সতর্কতা",
        ],
      },
      "Free Pregnancy Due Date (EDD) & Gestational Week Calculator",
      "Calculate your Estimated Due Date (EDD), current gestational week, trimester milestones, and baby size week-by-week from LMP or ultrasound."
    ),
    buildBilingualToolFaqsJsonLd(PREGNANCY_FAQS),
  ];
}
