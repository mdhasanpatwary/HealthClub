import { SITE_URL } from "@/lib/siteConfig";
import {
  buildBilingualToolFaqsJsonLd,
  enrichBilingualWebApp,
} from "../components/healthToolSeoHelpers";

export const CALORIE_FAQS = [
  {
    qBn: "দৈনিক ক্যালোরি চাহিদা বা বিএমআর (BMR) কী?",
    aBn: "বিএমআর বা ব্যাসাল মেটাবলিক রেট (Basal Metabolic Rate) হলো কোনো কাজ না করে সম্পূর্ণ বিশ্রামে থাকলে শরীরকে বাঁচিয়ে রাখতে (শ্বাসপ্রশ্বাস, রক্ত সঞ্চালন ও কোষের কাজ) যে পরিমাণ ক্যালোরি খরচ হয়। এর সাথে দৈনন্দিন শারীরিক পরিশ্রমের ক্যালোরি যোগ করে মোট দৈনিক ক্যালোরি চাহিদা (TDEE) নির্ণয় করা হয়।",
    qEn: "What is BMR and daily caloric maintenance?",
    aEn: "Basal Metabolic Rate (BMR) is the minimum energy required to sustain life at rest (breathing, circulation, cellular repair). Adding physical activity to BMR gives Total Daily Energy Expenditure (TDEE).",
  },
  {
    qBn: "ওজন কমাতে চাইলে দৈনিক কত ক্যালোরি কম খেতে হবে?",
    aBn: "বিজ্ঞানের সাধারণ নিয়ম অনুযায়ী ১ পাউন্ড চর্বিতে প্রায় ৩,৫০০ ক্যালোরি শক্তি থাকে। তাই সপ্তাহে ৫০০ গ্রাম (১ পাউন্ড) স্বাস্থ্যকরভাবে ওজন কমাতে দৈনিক মেইনটেন্যান্স ক্যালোরির চেয়ে ৫০০ ক্যালোরি কম (Calorie Deficit) গ্রহণ করতে হয়।",
    qEn: "How many calories to cut for healthy weight loss?",
    aEn: "A caloric deficit of 500 kcal per day leads to safe, steady weight loss of approximately 0.5 kg (1 pound) per week without compromising muscle mass.",
  },
  {
    qBn: "ক্যালোরি হিসাবের সেরা বৈজ্ঞানিক সূত্র কোনটি?",
    aBn: "বর্তমানে বিশ্বজুড়ে সবচেয়ে নিখুঁত ফর্মুলা হলো 'মিফলিন-সেন্ট জিওর' (Mifflin-St Jeor) সমীকরণ। বয়স, লিঙ্গ, উচ্চতা ও বর্তমান ওজনের ওপর ভিত্তি করে এটি একজন ব্যক্তির মেটাবলিজমের সবচেয়ে বাস্তবসম্মত হিসাব প্রদান করে।",
    qEn: "Which formula is most accurate for calculating calories?",
    aEn: "The Mifflin-St Jeor equation is considered the clinical gold standard for predicting resting metabolic rate and total daily caloric needs based on age, gender, height, and weight.",
  },
  {
    qBn: "খুব বেশি ক্যালোরি কম খেলে কি দ্রুত ওজন কমে?",
    aBn: "না, দিনে ১,২০০ ক্যালোরির (নারীদের জন্য) বা ১,৫০০ ক্যালোরির (পুরুষদের জন্য) নিচে খাবার খেলে শরীরের মেটাবলিজম ধীর হয়ে যায়, পেশি ক্ষয় হয়, চুল পড়ে এবং রক্তস্বল্পতা তৈরি হতে পারে। একে ক্র্যাশ ডায়েট বলা হয়, যা দীর্ঘমেয়াদে আরও দ্রুত ওজন বাড়িয়ে দেয়।",
    qEn: "Does extreme caloric restriction speed up healthy weight loss?",
    aEn: "No, severe restriction below 1,200 kcal/day slows down metabolic rate, causes muscle wasting, nutrient deficiencies, and leads to rapid rebound weight gain.",
  },
  {
    qBn: "ওজন বাড়ানোর জন্য কত ক্যালোরি অতিরিক্ত খেতে হবে?",
    aBn: "স্বাস্থ্যকর উপায়ে পেশিবহুল ওজন বাড়াতে দৈনিক মেইনটেন্যান্স ক্যালোরির চেয়ে ৩০০ থেকে ৫০০ ক্যালোরি বেশি (Calorie Surplus) খেতে হবে এবং খাবারে ডিম, দুধ, বাদাম, কলা ও ছোলার মতো পুষ্টিকর খাবার বেশি রাখতে হবে।",
    qEn: "How many surplus calories are needed for healthy weight gain?",
    aEn: "A caloric surplus of 300 to 500 kcal above maintenance combined with nutrient-dense foods (eggs, milk, nuts, whole grains) facilitates lean mass gain.",
  },
];

export function generateCalorieJsonLd() {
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
          name: "ক্যালোরি ক্যালকুলেটর ও বিএমআর",
          item: `${SITE_URL}/health-tools/calorie-calculator`,
        },
      ],
    },
    enrichBilingualWebApp(
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "হেলথ ক্লাব বাংলা ক্যালোরি ও বিএমআর ক্যালকুলেটর",
        url: `${SITE_URL}/health-tools/calorie-calculator`,
        applicationCategory: "HealthApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          name: "ফ্রি ক্যালোরি চাহিদা ক্যালকুলেটর",
        },
        description:
          "মিফলিন-সেন্ট জিওর বৈজ্ঞানিক ফর্মুলায় বিএমআর (BMR) এবং ওজন বজায় রাখা, কমানো বা বাড়ানোর জন্য প্রয়োজনীয় দৈনিক ক্যালোরি নির্ণয়ের ফ্রি টুল।",
        provider: {
          "@type": "Organization",
          name: "Health Club",
          url: SITE_URL,
        },
        featureList: [
          "বয়স, লিঙ্গ, উচ্চতা ও ওজনের ওপর ভিত্তি করে বিএমআর (BMR) নির্ণয়",
          "শারীরিক সক্রিয়তার ৫টি মাত্রা অনুযায়ী মোট দৈনিক শক্তি খরচ (TDEE)",
          "ওজন কমানোর জন্য ৫০০ ক্যালোরি ডেফিসিট লক্ষ্যমাত্রা",
          "ওজন বাড়ানোর জন্য পুষ্টিকর ক্যালোরি উদ্বৃত্ত লক্ষ্যমাত্রা",
        ],
      },
      "Free Daily Calorie, BMR & TDEE Calculator",
      "Calculate your Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE) using the Mifflin-St Jeor equation for safe weight maintenance, loss, or gain."
    ),
    buildBilingualToolFaqsJsonLd(CALORIE_FAQS),
  ];
}
