import type { Metadata } from "next";
import Link from "next/link";
import { Baby, ShieldCheck, Stethoscope, ArrowRight, HelpCircle, BookOpen } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { PregnancyCalculator } from "../components/PregnancyCalculator";
import { HealthToolsNavGrid } from "../components/HealthToolsNavGrid";
import { HealthToolsTabNav } from "../components/HealthToolsTabNav";
import {
  generatePregnancyJsonLd,
  PREGNANCY_FAQS,
} from "./pregnancySeo";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "গর্ভকালীন ডেলিভারি ডেট ক্যালকুলেটর ২০২৬ | Pregnancy Due Date Calculator [EDD ও সপ্তাহ]",
  description:
    "প্রেগন্যান্সি ক্যালকুলেটর (Pregnancy Due Date Calculator): শেষ মাসিকের তারিখ দিয়ে প্রসবের সম্ভাব্য তারিখ (EDD) ও গর্ভকালীন সপ্তাহ হিসাবের নির্ভুল গাইড।",
  alternates: {
    canonical: `${SITE_URL}/health-tools/pregnancy-calculator`,
  },
  openGraph: {
    title: "গর্ভকালীন ডেলিভারি ডেট ক্যালকুলেটর ২০২৬ | Pregnancy Due Date Calculator - হেলথ ক্লাব",
    description:
      "প্রেগন্যান্সি ক্যালকুলেটর (Pregnancy Due Date Calculator): শেষ মাসিকের তারিখ দিয়ে প্রসবের সম্ভাব্য তারিখ (EDD) ও গর্ভকালীন সপ্তাহ হিসাবের নির্ভুল গাইড।",
    url: `${SITE_URL}/health-tools/pregnancy-calculator`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "গর্ভকালীন ডেলিভারি ডেট ক্যালকুলেটর ২০২৬ | Pregnancy Due Date Calculator - হেলথ ক্লাব",
    description:
      "প্রেগন্যান্সি ক্যালকুলেটর (Pregnancy Due Date Calculator): শেষ মাসিকের তারিখ দিয়ে প্রসবের সম্ভাব্য তারিখ (EDD) ও গর্ভকালীন সপ্তাহ হিসাবের নির্ভুল গাইড।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "গর্ভকালীন ডেলিভারি ডেট ক্যালকুলেটর",
    "প্রেগন্যান্সি ক্যালকুলেটর বাংলা",
    "সম্ভাব্য প্রসবের তারিখ হিসাব",
    "pregnancy due date calculator bangla",
    "EDD calculator bangla",
    "গর্ভকালীন সপ্তাহ নির্ণয়",
    "আল্ট্রাসাউন্ড দিয়ে প্রসবের তারিখ",
    "গর্ভকালীন ট্রাইমেস্টার হিসাব",
    "গাইনি ডাক্তার ফেনী",
  ],
};

