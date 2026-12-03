import { SITE_URL } from "@/lib/siteConfig";
import {
  buildBilingualToolFaqsJsonLd,
  enrichBilingualWebApp,
} from "../components/healthToolSeoHelpers";

export const WATER_FAQS = [
  {
    qBn: "একজন মানুষের প্রতিদিন ঠিক কত লিটার পানি পান করা উচিত?",
    aBn: "চিকিৎসাবিজ্ঞানের সাধারণ নিয়ম অনুযায়ী একজন প্রাপ্তবয়স্ক মানুষের প্রতি ১ কেজি ওজনের জন্য ৩০ থেকে ৩৫ মিলিমিটার পানি প্রয়োজন। অর্থাৎ ৬০ কেজি ওজনের একজন মানুষের দৈনিক প্রায় ২ থেকে ২.৫ লিটার (৮ থেকে ১০ গ্লাস) পানি পান করা প্রয়োজন। তবে গরম আবহাওয়া ও ভারী পরিশ্রমে এই চাহিদা আরও বাড়ে।",
    qEn: "How much water should an average adult drink daily?",
    aEn: "A general clinical rule is 30 to 35 ml of water per kg of body weight daily. For a 60 kg adult, this equates to roughly 2.0 to 2.5 liters (8-10 glasses), increasing with heat and physical exertion.",
  },
  {
    qBn: "পর্যাপ্ত পানি পান না করলে কী কী সমস্যা হতে পারে?",
    aBn: "পানিশূন্যতা বা ডিহাইড্রেশনের কারণে মাথা ব্যথা, ক্লান্তি ও মনোযোগের ঘাটতি, কোষ্ঠকাঠিন্য, ত্বকের শুষ্কতা, প্রস্রাবে জ্বালাপোড়া এবং দীর্ঘদিন কম পানি খেলে কিডনিতে পাথর (Kidney Stone) ও ইউরিনারি ইনফেকশনের (UTI) ঝুঁকি মারাত্মকভাবে বেড়ে যায়।",
    qEn: "What are the health consequences of inadequate water intake?",
    aEn: "Chronic dehydration leads to fatigue, headaches, constipation, dry skin, recurrent urinary tract infections (UTI), and significantly elevated risk of kidney stones.",
  },
  {
    qBn: "প্রস্রাবের রঙ দেখে কীভাবে বুঝবেন পানি খাওয়া ঠিক আছে কিনা?",
    aBn: "শরীরে সঠিক হাইড্রেশন থাকলে প্রস্রাবের রঙ হবে একদম হালকা খড়ের মতো বা বর্ণহীন স্বচ্ছ। যদি প্রস্রাবের রঙ গাঢ় হলুদ বা অ্যাম্বার রঙের হয়, তবে বুঝতে হবে শরীর তীব্র পানিশূন্যতায় ভুগছে এবং অবিলম্বে পর্যাপ্ত পানি পান করা দরকার।",
    qEn: "How does urine color reflect hydration levels?",
    aEn: "Pale straw or clear urine indicates optimal hydration. Dark yellow or amber urine is a clear clinical indicator of dehydration requiring immediate fluid intake.",
  },
  {
    qBn: "খাবারের কতক্ষণ আগে বা পরে পানি খাওয়া ভালো?",
    aBn: "খাবার খাওয়ার অন্তত ৩০ মিনিট আগে ১ গ্লাস পানি খাওয়া হজমের রসকে সক্রিয় করে। খাওয়ার সময় অতিরিক্ত পানি পান করলে পাকস্থলীর এনজাইম পাতলা হয়ে হজমে সমস্যা হতে পারে। তাই খাবার খাওয়ার ৩০ থেকে ৪৫ মিনিট পর স্বাভাবিক পানি পান করা স্বাস্থ্যসম্মত।",
    qEn: "When is the best time to drink water relative to meals?",
    aEn: "Drinking a glass of water 30 minutes before meals aids digestion. Avoid excessive water during meals to prevent diluting digestive enzymes; resume drinking 30-45 minutes after eating.",
  },
  {
    qBn: "কিডনি বা হার্টের রোগীদের কি পানি মেপে খেতে হয়?",
    aBn: "হ্যাঁ, ক্রনিক কিডনি ডিজিজ (CKD) বা হার্ট ফেইলিউরের রোগীদের ক্ষেত্রে অতিরিক্ত পানি শরীরে জমে পা ফোলা ও ফুসফুসে পানি জমার ঝুঁকি তৈরি করে। তাই কিডনি ও হৃদরোগীদের অবশ্যই তাদের নেফ্রোলজিস্ট বা কার্ডিওলজিস্টের নির্দেশিত দৈনিক নির্দিষ্ট পরিমাপে (যেমন ১ থেকে ১.৫ লিটার) পানি পান করতে হবে।",
    qEn: "Do kidney or heart patients need restricted fluid intake?",
    aEn: "Yes, patients with advanced kidney disease or congestive heart failure must strictly adhere to doctor-prescribed fluid restrictions (often 1.0 to 1.5 liters/day) to prevent fluid overload.",
  },
];

export function generateWaterJsonLd() {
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
          name: "দৈনিক পানির চাহিদা ক্যালকুলেটর",
          item: `${SITE_URL}/health-tools/water-intake-calculator`,
        },
      ],
    },
    enrichBilingualWebApp(
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "হেলথ ক্লাব বাংলা পানির চাহিদা ক্যালকুলেটর",
        url: `${SITE_URL}/health-tools/water-intake-calculator`,
        applicationCategory: "HealthApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          name: "ফ্রি ওয়াটার ইনটেক ও হাইড্রেশন ক্যালকুলেটর",
        },
        description:
          "শরীরের ওজন, শারীরিক সক্রিয়তা ও আবহাওয়ার ওপর ভিত্তি করে দৈনিক কত লিটার ও কত গ্লাস পানি পান করা প্রয়োজন তা হিসাব করার ফ্রি টুল।",
        provider: {
          "@type": "Organization",
          name: "Health Club",
          url: SITE_URL,
        },
        featureList: [
          "শরীরের ওজনের ওপর ভিত্তি করে বেসলাইন পানির চাহিদা নির্ণয়",
          "হালকা, মাঝারি ও ভারী শারীরিক পরিশ্রমের অতিরিক্ত পানির হিসাব",
          "গরম ও আর্দ্র আবহাওয়ায় ঘামের ঘাটতি পূরণের স্বয়ংক্রিয় সমন্বয়",
          "লিটার ও ২৫০ মিলিলিটার গ্লাস উভয় এককে স্পষ্ট ফলাফল",
        ],
      },
      "Free Daily Water Intake & Hydration Calculator",
      "Calculate your personalized daily water requirement in liters and 250 mL glasses based on body weight, exercise intensity, and tropical climate."
    ),
    buildBilingualToolFaqsJsonLd(WATER_FAQS),
  ];
}
