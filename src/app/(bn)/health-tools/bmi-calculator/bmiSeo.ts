import { SITE_URL } from "@/lib/siteConfig";
import {
  buildBilingualToolFaqsJsonLd,
  enrichBilingualWebApp,
} from "../components/healthToolSeoHelpers";

export const BMI_FAQS = [
  {
    qBn: "বিএমআই (BMI) কী এবং এটি কীভাবে নির্ণয় করা হয়?",
    aBn: "বিএমআই বা বডি ম্যাস ইনডেক্স (Body Mass Index) হলো একজন ব্যক্তির ওজন ও উচ্চতার মধ্যকার আন্তর্জাতিক অনুপাত। শরীরের ওজনকে (কিলোগ্রামে) উচ্চতার (মিটারে) বর্গফল দিয়ে ভাগ করে বিএমআই নির্ণয় করা হয় (ফর্মুলা: BMI = ওজন / উচ্চতা²)।",
    qEn: "What is BMI and how is it calculated?",
    aEn: "BMI (Body Mass Index) is an international ratio of weight to height, calculated by dividing body weight in kilograms by the square of height in meters (Formula: BMI = kg/m²).",
  },
  {
    qBn: "বাংলাদেশি বা এশিয়ানদের জন্য আদর্শ বিএমআই কত?",
    aBn: "বিশ্ব স্বাস্থ্য সংস্থা (WHO)-এর দক্ষিণ এশীয় নির্দেশিকা অনুযায়ী বাংলাদেশিদের আদর্শ বা স্বাভাবিক বিএমআই রেঞ্জ হলো ১৮.৫ থেকে ২২.৯ kg/m²। এশিয়ানদের বিএমআই ২৩ থেকে ২৪.৯ হলে তাকে অতিরিক্ত ওজন (Overweight) এবং ২৫ বা তার বেশি হলে স্থূলতা (Obesity) হিসেবে গণ্য করা হয়।",
    qEn: "What is the healthy BMI range for Asians/Bangladeshis?",
    aEn: "According to WHO South Asian criteria, the healthy BMI range is 18.5 to 22.9 kg/m². A BMI of 23–24.9 indicates overweight, and 25 or above indicates obesity due to higher visceral fat risks.",
  },
  {
    qBn: "উচ্চ বিএমআই থাকলে কী কী শারীরিক ঝুঁকি তৈরি হয়?",
    aBn: "বিএমআই অতিরিক্ত বেড়ে গেলে টাইপ-২ ডায়াবেটিস, উচ্চ রক্তচাপ, ফ্যাটি লিভার, হৃদরোগ ও স্ট্রোক, স্লিপ অ্যাপনিয়া (ঘুমের মধ্যে শ্বাসকষ্ট) এবং জয়েন্টের ব্যথার ঝুঁকি বহুগুণ বেড়ে যায়।",
    qEn: "What health risks are associated with high BMI?",
    aEn: "Elevated BMI significantly increases the risk of type 2 diabetes, hypertension, fatty liver disease, cardiovascular disease, stroke, sleep apnea, and osteoarthritis.",
  },
  {
    qBn: "বিএমআই কি সবার জন্য সমানভাবে সঠিক?",
    aBn: "না, অ্যাথলেট বা বডিবিল্ডার যাদের পেশিবহুল শরীর (Muscle Mass) বেশি, গর্ভবতী নারী এবং বয়োবৃদ্ধদের ক্ষেত্রে সাধারণ বিএমআই সবসময় ফ্যাটের সঠিক পরিমাপ দেয় না। তাদের ক্ষেত্রে কোমরের মাপ (Waist Circumference) ও বডি ফ্যাট পার্সেন্টেজ যাচাই করা জরুরি।",
    qEn: "Is BMI accurate for everyone?",
    aEn: "BMI may overestimate body fat in athletes with high muscle mass and underestimate body fat in elderly individuals who have lost muscle. Waist circumference provides complementary accuracy.",
  },
  {
    qBn: "ওজন নিয়ন্ত্রণ বা বিএমআই ঠিক রাখার সেরা উপায় কী?",
    aBn: "প্রতিদিন অতিরিক্ত চিনি, মিষ্টি পানীয় ও প্রক্রিয়াজাত খাবার বর্জন করা, প্লেটে প্রচুর শাকসবজি ও পর্যাপ্ত প্রোটিন রাখা এবং সপ্তাহে অন্তত ১৫০ মিনিট মাঝারি ধরনের ব্যায়াম (যেমন দ্রুত হাঁটা) করা বিএমআই স্বাভাবিক রাখার সেরা উপায়।",
    qEn: "What are the best ways to maintain a healthy BMI?",
    aEn: "Eliminate refined sugars and processed foods, increase fiber and lean protein intake, and engage in at least 150 minutes of moderate aerobic activity weekly.",
  },
];

export function generateBmiJsonLd() {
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
          name: "বিএমআই (BMI) ক্যালকুলেটর ও আদর্শ ওজন",
          item: `${SITE_URL}/health-tools/bmi-calculator`,
        },
      ],
    },
    enrichBilingualWebApp(
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "হেলথ ক্লাব বাংলা বিএমআই (BMI) ক্যালকুলেটর",
        url: `${SITE_URL}/health-tools/bmi-calculator`,
        applicationCategory: "HealthApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          name: "ফ্রি বিএমআই ও আদর্শ ওজন ক্যালকুলেটর",
        },
        description:
          "উচ্চতা ও ওজন অনুযায়ী আপনার বডি ম্যাস ইনডেক্স (BMI) এবং সুস্থ থাকার জন্য আদর্শ ওজনের সঠিক পরিসীমা বের করার ফ্রি টুল।",
        provider: {
          "@type": "Organization",
          name: "Health Club",
          url: SITE_URL,
        },
        featureList: [
          "ফিট/ইঞ্চি বা সেন্টিমিটারে উচ্চতা ও কেজিতে ওজন দিয়ে বিএমআই স্কোর নির্ণয়",
          "বিশ্ব স্বাস্থ্য সংস্থা (WHO) ও সাউথ এশিয়ান মানদণ্ডে স্বাস্থ্যগত অবস্থা যাচাই",
          "আপনার উচ্চতা অনুযায়ী আদর্শ স্বাস্থ্যকর ওজনের পরিসীমা প্রদর্শন",
          "ওজন কমানো বা বাড়ানোর সুনির্দিষ্ট বৈজ্ঞানিক পরামর্শ",
        ],
      },
      "Free BMI & Ideal Body Weight Calculator (South Asian & WHO)",
      "Calculate your Body Mass Index (BMI) and ideal healthy weight range using WHO Asian and global clinical cutoffs."
    ),
    buildBilingualToolFaqsJsonLd(BMI_FAQS),
  ];
}
