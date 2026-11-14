import type { Metadata } from "next";
import Link from "next/link";
import { Heart, ShieldCheck, Stethoscope, ArrowRight, HelpCircle, Calendar } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import OvulationCalculator from "@/components/tools/OvulationCalculator";
import { HealthToolsNavGrid } from "../components/HealthToolsNavGrid";
import { HealthToolsTabNav } from "../components/HealthToolsTabNav";
import {
  generateOvulationJsonLd,
  OVULATION_FAQS,
} from "./ovulationSeo";
import { CYCLE_LENGTH_REFERENCE_TABLE } from "@/data/ovulationCalculatorData";
import { toBanglaNums } from "@/lib/utils";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "ওভুলেশন ক্যালকুলেটর ও উর্বর দিন ২০২৬ | Ovulation Calculator Bangladesh [গর্ভধারণের সেরা সময়]",
  description:
    "ওভুলেশন ক্যালকুলেটর (Ovulation Calculator Bangladesh): পিরিয়ড সাইকেল অনুযায়ী গর্ভধারণের সবচেয়ে উপযুক্ত উর্বর দিন ও ওভুলেশন ডেট ফ্রিতে হিসাব করুন।",
  alternates: {
    canonical: `${SITE_URL}/health-tools/ovulation-calculator`,
  },
  openGraph: {
    title: "ওভুলেশন ক্যালকুলেটর ও উর্বর দিন ২০২৬ | Ovulation Calculator Bangladesh - হেলথ ক্লাব",
    description:
      "ওভুলেশন ক্যালকুলেটর (Ovulation Calculator Bangladesh): পিরিয়ড সাইকেল অনুযায়ী গর্ভধারণের সবচেয়ে উপযুক্ত উর্বর দিন ও ওভুলেশন ডেট ফ্রিতে হিসাব করুন।",
    url: `${SITE_URL}/health-tools/ovulation-calculator`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "ওভুলেশন ক্যালকুলেটর ও উর্বর দিন ২০২৬ | Ovulation Calculator Bangladesh - হেলথ ক্লাব",
    description:
      "ওভুলেশন ক্যালকুলেটর (Ovulation Calculator Bangladesh): পিরিয়ড সাইকেল অনুযায়ী গর্ভধারণের সবচেয়ে উপযুক্ত উর্বর দিন ও ওভুলেশন ডেট ফ্রিতে হিসাব করুন।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "ovulation calculator bangla",
    "fertile days calculator bangladesh",
    "ওভুলেশন ক্যালকুলেটর বাংলা",
    "গর্ভধারণের উপযুক্ত দিন",
    "ডিম্বস্ফোটন হিসাব ২০২৬",
    "উর্বর সময়সীমা নির্ণয়",
    "গাইনি ডাক্তার ফেনী",
    "ফলিকুলার স্টাডি টেস্ট ফেনী",
  ],
};

