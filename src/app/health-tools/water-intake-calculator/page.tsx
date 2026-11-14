import type { Metadata } from "next";
import Link from "next/link";
import { Droplet, ShieldCheck, Stethoscope, ArrowRight, HelpCircle } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { WaterIntakeCalculator } from "../components/WaterIntakeCalculator";
import { HealthToolsNavGrid } from "../components/HealthToolsNavGrid";
import { HealthToolsTabNav } from "../components/HealthToolsTabNav";
import { generateWaterJsonLd, WATER_FAQS } from "./waterSeo";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "দৈনিক পানির চাহিদা ক্যালকুলেটর ২০২৬ | Water Intake Calculator in Bangla [হাইড্রেশন গাইড]",
  description:
    "পানির চাহিদা ক্যালকুলেটর (Water Intake Calculator): শরীরের ওজন ও পরিশ্রমের মাত্রা অনুযায়ী দৈনিক কত লিটার ও গ্লাস পানি পান করা প্রয়োজন তা হিসাব করুন।",
  alternates: {
    canonical: `${SITE_URL}/health-tools/water-intake-calculator`,
  },
  openGraph: {
    title: "দৈনিক পানির চাহিদা ক্যালকুলেটর ২০২৬ | Water Intake Calculator in Bangla - হেলথ ক্লাব",
    description:
      "পানির চাহিদা ক্যালকুলেটর (Water Intake Calculator): শরীরের ওজন ও পরিশ্রমের মাত্রা অনুযায়ী দৈনিক কত লিটার ও গ্লাস পানি পান করা প্রয়োজন তা হিসাব করুন।",
    url: `${SITE_URL}/health-tools/water-intake-calculator`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "দৈনিক পানির চাহিদা ক্যালকুলেটর ২০২৬ | Water Intake Calculator in Bangla - হেলথ ক্লাব",
    description:
      "পানির চাহিদা ক্যালকুলেটর (Water Intake Calculator): শরীরের ওজন ও পরিশ্রমের মাত্রা অনুযায়ী দৈনিক কত লিটার ও গ্লাস পানি পান করা প্রয়োজন তা হিসাব করুন।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "দৈনিক পানির পরিমাণ ক্যালকুলেটর",
    "ওজন অনুযায়ী কত লিটার পানি খাওয়া উচিত",
    "water intake calculator bangla",
    "দৈনিক পানির চাহিদা হিসাব",
    "কিডনি ভালো রাখার পানির পরিমাণ",
    "ডিহাইড্রেশনের লক্ষণ",
    "কিডনি বিশেষজ্ঞ ডাক্তার ফেনী",
  ],
};