export default function PregnancyCalculatorPage() {
  const jsonLdData = generatePregnancyJsonLd();

  return (
    <div className="bg-background min-h-screen">
      <JsonLd data={jsonLdData} />

      {/* Breadcrumb Navigation */}
      <div className="border-b border-border/40 bg-muted/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <Breadcrumbs
            items={[
              { label: "হোম", href: "/" },
              { label: "স্বাস্থ্য ক্যালকুলেটর", href: "/health-tools" },
              { label: "গর্ভকালীন ডেলিভারি ডেট (EDD) ক্যালকুলেটর" },
            ]}
          />
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-pink-500/10 via-rose-500/5 to-background dark:from-pink-950/20 dark:via-rose-950/10 dark:to-background py-8 sm:py-14 border-b border-border/60">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-600 dark:text-pink-400 text-[11px] sm:text-xs font-bold">
            <Baby className="h-3.5 w-3.5" />
            <span>মাতৃত্ব ও প্রসূতি স্বাস্থ্য টুল</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-secondary dark:text-white tracking-tight">
            গর্ভকালীন ডেলিভারি ডেট (EDD) ক্যালকুলেটর{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-pink-600 dark:text-pink-400 font-bold mt-1">
              (Pregnancy Due Date Calculator in Bangla)
            </span>
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
            আপনার শেষ মাসিকের তারিখ (LMP) অথবা আল্ট্রাসাউন্ড স্ক্যানের তথ্য দিয়ে গর্ভকালীন প্রসবের সম্ভাব্য তারিখ, বর্তমান সপ্তাহ ও গর্ভের শিশুর সাপ্তাহিক বিকাশ জেনে নিন।
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12">
        {/* Sticky Link-Based Tab Navigator */}
        <HealthToolsTabNav activeTool="pregnancy" />

        {/* Interactive Calculator Component */}
        <section className="max-w-4xl mx-auto">
          <PregnancyCalculator />
        </section>

        {/* GEO BLUF Direct Answer Capsule */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-card border border-border/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-pink-600 dark:text-pink-400 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            <span>মেডিকেল ওভারভিউ ও স্পষ্ট হিসাবরীতি (BLUF)</span>
          </div>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-secondary dark:text-white">
            গর্ভকালীন প্রসবের সম্ভাব্য তারিখ (EDD) কীভাবে নির্ণয় করা হয়?
          </h2>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            গর্ভাবস্থায় প্রসবের সম্ভাব্য তারিখ (Estimated Due Date বা EDD) চিকিৎসাবিজ্ঞানের স্বীকৃত <strong>নেগেলস রুল (Naegele&apos;s Rule)</strong> অনুযায়ী শেষ মাসিকের প্রথম দিন (LMP) থেকে ২৮০ দিন বা ৪০ সপ্তাহ হিসাব করে নির্ধারণ করা হয়। আপনার LMP-র সাথে ৭ দিন যোগ করে ৩ মাস বিয়োগ করলে আনুমানিক প্রসবের দিন পাওয়া যায়। যাদের মাসিক অনিয়মিত, তাদের ক্ষেত্রে প্রথম ট্রাইমেস্টারে (৬-১২ সপ্তাহ) আল্ট্রাসাউন্ড ক্রাউন-রাম্প লেন্থ (CRL) পরিমাপের মাধ্যমে সবচেয়ে নিখুঁত ডেলিভারি ডেট জানা যায়।
          </p>
        </section>

        {/* Trimester Reference Table */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              গর্ভকালীন ট্রাইমেস্টার ও উন্নয়ন পর্যায় নির্দেশিকা
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              গর্ভাবস্থার ৪০ সপ্তাহকে ৩টি প্রধান ধাপে ভাগ করা হয়। প্রতিটি ধাপের বৈশিষ্ট্য ও যত্ন নিচে দেওয়া হলো:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-muted/70 text-secondary dark:text-white font-bold border-b border-border/60">
                <tr>
                  <th className="py-3 px-4">ট্রাইমেস্টার</th>
                  <th className="py-3 px-4">সময়কাল</th>
                  <th className="py-3 px-4">ভ্রূণ ও শিশুর প্রধান বিকাশ</th>
                  <th className="py-3 px-4">মায়ের জন্য বিশেষ পরামর্শ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-muted-foreground">
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-secondary dark:text-white">প্রথম ট্রাইমেস্টার</td>
                  <td className="py-3.5 px-4 font-medium text-pink-600 dark:text-pink-400">১ - ১৩ সপ্তাহ</td>
                  <td className="py-3.5 px-4">হৃদস্পন্দন তৈরি, মস্তিষ্ক ও মেরুদণ্ডের স্নায়ুতন্ত্রের প্রাথমিক গঠন।</td>
                  <td className="py-3.5 px-4">ফলিক এসিড গ্রহণ, ভারী কাজ বর্জন ও প্রথম ডেটিং আল্ট্রাসাউন্ড।</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-secondary dark:text-white">দ্বিতীয় ট্রাইমেস্টার</td>
                  <td className="py-3.5 px-4 font-medium text-pink-600 dark:text-pink-400">১৪ - ২৭ সপ্তাহ</td>
                  <td className="py-3.5 px-4">হাড় শক্ত হওয়া, শিশুর নড়াচড়া (কুইকেনিং), শ্রবণশক্তি ও চোখের বিকাশ।</td>
                  <td className="py-3.5 px-4">আয়রন ও ক্যালসিয়াম সেবন, অ্যানোমালি স্ক্যান (১৮-২২ সপ্তাহ) ও সুষম পুষ্টি।</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-secondary dark:text-white">তৃতীয় ট্রাইমেস্টার</td>
                  <td className="py-3.5 px-4 font-medium text-pink-600 dark:text-pink-400">২৮ - ৪০+ সপ্তাহ</td>
                  <td className="py-3.5 px-4">ফুসফুসের পরিপক্বতা, ওজন বৃদ্ধি এবং প্রসবের জন্য মাথা নিচের দিকে অবস্থান।</td>
                  <td className="py-3.5 px-4">প্রসব প্রস্তুতি, শিশুর নড়াচড়া মনিটরিং ও হাসপাতাল নির্বাচন।</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Doctor Consultation CTA */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-pink-500/10 via-rose-500/5 to-card border border-pink-500/20 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-4 text-center sm:text-left">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-pink-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Stethoscope className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white">
                অভিজ্ঞ গাইনি ও প্রসূতি বিশেষজ্ঞ ডাক্তারের পরামর্শ চান?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                ফেনী সদরের শীর্ষ গাইনি বিশেষজ্ঞদের চেম্বার শিডিউল, ওপিডি টিকিট ও হেলথ ক্লাবের মেম্বার কার্ডে প্যাথলজি ও প্রেগন্যান্সি আল্ট্রাসাউন্ড টেস্টে ১০-৩০% নিশ্চিত ছাড় উপভোগ করুন।
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/consultants/department/gynecology"
            className={buttonVariants({
              size: "lg",
              className: "shrink-0 w-full sm:w-auto font-bold h-11 text-sm bg-pink-600 hover:bg-pink-700 text-white shadow-md",
            })}
          >
            <span>গাইনি ডাক্তারদের তালিকা</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>

        {/* Specialized Pregnancy & Maternal Clinical Guides */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-600 dark:text-pink-400 uppercase tracking-wider">
              <BookOpen className="h-3.5 w-3.5" />
              <span>প্রসূতি ও গর্ভকালীন ক্লিনিক্যাল গাইড</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              গর্ভকালীন সুস্থতা ও প্রসব প্রস্তুতির জরুরি নির্দেশিকা
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            <Link
              href="/blog/pregnancy-trimester-care-guide"
              prefetch={false}
              className="p-4 sm:p-5 rounded-2xl bg-card border border-border/60 hover:border-pink-500/40 hover:shadow-md transition-all group flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400">
                  ট্রাইমেস্টার কেয়ার
                </span>
                <h3 className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white group-hover:text-pink-600 transition-colors">
                  গর্ভকালীন তিন ট্রাইমেস্টারের যত্ন ও খাদ্যতালিকা গাইড
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  ১ম, ২য় ও ৩য় ট্রাইমেস্টারে ফলিক অ্যাসিড, ওজিটিটি ডায়াবেটিস টেস্ট, রুটিন চেকআপ ও পুষ্টির পূর্ণাঙ্গ চার্ট।
                </p>
              </div>
              <div className="inline-flex items-center text-xs font-semibold text-pink-600 dark:text-pink-400 group-hover:translate-x-1 transition-transform">
                <span>সম্পূর্ণ গাইড পড়ুন</span>
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </div>
            </Link>

            <Link
              href="/blog/pregnancy-week-by-week-development-guide"
              prefetch={false}
              className="p-4 sm:p-5 rounded-2xl bg-card border border-border/60 hover:border-pink-500/40 hover:shadow-md transition-all group flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400">
                  সাপ্তাহিক বিকাশ
                </span>
                <h3 className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white group-hover:text-pink-600 transition-colors">
                  সপ্তাহভিত্তিক গর্ভকালীন পরিবর্তন ও শিশুর বৃদ্ধি গাইড
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  ১ থেকে ৪০ সপ্তাহের শিশুর অঙ্গ গঠন, কুইকেনিং নড়াচড়া, কিক কাউন্ট কার্ড ও সোনোলজি ক্যালেন্ডার।
                </p>
              </div>
              <div className="inline-flex items-center text-xs font-semibold text-pink-600 dark:text-pink-400 group-hover:translate-x-1 transition-transform">
                <span>সম্পূর্ণ গাইড পড়ুন</span>
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </div>
            </Link>

            <Link
              href="/blog/pregnancy-ultrasonography-4d-anomaly-scan-in-feni"
              prefetch={false}
              className="p-4 sm:p-5 rounded-2xl bg-card border border-border/60 hover:border-pink-500/40 hover:shadow-md transition-all group flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400">
                  সোনোলজি ও ল্যাব
                </span>
                <h3 className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white group-hover:text-pink-600 transition-colors">
                  প্রেগন্যান্সি আল্ট্রাসাউন্ড ও ৪ডি অ্যানোমালি স্ক্যান গাইড
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  ১৮-২২ সপ্তাহের অ্যানোমালি স্ক্যান, ফিটাল কালার ডপলার ও ফেনীর ডায়াগনস্টিকে ১০-৩০% মেম্বার ছাড়।
                </p>
              </div>
              <div className="inline-flex items-center text-xs font-semibold text-pink-600 dark:text-pink-400 group-hover:translate-x-1 transition-transform">
                <span>সম্পূর্ণ গাইড পড়ুন</span>
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </div>
            </Link>

            <Link
              href="/blog/feni-normal-delivery-and-cesarean-cost-guide"
              prefetch={false}
              className="p-4 sm:p-5 rounded-2xl bg-card border border-border/60 hover:border-pink-500/40 hover:shadow-md transition-all group flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-400">
                  প্রসব প্রস্তুতি
                </span>
                <h3 className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white group-hover:text-pink-600 transition-colors">
                  স্বাভাবিক প্রসব বনাম সিজারিয়ান ডেলিভারি ও ক্লিনিক গাইড
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  ফেনী সদর হাসপাতাল ও প্রাইভেট ক্লিনিকের প্যাকেজ খরচ, ব্যথাহীন প্রসব ও এনআইসিইউ ব্যাকআপ।
                </p>
              </div>
              <div className="inline-flex items-center text-xs font-semibold text-pink-600 dark:text-pink-400 group-hover:translate-x-1 transition-transform">
                <span>সম্পূর্ণ গাইড পড়ুন</span>
                <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </div>
            </Link>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-pink-600 dark:text-pink-400 uppercase tracking-wider">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>সাধারণ জিজ্ঞাসা ও উত্তর</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              গর্ভকালীন ডেলিভারি তারিখ নিয়ে সচরাচর প্রশ্নসমূহ
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {PREGNANCY_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-card border border-border/60 space-y-2 hover:border-pink-500/30 transition-colors"
              >
                <h3 className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white">
                  {faq.qBn}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {faq.aBn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-navigation to other health calculators */}
        <div className="max-w-4xl mx-auto">
          <HealthToolsNavGrid currentSlug="pregnancy-calculator" />
        </div>
      </div>
    </div>
  );
}
