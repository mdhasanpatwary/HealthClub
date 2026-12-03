import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Activity, ShieldCheck, Stethoscope, ArrowRight, Share2, Award } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import BodyAgeCalculator from "@/components/tools/BodyAgeCalculator";
import { HealthToolsNavGrid } from "../components/HealthToolsNavGrid";
import { HealthToolsTabNav } from "../components/HealthToolsTabNav";
import { HealthToolFaqSection } from "../components/HealthToolFaqSection";
import {
  generateBodyAgeJsonLd,
  BODY_AGE_FAQS,
} from "./bodyAgeSeo";

export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "বডি বয়স ক্যালকুলেটর | Body Age Calculator Feni",
  description:
    "বডি বয়স ক্যালকুলেটর (Lifestyle Body Age Quiz): আপনার আসল বয়স বনাম অভ্যাসের শরীরের বয়স জেনে নিন। ১ মিনিটের মজার টেস্ট দিয়ে ফটো কার্ড ডাউনলোড করে বন্ধুদের সাথে শেয়ার করুন।",
  alternates: buildCanonicalAlternates(`${SITE_URL}/health-tools/body-age-calculator`, {
    bnUrl: `${SITE_URL}/health-tools/body-age-calculator`,
    enUrl: `${SITE_URL}/en/health-tools/body-age-calculator`,
  }),
  openGraph: {
    title: "বডি বয়স ক্যালকুলেটর | Body Age Calculator Feni",
    description:
      "বডি বয়স ক্যালকুলেটর (Lifestyle Body Age Quiz): আপনার আসল বয়স বনাম অভ্যাসের শরীরের বয়স জেনে নিন। ১ মিনিটের মজার টেস্ট দিয়ে ফটো কার্ড সেভ করুন।",
    url: `${SITE_URL}/health-tools/body-age-calculator`,
    siteName: "হেলথ ক্লাব ফেনী (Health Club Feni)",
    type: "website",
    locale: "bn_BD",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "বডি বয়স ক্যালকুলেটর | Body Age Calculator Feni",
    description:
      "বডি বয়স ক্যালকুলেটর (Lifestyle Body Age Quiz): আপনার আসল বয়স বনাম অভ্যাসের শরীরের বয়স জেনে নিন। ১ মিনিটের মজার টেস্ট দিয়ে ফটো কার্ড সেভ করুন।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  keywords: [
    "body age calculator feni",
    "lifestyle age test bangladesh",
    "শরীরের বয়স ক্যালকুলেটর",
    "লাইফস্টাইল কুইজ",
    "biological age vs real age",
    "স্বাস্থ্য টেস্ট ও ফটো কার্ড",
    "Health Club Feni lifestyle wrapped",
    "হেলথ ক্লাব ফেনী",
  ],
};

