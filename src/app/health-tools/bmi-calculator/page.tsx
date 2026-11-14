import type { Metadata } from "next";
import Link from "next/link";
import { Scale, ShieldCheck, Stethoscope, ArrowRight, HelpCircle } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { BmiCalculator } from "../components/BmiCalculator";
import { HealthToolsNavGrid } from "../components/HealthToolsNavGrid";
import { HealthToolsTabNav } from "../components/HealthToolsTabNav";
import { generateBmiJsonLd, BMI_FAQS } from "./bmiSeo";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "বিএমআই ও আদর্শ ওজন ক্যালকুলেটর ২০২৬ | BMI Calculator in Bangla [আদর্শ ওজন চার্ট]",
  description:
    "বিএমআই ক্যালকুলেটর (BMI Calculator in Bangla): উচ্চতা ও ওজন দিয়ে বডি ম্যাস ইনডেক্স ও স্বাস্থ্যকর আদর্শ ওজন নির্ণয় করুন। WHO ও এশিয়ান মানদণ্ডে ফ্রি রেজাল্ট।",
  alternates: {
    canonical: `${SITE_URL}/health-tools/bmi-calculator`,
  },
  openGraph: {
    title: "বিএমআই ও আদর্শ ওজন ক্যালকুলেটর ২০২৬ | BMI Calculator in Bangla - হেলথ ক্লাব",
    description:
      "বিএমআই ক্যালকুলেটর (BMI Calculator in Bangla): উচ্চতা ও ওজন দিয়ে বডি ম্যাস ইনডেক্স ও স্বাস্থ্যকর আদর্শ ওজন নির্ণয় করুন। WHO ও এশিয়ান মানদণ্ডে ফ্রি রেজাল্ট।",
    url: `${SITE_URL}/health-tools/bmi-calculator`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "বিএমআই ও আদর্শ ওজন ক্যালকুলেটর ২০২৬ | BMI Calculator in Bangla - হেলথ ক্লাব",
    description:
      "বিএমআই ক্যালকুলেটর (BMI Calculator in Bangla): উচ্চতা ও ওজন দিয়ে বডি ম্যাস ইনডেক্স ও স্বাস্থ্যকর আদর্শ ওজন নির্ণয় করুন।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "বিএমআই ক্যালকুলেটর বাংলা",
    "বডি ম্যাস ইনডেক্স হিসাব",
    "আদর্শ ওজন নির্ণয়",
    "bmi calculator bangla",
    "উচ্চতা অনুযায়ী সঠিক ওজন",
    "ওজন কমানোর বিএমআই চার্ট",
    "এশিয়ান বিএমআই রেঞ্জ",
    "মেডিসিন ডাক্তার ফেনী",
  ],
};

