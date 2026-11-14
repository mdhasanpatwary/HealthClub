import type { Metadata } from "next";
import Link from "next/link";
import { HeartPulse, ShieldCheck, Stethoscope, ArrowRight, HelpCircle } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { BpDiabetesEvaluator } from "../components/BpDiabetesEvaluator";
import { HealthToolsNavGrid } from "../components/HealthToolsNavGrid";
import { HealthToolsTabNav } from "../components/HealthToolsTabNav";
import { generateBpDiabetesJsonLd, BP_DIABETES_FAQS } from "./bpDiabetesSeo";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "রক্তচাপ ও ডায়াবেটিস মূল্যায়ন টুল ২০২৬ | Blood Pressure & Diabetes Evaluator [চার্ট ও নরমাল রেঞ্জ]",
  description:
    "রক্তচাপ ও ডায়াবেটিস মূল্যায়ন (Blood Pressure & Diabetes Evaluator): সিস্টোলিক, ডায়াস্টোলিক ও সুগার রিডিং লিখে আন্তর্জাতিক চার্ট অনুযায়ী ঝুঁকি যাচাই করুন।",
  alternates: {
    canonical: `${SITE_URL}/health-tools/blood-pressure-evaluator`,
  },
  openGraph: {
    title: "রক্তচাপ ও ডায়াবেটিস মূল্যায়ন টুল ২০২৬ | Blood Pressure & Diabetes Evaluator - হেলথ ক্লাব",
    description:
      "রক্তচাপ ও ডায়াবেটিস মূল্যায়ন (Blood Pressure & Diabetes Evaluator): সিস্টোলিক, ডায়াস্টোলিক ও সুগার রিডিং লিখে আন্তর্জাতিক চার্ট অনুযায়ী ঝুঁকি যাচাই করুন।",
    url: `${SITE_URL}/health-tools/blood-pressure-evaluator`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "রক্তচাপ ও ডায়াবেটিস মূল্যায়ন টুল ২০২৬ | Blood Pressure & Diabetes Evaluator - হেলথ ক্লাব",
    description:
      "রক্তচাপ ও ডায়াবেটিস মূল্যায়ন (Blood Pressure & Diabetes Evaluator): সিস্টোলিক, ডায়াস্টোলিক ও সুগার রিডিং লিখে আন্তর্জাতিক চার্ট অনুযায়ী ঝুঁকি যাচাই করুন।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "রক্তচাপ মূল্যায়ন চার্ট বাংলা",
    "ডায়াবেটিস ব্লাড সুগার রেঞ্জ চার্ট",
    "স্বাভাবিক রক্তচাপ কত থাকা উচিত",
    "ফাস্টিং ব্লাড সুগার নরমাল রেঞ্জ",
    "হৃদরোগ ও ডায়াবেটিস টেস্ট",
    "হাই প্রেসার নিয়ন্ত্রণের উপায়",
    "ডায়াবেটিস বিশেষজ্ঞ ডাক্তার ফেনী",
    "কার্ডিওলজিস্ট ডাক্তার ফেনী",
  ],
};

