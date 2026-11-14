import type { Metadata } from "next";
import Link from "next/link";
import { Flame, ShieldCheck, Stethoscope, ArrowRight, HelpCircle } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { CalorieCalculator } from "../components/CalorieCalculator";
import { HealthToolsNavGrid } from "../components/HealthToolsNavGrid";
import { HealthToolsTabNav } from "../components/HealthToolsTabNav";
import { generateCalorieJsonLd, CALORIE_FAQS } from "./calorieSeo";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "ক্যালোরি ক্যালকুলেটর বাংলা ২০২৬ | Daily Calorie Calculator in Bangla [বিএমআর ও ডায়েট]",
  description:
    "ক্যালোরি ক্যালকুলেটর (Daily Calorie Calculator): বয়স, উচ্চতা ও ওজনের ওপর ভিত্তি করে বিএমআর (BMR) ও ওজন কমানোর দৈনিক নিরাপদ ক্যালোরি চাহিদা হিসাব করুন।",
  alternates: {
    canonical: `${SITE_URL}/health-tools/calorie-calculator`,
  },
  openGraph: {
    title: "ক্যালোরি ক্যালকুলেটর বাংলা ২০২৬ | Daily Calorie Calculator in Bangla - হেলথ ক্লাব",
    description:
      "ক্যালোরি ক্যালকুলেটর (Daily Calorie Calculator): বয়স, উচ্চতা ও ওজনের ওপর ভিত্তি করে বিএমআর (BMR) ও ওজন কমানোর দৈনিক নিরাপদ ক্যালোরি চাহিদা হিসাব করুন।",
    url: `${SITE_URL}/health-tools/calorie-calculator`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "ক্যালোরি ক্যালকুলেটর বাংলা ২০২৬ | Daily Calorie Calculator in Bangla - হেলথ ক্লাব",
    description:
      "ক্যালোরি ক্যালকুলেটর (Daily Calorie Calculator): বয়স, উচ্চতা ও ওজনের ওপর ভিত্তি করে বিএমআর (BMR) ও ওজন কমানোর দৈনিক নিরাপদ ক্যালোরি চাহিদা হিসাব করুন।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "ক্যালোরি ক্যালকুলেটর বাংলা",
    "দৈনিক ক্যালোরি চাহিদা",
    "ওজন কমানোর ক্যালোরি হিসাব",
    "বিএমআর ক্যালকুলেটর",
    "calorie calculator bangla",
    "ওজন বাড়ানোর খাবার তালিকা",
    "ক্যালোরি ডেফিসিট ডায়েট",
    "পুষ্টিবিদ ফেনী",
  ],
};

