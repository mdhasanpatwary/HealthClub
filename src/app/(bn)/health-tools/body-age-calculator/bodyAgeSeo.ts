import { SITE_URL } from "@/lib/siteConfig";
import {
  buildBilingualToolFaqsJsonLd,
  enrichBilingualWebApp,
} from "../components/healthToolSeoHelpers";

export const BODY_AGE_FAQS = [
  {
    qBn: "বডি বয়স বা শরীরের বয়স (Biological Age) কী এবং এটি আসল বয়স থেকে আলাদা কেন?",
    aBn: "আসল বা ক্রোনোলজিক্যাল বয়স (Chronological Age) হলো জন্ম তারিখ থেকে হিসেব করা ক্যালেন্ডার বছর। অন্যদিকে বডি বয়স বা বায়োলজিক্যাল বয়স (Biological/Lifestyle Age) নির্ভর করে আপনার কোষের কার্যক্ষমতা, ঘুমের অভ্যাস, পুষ্টি, পানি পান, কায়িক পরিশ্রম ও মানসিক চাপের ওপর। অনিয়মিত লাইফস্টাইলের কারণে ২৪ বছর বয়সী মানুষের শরীরের বয়স ৫০ বছরের মতো ক্লান্ত ও ক্ষতিগ্রস্ত হতে পারে।",
    qEn: "What is biological body age and how does it differ from chronological age?",
    aEn: "Chronological age is the number of years since birth, whereas biological/body age reflects cellular health, hydration, sleep quality, cardiovascular endurance, and physical habits. Poor lifestyle can cause a 24-year-old's body to function like that of a 50-year-old.",
  },
  {
    qBn: "লাইফস্টাইল বডি বয়স কমানোর কার্যকর উপায় কী?",
    aBn: "বডি বয়স কমাতে প্রতিদিন অন্তত ৭-৮ ঘণ্টা নিয়মিত গভীর ঘুম, দৈনিক ২.৫ থেকে ৩ লিটার পানি পান, অতিরিক্ত দুধ-চা ও প্রক্রিয়াজাত মিষ্টি কমানো, দিনে ৩০ মিনিট হাঁটা বা শরীরচর্চা এবং প্রতি ৩০ মিনিট স্ক্রিন টাইমের পর মেরুদণ্ড সোজা করে স্ট্রেচিং করা অত্যন্ত কার্যকর। এতে রক্তসঞ্চালন বাড়ে ও কোষের ক্ষয় রোধ হয়।",
    qEn: "How can one reduce biological body age naturally?",
    aEn: "You can reduce body age by securing 7-8 hours of quality sleep, drinking 2.5-3 liters of water daily, cutting refined sugar and excess milk tea, exercising 30 minutes daily, and maintaining ergonomic posture to reduce spinal stress.",
  },
  {
    qBn: "অতিরিক্ত দুধ-চা ও চিনি শরীরের বয়সে কী প্রভাব ফেলে?",
    aBn: "অতিরিক্ত চিনি ও কড়া লিকারের দুধ-চা রক্তে সুগার স্পাইক ঘটায় এবং অতিরিক্ত ক্যাফেইনের কারণে পানিশূন্যতা (ডিহাইড্রেশন) তৈরি করে। চিনি শরীরে গ্লাইকেশনের মাধ্যমে ত্বকের কোলাজেন নষ্ট করে এবং দ্রুত বার্ধক্যের লক্ষণ সৃষ্টি করে। এজন্য লাল চা বা গ্রিন টি পরিমিত পরিমাণে পান করা স্বাস্থ্যকর।",
    qEn: "How does excessive sweetened milk tea accelerate biological aging?",
    aEn: "Excessive sweetened milk tea causes rapid blood glucose spikes and caffeine-induced dehydration. High refined sugar intake promotes cellular glycation, degrading skin collagen and contributing to premature metabolic aging.",
  },
  {
    qBn: "রাতে দেরিতে ঘুমালে (রাত ২টা-৩টা) স্বাস্থ্যের কী ক্ষতি হয়?",
    aBn: "রাত জেগে ফোন ব্যবহার মেলাটোনিন হরমোন ক্ষরণে বাধা দেয়, যা শরীরের স্বাভাবিক রোগ প্রতিরোধ ক্ষমতা ও কোষের মেরামত বন্ধ করে দেয়। নিয়মিত রাত জাগলে উচ্চ রক্তচাপ, স্থূলতা, চোখের নিচে ডার্ক সার্কেল ও সারাদিন ব্রেইন ফগ বা ক্লান্তির ঝুঁকি বহুগুণ বেড়ে যায়।",
    qEn: "What are the health risks of chronic late-night sleep patterns?",
    aEn: "Late-night screen exposure disrupts melatonin secretion, impairing cellular repair and immune defense. Chronic nocturnal wakefulness elevates risks of hypertension, obesity, mental fatigue, and premature organ aging.",
  },
  {
    qBn: "বডি বয়স বেশি দেখালে কি চিকিৎসকের পরামর্শ নেওয়া উচিত?",
    aBn: "যদি আপনার শরীরে নিয়মিত ক্লান্তি, সিঁড়ি ভাঙতে হাঁপিয়ে ওঠা, বুকে চাপ বা জয়েন্টে দীর্ঘমেয়াদি ব্যথা থাকে, তবে একজন এমবিবিএস বিশেষজ্ঞ ডাক্তারের কাছে রুটিন হেলথ চেকআপ (সিবিসি, রক্তের শর্করা, লিপিড প্রোফাইল) করানো উচিত। হেলথ ক্লাব মেম্বাররা ফেনী সদরের পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে ১০-৩০% মেম্বার ছাড়ে এসব টেস্ট করাতে পারেন।",
    qEn: "Should one consult a doctor if experiencing premature body aging symptoms?",
    aEn: "Yes, persistent fatigue, exertional shortness of breath, or joint stiffness warrants routine diagnostic screening (CBC, fasting glucose, lipid profile) under a qualified physician. Health Club members receive 10-30% member discount at partner diagnostic centers in Feni Sadar.",
  },
];