export default function BloodPressureEvaluatorPage() {
  const jsonLdData = generateBpDiabetesJsonLd();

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
              { label: "রক্তচাপ ও ডায়াবেটিস মূল্যায়ন টুল" },
            ]}
          />
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-rose-500/10 via-red-500/5 to-background dark:from-rose-950/20 dark:via-red-950/10 dark:to-background py-8 sm:py-14 border-b border-border/60">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-[11px] sm:text-xs font-bold">
            <HeartPulse className="h-3.5 w-3.5" />
            <span>কার্ডিওভাসকুলার ও মেটাবলিক স্বাস্থ্য মনিটর</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-secondary dark:text-white tracking-tight">
            রক্তচাপ ও ডায়াবেটিস মূল্যায়ন টুল{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-rose-600 dark:text-rose-400 font-bold mt-1">
              (Blood Pressure & Diabetes Evaluator)
            </span>
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
            আপনার রক্তচাপ রিডিং (সিস্টোলিক/ডায়াস্টোলিক) অথবা রক্তের শর্করা (Fasting/Post-prandial) লিখে আন্তর্জাতিক চিকিৎসা চার্ট অনুযায়ী আপনার স্বাস্থ্যঝুঁকি যাচাই করুন।
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12">
        {/* Sticky Link-Based Tab Navigator */}
        <HealthToolsTabNav activeTool="bp-diabetes" />

        {/* Interactive Evaluator */}
        <section className="max-w-4xl mx-auto">
          <BpDiabetesEvaluator />
        </section>

        {/* GEO BLUF Direct Answer Capsule */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-card border border-border/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            <span>ডাইরেক্ট অ্যানসার ক্যাপসুল (BLUF)</span>
          </div>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-secondary dark:text-white">
            স্বাভাবিক রক্তচাপ ও রক্তের শর্করার আদর্শ পরিমাপ কত?
          </h2>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            আমেরিকান হার্ট অ্যাসোসিয়েশন (AHA) অনুযায়ী একজন প্রাপ্তবয়স্ক মানুষের আদর্শ রক্তচাপ হলো <strong>১২০/৮০ mmHg-এর নিচে</strong>। রক্তচাপ ১৩০-১৩৯/৮০-৮৯ হলে স্টেজ-১ এবং ১৪০/৯০ বা তার বেশি হলে স্টেজ-২ হাইপারটেনশন হিসেবে চিহ্নিত করা হয়। অপরদিকে আমেরিকান ডায়াবেটিস অ্যাসোসিয়েশন (ADA) মতে খালি পেটে রক্তের শর্করা <strong>৫.৬ mmol/L (বা ১০০ mg/dL)-এর নিচে</strong> থাকা স্বাভাবিক; খালি পেটে ৭.০ mmol/L বা তার বেশি হলে তা নিশ্চিত ডায়াবেটিস নির্দেশ করে।
          </p>
        </section>

        {/* Reference Benchmarks Tables */}
        <section className="max-w-4xl mx-auto space-y-6">
          <div className="space-y-1">
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              আন্তর্জাতিক রেফারেন্স কাট-অফ চার্ট (AHA ও ADA)
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              রক্তচাপের পর্যায় এবং ডায়াবেটিসের ব্লাড সুগার ও HbA1c মানদণ্ড:
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading font-bold text-base text-secondary dark:text-white flex items-center gap-2">
              <HeartPulse className="h-4 w-4 text-rose-600" />
              <span>১. রক্তচাপ শ্রেণিবিভাগ (AHA Guidelines)</span>
            </h3>

            <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-xs">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-muted/70 text-secondary dark:text-white font-bold border-b border-border/60">
                  <tr>
                    <th className="py-3 px-4">পর্যায়</th>
                    <th className="py-3 px-4">সিস্টোলিক (উপরের)</th>
                    <th className="py-3 px-4">ডায়াস্টোলিক (নিচের)</th>
                    <th className="py-3 px-4">করণীয় ও সতর্কতা</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 text-muted-foreground">
                  <tr className="hover:bg-muted/30 transition-colors bg-emerald-500/5">
                    <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">স্বাভাবিক (Normal)</td>
                    <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">&lt; ১২০ mmHg</td>
                    <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">&lt; ৮০ mmHg</td>
                    <td className="py-3.5 px-4">স্বাস্থ্যকর খাদ্যাভ্যাস ও বছরে একবার রুটিন চেক।</td>
                  </tr>
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-amber-600 dark:text-amber-400">এলিভেটেড (Elevated)</td>
                    <td className="py-3.5 px-4 font-medium">১২০ – ১২৯ mmHg</td>
                    <td className="py-3.5 px-4 font-medium">&lt; ৮০ mmHg</td>
                    <td className="py-3.5 px-4">লবণ কম খাওয়া, নিয়মিত ব্যায়াম ও ওজন নিয়ন্ত্রণ।</td>
                  </tr>
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-orange-600 dark:text-orange-400">স্টেজ-১ হাইপারটেনশন</td>
                    <td className="py-3.5 px-4 font-medium">১৩০ – ১৩৯ mmHg</td>
                    <td className="py-3.5 px-4 font-medium">৮০ – ৮৯ mmHg</td>
                    <td className="py-3.5 px-4">চিকিৎসকের পরামর্শে লাইফস্টাইল পরিবর্তন ও পর্যবেক্ষণ।</td>
                  </tr>
                  <tr className="hover:bg-muted/30 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-rose-600 dark:text-rose-400">স্টেজ-২ হাইপারটেনশন</td>
                    <td className="py-3.5 px-4 font-medium">&ge; ১৪০ mmHg</td>
                    <td className="py-3.5 px-4 font-medium">&ge; ৯০ mmHg</td>
                    <td className="py-3.5 px-4">অবিলম্বে প্রেসার কমানোর নিয়মিত ওষুধ শুরু করা প্রয়োজন।</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Doctor Consultation CTA */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-rose-500/10 via-red-500/5 to-card border border-rose-500/20 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-4 text-center sm:text-left">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Stethoscope className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white">
                হৃদরোগ বা ডায়াবেটিস বিশেষজ্ঞ ডাক্তারের পরামর্শ চান?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                ফেনী সদরের শীর্ষ কার্ডিওলজিস্ট ও ডায়াবেটিস বিশেষজ্ঞদের চেম্বার শিডিউল দেখুন এবং হেলথ ক্লাব মেম্বার কার্ডে ইসিজি, ইকোকার্ডিওগ্রাম, লিপিড প্রোফাইল ও HbA1c টেস্টে ১০-৩০% ছাড় নিন।
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/consultants/department/cardiology"
            className={buttonVariants({
              size: "lg",
              className: "shrink-0 w-full sm:w-auto font-bold h-11 text-sm bg-rose-600 hover:bg-rose-700 text-white shadow-md",
            })}
          >
            <span>কার্ডিওলজিস্টদের তালিকা</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>সাধারণ প্রশ্নোত্তর</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              রক্তচাপ ও রক্তের শর্করা নিয়ে সচরাচর প্রশ্নসমূহ
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {BP_DIABETES_FAQS.map((faq, idx) => (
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

        {/* Cross Navigation */}
        <div className="max-w-4xl mx-auto">
          <HealthToolsNavGrid currentSlug="blood-pressure-evaluator" />
        </div>
      </div>
    </div>
  );
}