export default function CalorieCalculatorPage() {
  const jsonLdData = generateCalorieJsonLd();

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
              { label: "ক্যালোরি ক্যালকুলেটর ও বিএমআর" },
            ]}
          />
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-background dark:from-orange-950/20 dark:via-amber-950/10 dark:to-background py-8 sm:py-14 border-b border-border/60">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-[11px] sm:text-xs font-bold">
            <Flame className="h-3.5 w-3.5" />
            <span>মেটাবলিজম ও পুষ্টি পরিমাপক</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-secondary dark:text-white tracking-tight">
            বাংলা ক্যালোরি ক্যালকুলেটর ও বিএমআর{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-orange-600 dark:text-orange-400 font-bold mt-1">
              (Daily Calorie Calculator in Bangla)
            </span>
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
            আপনার বর্তমান ওজন ঠিক রাখা, মেদ কমানো বা স্বাস্থ্যকরভাবে ওজন বাড়ানোর জন্য প্রতিদিন ঠিক কত ক্যালোরি খাবার খাওয়া প্রয়োজন তা বৈজ্ঞানিকভাবে হিসাব করুন।
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12">
        {/* Sticky Link-Based Tab Navigator */}
        <HealthToolsTabNav activeTool="calories" />

        {/* Interactive Calculator */}
        <section className="max-w-4xl mx-auto">
          <CalorieCalculator />
        </section>

        {/* GEO BLUF Direct Answer Capsule */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-card border border-border/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            <span>ডাইরেক্ট অ্যানসার ক্যাপসুল (BLUF)</span>
          </div>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-secondary dark:text-white">
            দৈনিক ক্যালোরি চাহিদা কী এবং কীভাবে এটি ওজন নিয়ন্ত্রণে কাজ করে?
          </h2>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            দৈনিক মোট ক্যালোরি খরচ (Total Daily Energy Expenditure বা TDEE) হলো শরীরকে জীবিত রাখার মৌলিক শক্তি (BMR) এবং দৈনন্দিন শারীরিক কাজের ক্যালোরির যোগফল। আন্তর্জাতিক স্বীকৃত <strong>মিফলিন-সেন্ট জিওর (Mifflin-St Jeor)</strong> ফর্মুলা অনুযায়ী আপনার বয়স, উচ্চতা, ওজন ও সক্রিয়তার ওপর ভিত্তি করে এটি নির্ধারিত হয়। নিরাপদভাবে সপ্তাহে ৫০০ গ্রাম চর্বি কমাতে প্রতিদিন মেইনটেন্যান্স ক্যালোরির চেয়ে ৫০০ ক্যালোরি কম (Calorie Deficit) খেতে হবে।
          </p>
        </section>

        {/* Calorie Goals Breakdown Table */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              ওজন লক্ষ্যমাত্রা ও ক্যালোরি সমন্বয় চার্ট
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              আপনার শারীরিক লক্ষ্য অনুযায়ী প্রতিদিন কত ক্যালোরি গ্রহণ করা নিরাপদ:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-muted/70 text-secondary dark:text-white font-bold border-b border-border/60">
                <tr>
                  <th className="py-3 px-4">শারীরিক লক্ষ্যমাত্রা</th>
                  <th className="py-3 px-4">দৈনিক ক্যালোরি ইনটেক</th>
                  <th className="py-3 px-4">সাপ্তাহিক ওজনের পরিবর্তন</th>
                  <th className="py-3 px-4">প্রস্তাবিত খাবার কৌশল</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-muted-foreground">
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-secondary dark:text-white">ওজন বজায় রাখা</td>
                  <td className="py-3.5 px-4 font-medium text-primary">মেইনটেন্যান্স ক্যালোরি (TDEE)</td>
                  <td className="py-3.5 px-4">০ কেজি (ওজন স্থির থাকবে)</td>
                  <td className="py-3.5 px-4">সুষম প্রোটিন, শাকসবজি ও নিয়মিত সক্রিয় থাকা।</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors bg-orange-500/5">
                  <td className="py-3.5 px-4 font-bold text-orange-600 dark:text-orange-400">ধীর ও নিরাপদ ওজন হ্রাস</td>
                  <td className="py-3.5 px-4 font-bold text-orange-600 dark:text-orange-400">TDEE বিয়োগ ৫০০ ক্যালোরি</td>
                  <td className="py-3.5 px-4">~ ০.৫ কেজি / সপ্তাহ</td>
                  <td className="py-3.5 px-4">চিনি ও তৈলাক্ত খাবার বর্জন, বেশি ফাইবার ও উচ্চ প্রোটিন।</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-rose-600 dark:text-rose-400">দ্রুত ওজন হ্রাস</td>
                  <td className="py-3.5 px-4 font-medium text-rose-600 dark:text-rose-400">TDEE বিয়োগ ৭৫০ ক্যালোরি</td>
                  <td className="py-3.5 px-4">~ ০.৭৫ কেজি / সপ্তাহ</td>
                  <td className="py-3.5 px-4">পুষ্টিবিদের তত্ত্বাবধান ছাড়া ১,২০০ ক্যালোরির নিচে খাওয়া অনুচিত।</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-cyan-600 dark:text-cyan-400">স্বাস্থ্যকর ওজন বৃদ্ধি</td>
                  <td className="py-3.5 px-4 font-medium text-cyan-600 dark:text-cyan-400">TDEE যোগ ৩০০ – ৫০০ ক্যালোরি</td>
                  <td className="py-3.5 px-4">~ ০.৩ - ০.৫ কেজি / সপ্তাহ</td>
                  <td className="py-3.5 px-4">বাদাম, দুধ, ডিম, কলা ও শক্তি বাড়ানোর ব্যায়াম।</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Doctor Consultation CTA */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-card border border-orange-500/20 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-4 text-center sm:text-left">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-orange-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Stethoscope className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white">
                ডায়েট প্ল্যান বা পুষ্টিবিদের পরামর্শ চান?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                ফেনী সদরের শীর্ষ মেডিসিন ও লাইফস্টাইল ডাক্তারদের সাথে পরামর্শ করুন এবং হেলথ ক্লাব কার্ডে ডায়াবেটিস ও লিপিড প্রোফাইল টেস্টে ১০-৩০% মেম্বার ছাড় নিন।
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/consultants"
            className={buttonVariants({
              size: "lg",
              className: "shrink-0 w-full sm:w-auto font-bold h-11 text-sm bg-orange-600 hover:bg-orange-700 text-white shadow-md",
            })}
          >
            <span>ডাক্তারদের শিডিউল দেখুন</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>সাধারণ প্রশ্নোত্তর</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              ক্যালোরি ও বিএমআর নিয়ে সচরাচর প্রশ্নসমূহ
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {CALORIE_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-card border border-border/60 space-y-2 hover:border-orange-500/30 transition-colors"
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
          <HealthToolsNavGrid currentSlug="calorie-calculator" />
        </div>
      </div>
    </div>
  );
}