export function generateBodyAgeJsonLd() {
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
          name: "লাইফস্টাইল বডি বয়স ক্যালকুলেটর",
          item: `${SITE_URL}/health-tools/body-age-calculator`,
        },
      ],
    },
    enrichBilingualWebApp(
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "লাইফস্টাইল বডি বয়স ক্যালকুলেটর ও হেলথ কুইজ (Health Club Feni Body Age Calculator)",
        url: `${SITE_URL}/health-tools/body-age-calculator`,
        applicationCategory: "HealthApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "BDT",
          availability: "https://schema.org/InStock",
          name: "ফ্রি লাইফস্টাইল বডি বয়স ও শেয়ার কার্ড টুল",
        },
        description:
          "দৈনন্দিন পানি পান, ঘুম, চা-ক্যাফেইন ও স্ক্রিন টাইমের অভ্যাসের ভিত্তিতে আসল বয়স বনাম শরীরের বয়স নির্ণয় এবং সোশ্যাল শেয়ার কার্ড জেনারেটর টুল।",
        provider: {
          "@type": "Organization",
          name: "হেলথ ক্লাব এডিটোরিয়াল টিম",
          alternateName: "Health Club Editorial Team",
          url: `${SITE_URL}/about-us`,
        },
        featureList: [
          "আসল বয়স বনাম অভ্যাস অনুযায়ী বডি বয়সের পার্থক্য নির্ণয়",
          "৭টি বাস্তব ও মজার প্রশ্নের মাধ্যমে লাইফস্টাইল বিশ্লেষণ",
          "ইনস্টাগ্রাম ও ফেসবুক স্টোরি ফ্রেন্ডলি হাই-রেজ্যুলেশন ইমেজ কার্ড ডাউনলোড",
          "ক্যাকটাস, প্যাঁচা ও চাখোর রোবট সহ ইউনিক লাইফস্টাইল অবতার",
          "সরাসরি বন্ধুদের সাথে চ্যালেঞ্জ শেয়ার করার সুবিধা",
        ],
      },
      "Free Biological & Lifestyle Body Age Calculator",
      "Estimate your biological body age versus chronological age using daily hydration, sleep, caffeine, physical activity, and screen-time habits."
    ),
    buildBilingualToolFaqsJsonLd(BODY_AGE_FAQS),
  ];
}