export default function BodyAgeCalculatorPage() {
  const jsonLdData = generateBodyAgeJsonLd();

  return (
    <div className="bg-background min-h-screen">
      <JsonLd data={jsonLdData} />

      {/* Breadcrumbs */}
      <div className="border-b border-border/40 bg-muted/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <Breadcrumbs
            items={[
              { label: "হোম", href: "/" },
              { label: "স্বাস্থ্য ক্যালকুলেটর", href: "/health-tools" },
              { label: "লাইফস্টাইল বডি বয়স ক্যালকুলেটর" },
            ]}
          />
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-background dark:from-emerald-950/20 dark:via-teal-950/10 dark:to-background py-8 sm:py-14 border-b border-border/60">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] sm:text-xs font-bold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>লাইফস্টাইল ও ফটো কার্ড টেস্ট</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-secondary dark:text-white tracking-tight">
            লাইফস্টাইল বডি বয়স ক্যালকুলেটর{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-emerald-600 dark:text-emerald-400 font-bold mt-1">
              (Lifestyle Body Age & Biological Health Meter Feni)
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-xs sm:text-base text-muted-foreground leading-relaxed px-2">
            আপনার এনআইডিতে বয়স যাই হোক না কেন, দৈনন্দিন পানি খাওয়া, ঘুম, চা আর বসার ভঙ্গি অনুযায়ী আপনার শরীরের ভেতরের আসল বয়স কত? ১ মিনিটের এই রিলেটেবল কুইজে জেনে নিন আর নিজের পার্সোনালাইজড ফটো কার্ড ডাউনলোড করে বন্ধুদের সাথে শেয়ার করুন!
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs text-muted-foreground pt-1">
            <span className="inline-flex items-center gap-1 bg-background/80 px-2.5 py-1 rounded-md border border-border/50">
              <Activity className="h-3.5 w-3.5 text-emerald-500" />
              ৭টি বাস্তব প্রশ্ন
            </span>
            <span className="inline-flex items-center gap-1 bg-background/80 px-2.5 py-1 rounded-md border border-border/50">
              <Share2 className="h-3.5 w-3.5 text-blue-500" />
              ডাউনলোডযোগ্য ফটো কার্ড
            </span>
            <span className="inline-flex items-center gap-1 bg-background/80 px-2.5 py-1 rounded-md border border-border/50">
              <Award className="h-3.5 w-3.5 text-amber-500" />
              ইউনিক অবতার ব্যাজ
            </span>
          </div>
        </div>
      </div>

      {/* Main Tool Content Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-12">
        {/* Sticky Tab Navigator */}
        <HealthToolsTabNav activeTool="body-age" />

        {/* Interactive Client Calculator Component */}
        <div id="calculator-section">
          <BodyAgeCalculator />
        </div>

        {/* Informational & Educational GEO Direct Answer Section */}
        <section className="prose dark:prose-invert max-w-4xl mx-auto space-y-8 text-foreground">
          <div className="p-6 rounded-2xl bg-card border border-border/70 space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
              আসল বয়স বনাম বডি বয়স: বিজ্ঞান কী বলে?
            </h2>
            <div className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>
                <strong>সরাসরি উত্তর:</strong> ক্রোনোলজিক্যাল বয়স হলো আপনার জন্মের ক্যালেন্ডার বছর, আর বায়োলজিক্যাল বা বডি বয়স হলো আপনার কোষ, অঙ্গপ্রত্যঙ্গ ও বিপাকীয় স্বাস্থ্যের কর্মক্ষমতার বয়স। গবেষণায় দেখা যায়, দীর্ঘমেয়াদি রাত জাগা, পানিশূন্যতা ও কায়িক পরিশ্রমের অভাব অল্প বয়সেই মানুষের হৃদযন্ত্র, ফুসফুস ও জয়েন্টে বার্ধক্যের ছাপ ফেলতে পারে।
              </p>
            </div>
          </div>

          {/* Habit Comparison Table */}
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              দৈনন্দিন অভ্যাসের স্বাস্থ্য প্রভাব চার্ট
            </h3>
            <div className="overflow-x-auto rounded-xl border border-border/70">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead className="bg-muted/70 text-foreground font-bold">
                  <tr>
                    <th className="p-3 border-b border-border/70">অভ্যাস (Habit)</th>
                    <th className="p-3 border-b border-border/70">শরীরে প্রভাব (Effect)</th>
                    <th className="p-3 border-b border-border/70">বডি বয়সের পরিবর্তন</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50 text-muted-foreground">
                  <tr>
                    <td className="p-3 font-semibold text-foreground">দিনে ২-৩ লিটার পানি পান</td>
                    <td className="p-3">ত্বক সতেজ থাকে ও মেটাবলিজম বৃদ্ধি পায়</td>
                    <td className="p-3 text-emerald-600 dark:text-emerald-400 font-bold">-২ বছর তরুণ</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-foreground">রাত ৩টায় ঘুমানো (ডিজিটাল প্যাঁচা)</td>
                    <td className="p-3">কোষ মেরামতে ব্যাঘাত ও মানসিক ক্লান্তি</td>
                    <td className="p-3 text-rose-600 dark:text-rose-400 font-bold">+৪ বছর বার্ধক্য</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-foreground">দিনে ৪+ কাপ অতিরিক্ত দুধ-চা</td>
                    <td className="p-3">রক্তে সুগার বৃদ্ধি ও ডিহাইড্রেশন</td>
                    <td className="p-3 text-rose-600 dark:text-rose-400 font-bold">+৩ বছর বার্ধক্য</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-foreground">প্রতিদিন ৩০ মিনিট হাঁটা</td>
                    <td className="p-3">হার্ট ও ফুসফুসের ক্ষমতা বৃদ্ধি</td>
                    <td className="p-3 text-emerald-600 dark:text-emerald-400 font-bold">-৩ বছর তরুণ</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-foreground">চিংড়ির মতো কুঁজো হয়ে বসা</td>
                    <td className="p-3">ঘাড় ও কোমরের স্পাইনাল ডিস্কের ক্ষতি</td>
                    <td className="p-3 text-rose-600 dark:text-rose-400 font-bold">+৩ বছর বার্ধক্য</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Member Benefit Callout */}
          <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/20 space-y-3">
            <h3 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              ফেনীতে স্বাস্থ্য পরীক্ষা ও হেলথ ক্লাব মেম্বার সুবিধা
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              যদি আপনার শরীর ক্লান্ত থাকে বা স্বাস্থ্য পরীক্ষা করাতে চান, হেলথ ক্লাবের মাধ্যমে ফেনী সদরের শীর্ষ বিশেষজ্ঞ চিকিৎসকদের চেম্বারে সিরিয়াল নিন। পার্টনার ডায়াগনস্টিক সেন্টারে রক্তের সব ধরনের রুটিন পরীক্ষায় পান <strong>১০-৩০% মেম্বার ছাড়</strong>।
            </p>
            <div className="pt-1">
              <Link
                prefetch={false}
                href="/membership"
                className={buttonVariants({ variant: "default", size: "sm" })}
              >
                মেম্বারশিপ প্যাকেজ দেখুন
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Bilingual Clinical Guide & FAQs */}
        <div className="pt-4 border-t border-border/60">
          <HealthToolFaqSection
            headingBn="সচরাচর জিজ্ঞাসিত প্রশ্নাবলি (FAQ)"
            headingEn="Biological Body Age Assessment — Quick Guide & FAQs"
            englishGuideTitle="English Lifestyle Guide: How Body Age Is Estimated"
            englishGuideSummary="Biological or lifestyle body age compares your daily hydration, restorative sleep duration, screen exposure, physical activity, and caffeine balance against age-matched wellness benchmarks. Improving sleep consistency, cutting late-night screens, and exercising 150 minutes weekly can measurably lower metabolic strain."
            faqs={BODY_AGE_FAQS}
            accentTextClass="text-emerald-600 dark:text-emerald-400"
            hoverBorderClass="hover:border-emerald-500/30"
          />
        </div>

        {/* Editorial Attribution Standard */}
        <div className="max-w-4xl mx-auto pt-6 border-t border-border/40 text-center text-xs text-muted-foreground space-y-1">
          <p>
            মেডিকেল তথ্য পর্যালোচনা করেছেন:{" "}
            <Link
              prefetch={false}
              href="/about-us"
              className="font-bold text-foreground hover:text-primary transition-colors"
            >
              হেলথ ক্লাব এডিটোরিয়াল টিম (Health Club Editorial Team)
            </Link>
          </p>
          <p>সর্বশেষ তথ্য হালনাগাদ: ২০২৬</p>
        </div>

        {/* Navigation Grid to other tools */}
        <div className="pt-8 border-t border-border/60 space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-xl font-bold text-foreground">
              অন্যান্য প্রয়োজনীয় স্বাস্থ্য ক্যালকুলেটর
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              আপনার ও পরিবারের নিয়মিত স্বাস্থ্য পর্যবেক্ষণে ফ্রি ডিজিটাল টুলস ব্যবহার করুন।
            </p>
          </div>
          <HealthToolsNavGrid />
        </div>
      </div>
    </div>
  );
}
