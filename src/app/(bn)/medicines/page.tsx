import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { getAllMedicines } from "@/dal/medicineQueries";
import { MedicineDirectoryClient } from "./components/MedicineDirectoryClient";
import { PediatricDoseCalculator } from "./components/PediatricDoseCalculator";
import { MedicineSafeUsageRules } from "./components/MedicineSafeUsageRules";
import { MedicineHomeBoxGuide } from "./components/MedicineHomeBoxGuide";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { Pill, ShieldAlert, BookOpen, ChevronRight, HelpCircle, Sparkles, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG

export async function generateMetadata() {
  const ogTitle = "ওষুধের নাম, ডোজ ও নিয়ম ২০২৬ | Medicine Guide BD";
  const ogDesc = "ওষুধ গাইড (Medicine Guide Bangladesh): নাপা এক্সট্রা, সারজেল ২০, মোনাস ১০, ফিলওয়েল গোল্ড ও প্রয়োজনীয় ওষুধের সঠিক ডোজ, খাবার নিয়ম ও সতর্কতা। ফার্মেসিতে পান ১০-৩০% মেম্বার ছাড়।";

  return {
    title: ogTitle,
    description: ogDesc,
    alternates: buildCanonicalAlternates(`${SITE_URL}/medicines`, {
      bnUrl: `${SITE_URL}/medicines`,
      enUrl: `${SITE_URL}/en/medicines`,
    }),
    openGraph: {
      title: ogTitle,
      description: ogDesc,
      url: `${SITE_URL}/medicines`,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDesc,
      images: DEFAULT_TWITTER_IMAGES,
    },
    keywords: [
      "Medicine guide bangla",
      "ওষুধের নাম ও কাজ",
      "napa extra keno khay",
      "sergel 20 khabar niyam",
      "monas 10 side effects bangla",
      "filwel gold koto din khaben",
      "fexo 120 uses in bangla",
      "alatrol tablet kaj ki",
      "azithromycin 500 niyam",
      "Bangladesh medicine dosage rules",
      "OTC medicine BD",
    ],
  };
}

const MEDICINE_HUB_FAQS = [
  {
    questionBn: "ডাক্তারের পরামর্শ ছাড়া ফার্মেসি থেকে নিজে নিজে ওষুধ কেনা কতটা বিপজ্জনক?",
    answerBn:
      "বাংলাদেশে প্রেসক্রিপশন ছাড়া যেকোনো ওষুধ কেনা সহজ হলেও অ্যান্টিবায়োটিক, ব্যথানাশক বা স্টেরয়েড নিজে নিজে খাওয়া অত্যন্ত বিপজ্জনক। এতে লিভার-কিডনির স্থায়ী ক্ষতি, পেটে রক্তক্ষরণ এবং অ্যান্টিবায়োটিক রেজিস্ট্যান্স তৈরি হয়। শুধুমাত্র প্যারাসিটামল বা খাবার স্যালাইনের মতো ওটিসি ওষুধ প্রাথমিক লক্ষণের জন্য স্বল্পমেয়াদে চিকিৎসকের পরামর্শ ছাড়া গ্রহণ করা যেতে পারে।",
  },
  {
    questionBn: "ওষুধের ব্র্যান্ড নাম এবং জেনেরিক নামের মধ্যে পার্থক্য কী?",
    answerBn:
      "জেনেরিক হলো ওষুধের মূল কার্যকরী রাসায়নিক উপাদান (যেমন: Paracetamol), আর ব্র্যান্ড হলো ফার্মাসিউটিক্যাল কোম্পানি কর্তৃক দেওয়া বাজারজাত নাম (যেমন: Napa, Ace)। বিভিন্ন কোম্পানির ব্র্যান্ড নাম ও দাম ভিন্ন হলেও মূল জেনেরিক উপাদান এবং তাদের চিকিৎসাগত কার্যকারিতা অভিন্ন থাকে।",
  },
  {
    questionBn: "গর্ভাবস্থায় যেকোনো ওষুধ খাওয়ার পূর্বে কেন সতর্কতা জরুরি?",
    answerBn:
      "গর্ভাবস্থায় অনেক সাধারণ ওষুধ প্লাসেন্টা ভেদ করে ভ্রূণের রক্তে প্রবেশ করতে পারে, যা গর্ভস্থ শিশুর অঙ্গ গঠনে জন্মগত ত্রুটি (Teratogenicity) সৃষ্টি করতে পারে। তাই এফডিএ ক্যাটাগরি B বা চিকিৎসকের সরাসরি লিখিত অনুমোদন ছাড়া গর্ভবতী নারীদের কোনো ওষুধ খাওয়া একেবারেই উচিত নয়।",
  },
  {
    questionBn: "অ্যান্টিবায়োটিক কোর্স মাঝপথে বন্ধ করলে কী মারাত্মক ক্ষতি হয়?",
    answerBn:
      "২-৩ দিন ওষুধ খাওয়ার পর উপসর্গ কমে গেলেও শরীরে লুকিয়ে থাকা শক্তিশালী ব্যাকটেরিয়াগুলো সম্পূর্ণ ধ্বংস হয় না। কোর্স অসম্পূর্ণ রাখলে সেই ব্যাকটেরিয়াগুলো ওষুধ প্রতিরোধী (Antibiotic Resistant) হয়ে ওঠে; যার ফলে পরবর্তীতে ওই অ্যান্টিবায়োটিক আর কোনো কাজ করে না।",
  },
];

const HIGH_SEARCH_TOPICS = [
  {
    categoryTitle: "ব্যথানাশক ও জ্বর",
    items: [
      { nameBn: "নাপা ও এইস (Paracetamol)", slug: "paracetamol", query: "জ্বর ও ডেঙ্গুতে নিরাপদ" },
      { nameBn: "নাপা এক্সট্রা ও এইস প্লাস", slug: "paracetamol-caffeine", query: "তীব্র মাথাব্যথা ও মাইগ্রেন" },
      { nameBn: "ফ্লেক্সি ও একলাক (Aceclofenac)", slug: "aceclofenac", query: "বাতব্যথা ও মাংসপেশির টান" },
    ],
  },
  {
    categoryTitle: "গ্যাস, অম্বল ও আলসার",
    items: [
      { nameBn: "সারজেল ও ম্যাক্সপ্রো (Esomeprazole)", slug: "esomeprazole", query: "GERD ও খালি পেটে নিয়ম" },
      { nameBn: "সেক্লো ও লোসেকটিল (Omeprazole)", slug: "omeprazole", query: "আলসার ও বুক জ্বালা" },
      { nameBn: "প্যান্টোনিক্স (Pantoprazole)", slug: "pantoprazole", query: "ব্যথানাশকের সাথে সুরক্ষা" },
    ],
  },
  {
    categoryTitle: "অ্যালার্জি, হাঁচি ও চুলকানি",
    items: [
      { nameBn: "আলাট্রল ও সেট্রিজ (Cetirizine)", slug: "cetirizine", query: "হাঁচি ও আমবাতে ওটিসি" },
      { nameBn: "ফেক্সো (Fexofenadine 120)", slug: "fexofenadine", query: "নন-সিডেটিভ (ঘুম হয় না)" },
      { nameBn: "বিলাক্সটেন (Bilastine)", slug: "bilastine", query: "খালি পেটে সেবনের নিয়ম" },
    ],
  },
  {
    categoryTitle: "ভিটামিন ও পুষ্টি",
    items: [
      { nameBn: "ফিলওয়েল গোল্ড (A to Z)", slug: "multivitamin-multimineral", query: "ক্লান্তি ও দুর্বলতা রোধ" },
      { nameBn: "ক্যালবো ডি (Calcium + D3)", slug: "calcium-vitamin-d3", query: "হাড় ও দাঁতের সুরক্ষা" },
      { nameBn: "ই-ক্যাপ ৪০০ (Vitamin E)", slug: "vitamin-e", query: "ত্বক, চুল ও পায়ের টান" },
    ],
  },
];

export default async function MedicinesDirectoryPage() {
  const medicines = await getAllMedicines();
  const jsonLdData = [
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
          name: "ওষুধ গাইড",
          item: `${SITE_URL}/medicines`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: "ওষুধের ব্যবহার, সঠিক ডোজ ও পার্শ্বপ্রতিক্রিয়া গাইড | হেলথ ক্লাব",
      url: `${SITE_URL}/medicines`,
      description: "বাংলাদেশে বহুল ব্যবহৃত প্রয়োজনীয় ওষুধসমূহের সঠিক খাবার নিয়ম, বয়স ভিত্তিক ডোজ ও পার্শ্বপ্রতিক্রিয়া নির্দেশিকা।",
      publisher: {
        "@type": "Organization",
        name: "হেলথ ক্লাব এডিটোরিয়াল টিম",
        url: `${SITE_URL}/about-us`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MEDICINE_HUB_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.questionBn,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answerBn,
        },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <JsonLd data={jsonLdData} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
            <Link prefetch={false} href="/" className="hover:text-primary transition-colors">
              হোম
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-slate-900 dark:text-slate-100 font-medium">ওষুধ গাইড</span>
          </nav>
          <InlineLanguageLink href="/en/medicines" targetLocale="en" />
        </div>

        {/* Hero Section */}
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold">
            <Pill className="h-4 w-4" />
            <span>বাংলাদেশ নিত্যপ্রয়োজনীয় ওষুধ ও জেনেরিক লাইব্রেরি</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            ওষুধের সঠিক ব্যবহার, ডোজ ও নির্দেশিকা{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-primary font-bold mt-1">
              (Common Medicine Guide & Dosage in Bangladesh)
            </span>
          </h1>

          {/* GEO BLUF Direct Answer Capsule */}
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5 text-left text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-1.5 shadow-xs">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 text-xs sm:text-sm uppercase tracking-wider text-primary">
              <BookOpen className="h-4 w-4 text-primary shrink-0" />
              <span>নির্ভরযোগ্য মেডিকেল তথ্য নির্দেশনা (BLUF Overview)</span>
            </div>
            <p>
              বাংলাদেশে প্রতিদিন কোটি মানুষ জ্বর, গ্যাস্ট্রিক, শ্বাসকষ্ট ও এলার্জির জন্য বিভিন্ন ওষুধ সেবন করেন। যেকোনো ওষুধের সর্বোচ্চ সুফল পেতে এর সঠিক ডোজ, খাবারের আগে বা পরে খাওয়ার নিয়ম এবং সম্ভাব্য পার্শ্বপ্রতিক্রিয়া জানা অত্যন্ত জরুরি। নিচে বাংলাদেশে সর্বাধিক প্রচলিত ৫০+ নিত্যপ্রয়োজনীয় ওষুধের চিকিৎসাগতভাবে যাচাইকৃত পূর্ণাঙ্গ নির্দেশিকা দেওয়া হলো।
            </p>
          </div>
        </header>

        {/* Mandatory Medical Safety Alert Banner */}
        <div className="rounded-2xl border-2 border-red-500/40 bg-gradient-to-r from-red-500/10 via-amber-500/10 to-red-500/5 p-5 shadow-xs">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-red-500/20 p-2.5 text-red-600 dark:text-red-400 shrink-0">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div className="space-y-1.5 flex-1">
              <h2 className="font-heading text-lg font-bold text-red-700 dark:text-red-400">
                জরুরি স্বাস্থ্য সতর্কতা: প্রেসক্রিপশন ছাড়া ওষুধ নয়
              </h2>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                ডাক্তারের পরামর্শ ছাড়া কোনো অ্যান্টিবায়োটিক বা প্রেসক্রিপশন ওষুধ সেবন করবেন না। এখানে প্রদত্ত তথ্য কেবল সাধারণ স্বাস্থ্য সচেতনতা ও সঠিক নিয়মে সেবনের নির্দেশিকা হিসেবে তৈরি করা হয়েছে; এটি কোনোভাবেই চিকিৎসকের সরাসরি প্রেসক্রিপশন বা বিকল্প নয়।
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                বিশেষজ্ঞ চিকিৎসকের পরামর্শ ও চেম্বার শিডিউল জানতে আমাদের{" "}
                <Link prefetch={false} href="/consultants" className="text-primary font-bold underline">
                  কনসালট্যান্ট ডিরেক্টরি
                </Link>{" "}
                দেখুন। হেলথ ক্লাব মেম্বারশিপে নির্ধারিত পার্টনার ল্যাবে পাচ্ছেন <strong>১০-৩০% মেম্বার ছাড়</strong>।
              </p>
            </div>
          </div>
        </div>

        {/* Top High-Search Quick Hub */}
        <section aria-label="টপ সার্চ নিত্যপ্রয়োজনীয় ওষুধ" className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              টপ সার্চ নিত্যপ্রয়োজনীয় ওষুধ ও ডোজ গাইড
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HIGH_SEARCH_TOPICS.map((topic, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                    {topic.categoryTitle}
                  </h3>
                  <Badge variant="outline" className="text-[10px] px-2 py-0 border-primary/30 text-primary">
                    পপুলার
                  </Badge>
                </div>
                <div className="space-y-2">
                  {topic.items.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/medicines/${item.slug}`}
                      prefetch={false}
                      className="block p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors group"
                    >
                      <div className="flex items-start gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-primary">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{item.nameBn}</span>
                      </div>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 pl-5 block">
                        {item.query}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Search & Directory Grid */}
        <section aria-label="ওষুধ তালিকা ও অনুসন্ধান">
          <MedicineDirectoryClient initialMedicines={medicines} />
        </section>

        {/* Interactive Pediatric Dose Calculator Widget */}
        <section aria-label="শিশুর প্যারাসিটামল সিরাপ ডোজ ক্যালকুলেটর">
          <PediatricDoseCalculator />
        </section>

        {/* Golden Rules of Safe Medication */}
        <MedicineSafeUsageRules />

        {/* Essential Home Medicine Box Guide */}
        <MedicineHomeBoxGuide />

        {/* High-Viewability Sponsored Banner Unit */}
        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Frequent Asked Questions Section (AEO / FAQPage) */}
        <section className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase">
              <HelpCircle className="h-4 w-4" />
              <span>ওষুধ সংক্রান্ত প্রশ্নোত্তর</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
              ওষুধ সেবন নিয়ে সাধারণ মানুষের জিজ্ঞাসিত প্রশ্নাবলী (FAQ)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
            {MEDICINE_HUB_FAQS.map((faq, idx) => (
              <Card key={idx} className="border border-slate-200 dark:border-slate-800 bg-card">
                <CardContent className="p-5 space-y-2">
                  <h3 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100 flex items-start gap-2">
                    <span className="text-primary font-bold text-lg leading-none shrink-0">Q.</span>
                    <span>{faq.questionBn}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-5">
                    {faq.answerBn}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Editorial Policy & Attribution - Strict Health Club Editorial Team */}
        <footer className="text-center text-xs text-slate-500 dark:text-slate-400 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-1">
          <p>
            মেডিকেল তথ্য পর্যালোচনা করেছেন: <strong className="text-slate-700 dark:text-slate-300">হেলথ ক্লাব এডিটোরিয়াল টিম</strong>
          </p>
          <p>
            তথ্যের উৎস: DGHS বাংলাদেশ, ব্রিটিশ ন্যাশনাল ফর্মুলারি (BNF) ও বিশ্ব স্বাস্থ্য সংস্থা (WHO) গাইডলাইনস।
          </p>
        </footer>
      </div>
    </div>
  );
}