export default function OvulationCalculatorPage() {
  const jsonLdData = generateOvulationJsonLd();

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
              { label: "ওভুলেশন ও উর্বর দিন ক্যালকুলেটর" },
            ]}
          />
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-rose-500/10 via-pink-500/5 to-background dark:from-rose-950/20 dark:via-pink-950/10 dark:to-background py-8 sm:py-14 border-b border-border/60">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-[11px] sm:text-xs font-bold">
            <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
            <span>প্রজনন ও ফার্টিলিটি কেয়ার টুল</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-secondary dark:text-white tracking-tight">
            ওভুলেশন ক্যালকুলেটর ও উর্বর দিন ২০২৬{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-rose-600 dark:text-rose-400 font-bold mt-1">
              (Ovulation & Fertile Days Calculator in Bangladesh)
            </span>
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
            আপনার শেষ মাসিকের তারিখ ও গড় পিরিয়ড সাইকেল দিয়ে ডিম্বস্ফোটনের নিখুঁত দিন এবং গর্ভধারণের সর্বোচ্চ সম্ভাবনাময় ৬ দিনের ফার্টিল উইন্ডো ফ্রিতে হিসাব করুন।
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12">
        {/* Sticky Tab Navigator */}
        <HealthToolsTabNav activeTool="ovulation" />

        {/* Interactive Calculator */}
        <section className="max-w-4xl mx-auto">
          <OvulationCalculator />
        </section>

        {/* GEO BLUF Direct Answer Capsule */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-card border border-border/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            <span>মেডিকেল ওভারভিউ ও বৈজ্ঞানিক পদ্ধতি (BLUF)</span>
          </div>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-secondary dark:text-white">
            ওভুলেশন (Ovulation) ও গর্ভধারণের উর্বর দিন কীভাবে নির্ণয় করা হয়?
          </h2>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            আন্তর্জাতিক স্ত্রীরোগ ও প্রসূতিবিজ্ঞান নির্দেশিকা অনুসারে, স্বাভাবিক মাসিক চক্রের পরবর্তী পিরিয়ড শুরু হওয়ার ঠিক <strong>১৪ দিন আগে</strong> ওভুলেশন বা ডিম্বস্ফোটন ঘটে। উদাহরণস্বরূপ, ২৮ দিনের স্বাভাবিক সাইকেলে ১৪তম দিনে এবং ৩০ দিনের সাইকেলে ১৬তম দিনে ওভুলেশন হয়। পুরুষের শুক্রাণু জরায়ুতে সর্বোচ্চ ৫ দিন জীবিত থাকায় ডিম্বস্ফোটনের ৫ দিন আগে থেকে ওভুলেশনের দিন পর্যন্ত মোট ৬ দিনের এই <strong>ফার্টিল উইন্ডো (Fertile Window)</strong>-তে সহবাস করলে গর্ভধারণের সম্ভাবনা সর্বোচ্চ ৯৫% থাকে।
          </p>
        </section>

        {/* Cycle Length Reference Table */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
              <Calendar className="h-3.5 w-3.5" />
              <span>মাসিক চক্রভিত্তিক রেঞ্জ চার্ট</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              মাসিক চক্রের দৈর্ঘ্য অনুযায়ী ওভুলেশন ও উর্বর দিনের তালিকা
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              আপনার মাসিক চক্রের দিন সংখ্যা অনুযায়ী ডিম্বস্ফোটন ও গর্ভধারণের সবচেয়ে অনুকূল দিনগুলো নিচে দেওয়া হলো:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-muted/70 text-secondary dark:text-white font-bold border-b border-border/60">
                <tr>
                  <th className="py-3 px-4">সাইকেল দৈর্ঘ্য</th>
                  <th className="py-3 px-4">ডিম্বস্ফোটনের দিন</th>
                  <th className="py-3 px-4">সর্বোচ্চ উর্বর সময়সীমা</th>
                  <th className="py-3 px-4">চক্রের ধরন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-muted-foreground">
                {CYCLE_LENGTH_REFERENCE_TABLE.map((item, idx) => (
                  <tr key={idx} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-secondary dark:text-white">
                      {toBanglaNums(item.cycleLength)} দিন
                    </td>
                    <td className="py-3.5 px-4 font-medium text-rose-600 dark:text-rose-400">
                      চক্রের {toBanglaNums(item.ovulationDay)}তম দিন
                    </td>
                    <td className="py-3.5 px-4">{item.fertileRangeBn}</td>
                    <td className="py-3.5 px-4 text-xs">{item.descriptionBn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Doctor Consultation CTA */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-rose-500/10 via-pink-500/5 to-card border border-rose-500/20 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-4 text-center sm:text-left">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Stethoscope className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white">
                গর্ভধারণ পরিকল্পনা বা অনিয়মিত পিরিয়ডে গাইনি পরামর্শ চান?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                ফেনী সদরের বিএমডিসি নিবন্ধিত শীর্ষ গাইনি ও বন্ধ্যাত্ব বিশেষজ্ঞদের সিরিয়াল বুকিং করুন। হেলথ ক্লাবের মেম্বার কার্ডে ফলিকুলার স্টাডি ও হরমোন টেস্টে ১০-৩০% নিশ্চিত ছাড় উপভোগ করুন।
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/consultants/department/gynecology"
            className={buttonVariants({
              size: "lg",
              className: "shrink-0 w-full sm:w-auto font-bold h-11 text-sm bg-rose-600 hover:bg-rose-700 text-white shadow-md",
            })}
          >
            <span>গাইনি ডাক্তারদের তালিকা</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>

        {/* Frequently Asked Questions */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>সাধারণ জিজ্ঞাসা ও উত্তর</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              ওভুলেশন ও গর্ভধারণ নিয়ে সচরাচর প্রশ্নসমূহ
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {OVULATION_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-card border border-border/60 space-y-2 hover:border-rose-500/30 transition-colors"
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
          <HealthToolsNavGrid currentSlug="ovulation-calculator" />
        </div>
      </div>
    </div>
  );
}