export default function WaterIntakeCalculatorPage() {
  const jsonLdData = generateWaterJsonLd();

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
              { label: "দৈনিক পানির চাহিদা ক্যালকুলেটর" },
            ]}
          />
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-cyan-500/10 via-sky-500/5 to-background dark:from-cyan-950/20 dark:via-sky-950/10 dark:to-background py-8 sm:py-14 border-b border-border/60">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-[11px] sm:text-xs font-bold">
            <Droplet className="h-3.5 w-3.5" />
            <span>হাইড্রেশন ও কিডনি সুরক্ষা টুল</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-secondary dark:text-white tracking-tight">
            দৈনিক পানির চাহিদা ক্যালকুলেটর{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-cyan-600 dark:text-cyan-400 font-bold mt-1">
              (Water Intake Calculator in Bangla)
            </span>
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
            আপনার শরীরের ওজন, শারীরিক পরিশ্রমের মাত্রা ও আবহাওয়ার ওপর ভিত্তি করে সুস্থ থাকার জন্য প্রতিদিন ঠিক কত লিটার ও কত গ্লাস পানি পান করতে হবে তা জেনে নিন।
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12">
        {/* Sticky Link-Based Tab Navigator */}
        <HealthToolsTabNav activeTool="water" />

        {/* Interactive Calculator */}
        <section className="max-w-4xl mx-auto">
          <WaterIntakeCalculator />
        </section>

        {/* GEO BLUF Direct Answer Capsule */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-card border border-border/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            <span>ডাইরেক্ট অ্যানসার ক্যাপসুল (BLUF)</span>
          </div>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-secondary dark:text-white">
            একজন প্রাপ্তবয়স্ক মানুষের প্রতিদিন কতটুকু পানি পান করা দরকার?
          </h2>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            চিকিৎসাবিজ্ঞানের সাধারণ নির্দেশিকা অনুযায়ী একজন প্রাপ্তবয়স্ক মানুষের প্রতি ১ কেজি ওজনের জন্য <strong>৩০ থেকে ৩৫ মিলিলিটার</strong> পানি প্রয়োজন। অর্থাৎ ৬০ কেজি ওজনের একজন ব্যক্তির দৈনিক প্রায় <strong>২.১ থেকে ২.৪ লিটার (৮ থেকে ১০ গ্লাস)</strong> পানি পান করতে হয়। ভারী ব্যায়াম বা গরম আর্দ্র আবহাওয়ায় অতিরিক্ত ঘামের ক্ষতিপূরণে দিনে আরও ৫০০ থেকে ১,০০০ মিলিলিটার বাড়তি পানি পান করা জরুরি।
          </p>
        </section>

        {/* Weight to Water Guide Table */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              শরীরের ওজন অনুযায়ী সাধারণ পানির চাহিদা নির্দেশিকা
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              স্বাভাবিক আবহাওয়া ও হালকা দৈনন্দিন কাজের ভিত্তিতে ওজনের সাথে পানির আনুমানিক অনুপাত:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-muted/70 text-secondary dark:text-white font-bold border-b border-border/60">
                <tr>
                  <th className="py-3 px-4">শরীরের ওজন</th>
                  <th className="py-3 px-4">দৈনিক পানির পরিমাণ (লিটার)</th>
                  <th className="py-3 px-4">গ্লাসের হিসাব (২৫০ মিলি)</th>
                  <th className="py-3 px-4">প্রধান স্বাস্থ্য সুবিধা</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-muted-foreground">
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-secondary dark:text-white">৪৫ - ৫০ কেজি</td>
                  <td className="py-3.5 px-4 font-medium text-cyan-600 dark:text-cyan-400">১.৫ – ১.৮ লিটার</td>
                  <td className="py-3.5 px-4 font-bold">৬ – ৭ গ্লাস</td>
                  <td className="py-3.5 px-4">রক্তচাপ স্বাভাবিক রাখা ও দুর্বলতা দূর করা।</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-secondary dark:text-white">৫৫ - ৬৫ কেজি</td>
                  <td className="py-3.5 px-4 font-medium text-cyan-600 dark:text-cyan-400">১.৯ – ২.৩ লিটার</td>
                  <td className="py-3.5 px-4 font-bold">৮ – ৯ গ্লাস</td>
                  <td className="py-3.5 px-4">হজম শক্তি বৃদ্ধি ও কোষ্ঠকাঠিন্য প্রতিরোধ।</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors bg-cyan-500/5">
                  <td className="py-3.5 px-4 font-bold text-secondary dark:text-white">৭০ - ৮০ কেজি</td>
                  <td className="py-3.5 px-4 font-medium text-cyan-600 dark:text-cyan-400">২.৪ – ২.৮ লিটার</td>
                  <td className="py-3.5 px-4 font-bold">১০ – ১১ গ্লাস</td>
                  <td className="py-3.5 px-4">কিডনি ফিল্ট্রেশন সচল রাখা ও বিষাক্ত বর্জ্য নিষ্কাশন।</td>
                </tr>
                <tr className="hover:bg-muted/30 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-secondary dark:text-white">৮৫+ কেজি</td>
                  <td className="py-3.5 px-4 font-medium text-cyan-600 dark:text-cyan-400">৩.০ – ৩.৫ লিটার</td>
                  <td className="py-3.5 px-4 font-bold">১২ – ১৪ গ্লাস</td>
                  <td className="py-3.5 px-4">ইউরিক এসিড হ্রাস ও জয়েন্টের লুব্রিকেশন বজায় রাখা।</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Doctor Consultation CTA */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-cyan-500/10 via-sky-500/5 to-card border border-cyan-500/20 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-4 text-center sm:text-left">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-cyan-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Stethoscope className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white">
                কিডনি বা ইউরিনারি ইনফেকশনের সমস্যায় ভুগছেন?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                ফেনী সদরের শীর্ষ কিডনি ও ইউরোলজি বিশেষজ্ঞদের সাথে পরামর্শ করুন এবং হেলথ ক্লাব কার্ডে কিডনি ফাংশন টেস্ট (Serum Creatinine, Urine R/E) এ ১০-৩০% মেম্বার ছাড় নিন।
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/consultants/department/nephrology"
            className={buttonVariants({
              size: "lg",
              className: "shrink-0 w-full sm:w-auto font-bold h-11 text-sm bg-cyan-600 hover:bg-cyan-700 text-white shadow-md",
            })}
          >
            <span>কিডনি বিশেষজ্ঞ তালিকা</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>সাধারণ প্রশ্নোত্তর</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              দৈনিক পানির চাহিদা ও হাইড্রেশন নিয়ে সচরাচর প্রশ্নসমূহ
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {WATER_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-card border border-border/60 space-y-2 hover:border-cyan-500/30 transition-colors"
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
          <HealthToolsNavGrid currentSlug="water-intake-calculator" />
        </div>
      </div>
    </div>
  );
}