export default function BmiCalculatorPage() {
  const jsonLdData = generateBmiJsonLd();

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
              { label: "বিএমআই ও আদর্শ ওজন ক্যালকুলেটর" },
            ]}
          />
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-background dark:from-emerald-950/20 dark:via-teal-950/10 dark:to-background py-8 sm:py-14 border-b border-border/60">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] sm:text-xs font-bold">
            <Scale className="h-3.5 w-3.5" />
            <span>শরীরের ওজন ও ফিটনেস ট্র্যাকার</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-secondary dark:text-white tracking-tight">
            বাংলা বিএমআই ও আদর্শ ওজন ক্যালকুলেটর{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-emerald-600 dark:text-emerald-400 font-bold mt-1">
              (BMI Calculator in Bangla)
            </span>
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
            আপনার উচ্চতা ও ওজনের সঠিক অনুপাত জেনে নিন। আপনার ওজন কি স্বাভাবিক, কম নাকি অতিরিক্ত—তা আন্তর্জাতিক বৈজ্ঞানিক চার্ট অনুযায়ী মূল্যায়ন করুন।
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12">
        {/* Sticky Link-Based Tab Navigator */}
        <HealthToolsTabNav activeTool="bmi" />

        {/* Interactive Calculator */}
        <section className="max-w-4xl mx-auto">
          <BmiCalculator />
        </section>

        {/* GEO BLUF Direct Answer Capsule */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-card border border-border/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            <span>ডাইরেক্ট অ্যানসার ক্যাপসুল (BLUF)</span>
          </div>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-secondary dark:text-white">
            বিএমআই কী এবং একজন সুস্থ মানুষের বিএমআই কত থাকা উচিত?
          </h2>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            বিএমআই (Body Mass Index) হলো উচ্চতার বিপরীতে ওজনের সঠিক অনুপাত, যা শরীরে বাড়তি ফ্যাটের মাত্রা পরিমাপের সহজ মাধ্যম। বিশ্ব স্বাস্থ্য সংস্থার (WHO) এশিয়ান ও বাংলাদেশি মানদণ্ড অনুযায়ী স্বাস্থ্যকর বা আদর্শ বিএমআই হলো <strong>১৮.৫ থেকে ২২.৯ kg/m²</strong>। বিএমআই ২৩ থেকে ২৪.৯ হলে তাকে অতিরিক্ত ওজন এবং ২৫ এর বেশি হলে স্থূলতা (Obesity) বলা হয়, যা ডায়াবেটিস, ফ্যাটি লিভার ও উচ্চ রক্তচাপের প্রধান কারণ।
          </p>
        </section>

        {/* WHO Standard BMI Table */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              আন্তর্জাতিক বনাম এশিয়ান বিএমআই শ্রেণিবিভাগ চার্ট
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              দক্ষিণ এশীয়দের জিনগত বৈশিষ্ট্যের কারণে কম ওজনেই ডায়াবেটিস ও পেটের ফ্যাটের ঝুঁকি থাকে, তাই এশিয়ানদের জন্য কাট-অফ রেঞ্জ কিছুটা ভিন্ন:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-muted/70 text-secondary dark:text-white font-bold border-b border-border/60">
                <tr>
                  <th className="py-3 px-4">স্বাস্থ্যগত অবস্থা</th>
                  <th className="py-3 px-4">এশিয়ান বিএমআই রেঞ্জ (WHO)</th>
                  <th className="py-3 px-4">আন্তর্জাতিক রেঞ্জ</th>
                  <th className="py-3 px-4">রোগের সম্ভাব্য ঝুঁকি</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-muted-foreground">
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-amber-600 dark:text-amber-400">কম ওজন (Underweight)</td>
                  <td className="py-3.5 px-4 font-medium">&lt; ১৮.৫ kg/m²</td>
                  <td className="py-3.5 px-4">&lt; ১৮.৫ kg/m²</td>
                  <td className="py-3.5 px-4">অপুষ্টি, দুর্বল রোগ প্রতিরোধ ক্ষমতা ও রক্তস্বল্পতা।</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors bg-emerald-500/5">
                  <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">স্বাভাবিক / আদর্শ ওজন</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">১৮.৫ – ২২.৯ kg/m²</td>
                  <td className="py-3.5 px-4">১৮.৫ – ২৪.৯ kg/m²</td>
                  <td className="py-3.5 px-4">হৃদরোগ ও ডায়াবেটিসের ঝুঁকি সর্বনিম্ন।</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-orange-600 dark:text-orange-400">অতিরিক্ত ওজন (Overweight)</td>
                  <td className="py-3.5 px-4 font-medium">২৩.০ – ২৪.৯ kg/m²</td>
                  <td className="py-3.5 px-4">২৫.০ – ২৯.৯ kg/m²</td>
                  <td className="py-3.5 px-4">উচ্চ রক্তচাপ, ইনসুলিন রেজিস্ট্যান্স ও ফ্যাটি লিভার ঝুঁকি।</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-rose-600 dark:text-rose-400">স্থূলতা / ওবেসিটি (Obese)</td>
                  <td className="py-3.5 px-4 font-medium">&ge; ২৫.০ kg/m²</td>
                  <td className="py-3.5 px-4">&ge; ৩০.০ kg/m²</td>
                  <td className="py-3.5 px-4">টাইপ-২ ডায়াবেটিস, স্ট্রোক, হৃদরোগ ও স্লিপ অ্যাপনিয়ার উচ্চ ঝুঁকি।</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Doctor Consultation CTA */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-card border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-4 text-center sm:text-left">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Stethoscope className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white">
                ওজন নিয়ন্ত্রণ বা ডায়াবেটিস বিশেষজ্ঞের পরামর্শ চান?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                ফেনী সদরের শীর্ষ মেডিসিন, ডায়াবেটিস ও পুষ্টি বিশেষজ্ঞদের চেম্বার শিডিউল দেখুন এবং হেলথ ক্লাব মেম্বার কার্ডে প্যাথলজি ও হরমোন টেস্টে ১০-৩০% নিশ্চিত ছাড় উপভোগ করুন।
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/consultants/department/medicine"
            className={buttonVariants({
              size: "lg",
              className: "shrink-0 w-full sm:w-auto font-bold h-11 text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-md",
            })}
          >
            <span>মেডিসিন বিশেষজ্ঞ তালিকা</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>সাধারণ প্রশ্নোত্তর</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              বিএমআই ও আদর্শ ওজন নিয়ে সচরাচর প্রশ্নসমূহ
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {BMI_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-card border border-border/60 space-y-2 hover:border-emerald-500/30 transition-colors"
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

        {/* Cross Navigation */}
        <div className="max-w-4xl mx-auto">
          <HealthToolsNavGrid currentSlug="bmi-calculator" />
        </div>
      </div>
    </div>
  );
}
