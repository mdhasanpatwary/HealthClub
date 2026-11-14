import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ShieldCheck, Stethoscope, ArrowRight, HelpCircle, HeartPulse } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import BloodSugarConverter from "@/components/tools/BloodSugarConverter";
import { HealthToolsNavGrid } from "../components/HealthToolsNavGrid";
import { HealthToolsTabNav } from "../components/HealthToolsTabNav";
import {
  generateBloodSugarJsonLd,
  BLOOD_SUGAR_FAQS,
} from "./bloodSugarSeo";
import { BLOOD_SUGAR_REFERENCE_TABLE } from "@/data/bloodSugarConverterData";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "ডায়াবেটিস রক্তের শর্করা কনভার্টার ২০২৬ | Blood Sugar Unit Converter (mmol/L to mg/dL)",
  description:
    "ব্লাড সুগার কনভার্টার (Blood Sugar Converter): রক্তের শর্করার মান সহজে mmol/L থেকে mg/dL এবং HbA1c থেকে গড় শর্করায় (eAG) রূপান্তর করুন।",
  alternates: {
    canonical: `${SITE_URL}/health-tools/blood-sugar-converter`,
  },
  openGraph: {
    title: "ডায়াবেটিস রক্তের শর্করা কনভার্টার ২০২৬ | Blood Sugar Unit Converter - হেলথ ক্লাব",
    description:
      "ব্লাড সুগার কনভার্টার (Blood Sugar Converter): রক্তের শর্করার মান সহজে mmol/L থেকে mg/dL এবং HbA1c থেকে গড় শর্করায় (eAG) রূপান্তর করুন।",
    url: `${SITE_URL}/health-tools/blood-sugar-converter`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "ডায়াবেটিস রক্তের শর্করা কনভার্টার ২০২৬ | Blood Sugar Unit Converter - হেলথ ক্লাব",
    description:
      "ব্লাড সুগার কনভার্টার (Blood Sugar Converter): রক্তের শর্করার মান সহজে mmol/L থেকে mg/dL এবং HbA1c থেকে গড় শর্করায় (eAG) রূপান্তর করুন।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "blood sugar converter mmoll to mgdl",
    "hba1c to eag calculator",
    "ব্লাড সুগার কনভার্টার",
    "রক্তের শর্করা কনভার্টার",
    "ডায়াবেটিস টেস্ট চার্ট বাংলা",
    "mmol to mgdl converter bangla",
    "ডায়াবেটিস বিশেষজ্ঞ ফেনী",
  ],
};

export default function BloodSugarConverterPage() {
  const jsonLdData = generateBloodSugarJsonLd();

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
              { label: "ব্লাড সুগার কনভার্টার (mmol/L ⇄ mg/dL)" },
            ]}
          />
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-background dark:from-emerald-950/20 dark:via-teal-950/10 dark:to-background py-8 sm:py-14 border-b border-border/60">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] sm:text-xs font-bold">
            <Activity className="h-3.5 w-3.5" />
            <span>ডায়াবেটিস ও এন্ডোক্রাইন টুল</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-secondary dark:text-white tracking-tight">
            ডায়াবেটিস রক্তের শর্করা কনভার্টার ২০২৬{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-emerald-600 dark:text-emerald-400 font-bold mt-1">
              (Blood Sugar Unit Converter: mmol/L to mg/dL & HbA1c to eAG)
            </span>
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
            গ্লুকোজ মিটারের মান তাৎক্ষণিকভাবে mmol/L থেকে mg/dL অথবা mg/dL থেকে mmol/L-এ রূপান্তর করুন এবং ৩ মাসের গড় HbA1c মাত্রা থেকে গড় রক্তের শর্করা (eAG) যাচাই করুন।
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12">
        {/* Sticky Tab Navigator */}
        <HealthToolsTabNav activeTool="blood-sugar" />

        {/* Interactive Converter Component */}
        <section className="max-w-4xl mx-auto">
          <BloodSugarConverter />
        </section>

        {/* GEO BLUF Direct Answer Capsule */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-card border border-border/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            <span>মেডিকেল ওভারভিউ ও বৈজ্ঞানিক ফর্মুলা (BLUF)</span>
          </div>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-secondary dark:text-white">
            রক্তের শর্করা মাপার mmol/L এবং mg/dL এর মধ্যে রূপান্তর কীভাবে করতে হয়?
          </h2>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            আন্তর্জাতিক ক্লিনিক্যাল বায়োকেমিস্ট্রি অনুযায়ী গ্লুকোজের আণবিক ভর ১৮০.১৬ গ্রাম/মোল হওয়ায় ১ mmol/L সমান <strong>১৮.০১৮২ mg/dL</strong>। তাই <strong>mmol/L কে ১৮.০১৮২ দিয়ে গুণ করলে mg/dL পাওয়া যায়</strong> (যেমন: ৭.০ mmol/L × ১৮.০১৮২ = ১২৬ mg/dL) এবং <strong>mg/dL কে ১৮.০১৮২ দিয়ে ভাগ করলে mmol/L পাওয়া যায়</strong>। বাংলাদেশে ব্যবহৃত বেশিরভাগ গ্লুকোমিটারে mmol/L ব্যবহৃত হলেও বিদেশি মেশিন ও গবেষণাপত্রে mg/dL মান দেখা যায়। এছাড়া আমেরিকান ডায়াবেটিস অ্যাসোসিয়েশনের (ADA) সূত্রে HbA1c থেকে ৩ মাসের গড় গ্লুকোজ: <code>eAG (mg/dL) = (২৮.৭ × HbA1c) - ৪৬.৭</code> হিসেবে নির্ণয় করা হয়।
          </p>
        </section>

        {/* Clinical Reference Range Table */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              <HeartPulse className="h-3.5 w-3.5" />
              <span>আন্তর্জাতিক ক্লিনিক্যাল রেফারেন্স মানদণ্ড</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              ডায়াবেটিস ও রক্তের শর্করা ডায়াগনস্টিক রেফারেন্স চার্ট
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              বাংলাদেশ ডায়াবেটিক সমিতি (BADAS) ও আমেরিকান ডায়াবেটিস অ্যাসোসিয়েশন (ADA) স্বীকৃত ডায়াগনস্টিক মাত্রা:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-muted/70 text-secondary dark:text-white font-bold border-b border-border/60">
                <tr>
                  <th className="py-3 px-4">টেস্টের ধরন</th>
                  <th className="py-3 px-4 text-emerald-600 dark:text-emerald-400">স্বাভাবিক (Normal)</th>
                  <th className="py-3 px-4 text-amber-600 dark:text-amber-400">প্রি-ডায়াবেটিস (Pre-diabetes)</th>
                  <th className="py-3 px-4 text-rose-600 dark:text-rose-400">ডায়াবেটিস (Diabetes)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-muted-foreground">
                {BLOOD_SUGAR_REFERENCE_TABLE.map((item, idx) => (
                  <tr key={idx} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-secondary dark:text-white">{item.testNameBn}</td>
                    <td className="py-3.5 px-4 font-medium text-emerald-600 dark:text-emerald-400">{item.normalBn}</td>
                    <td className="py-3.5 px-4 font-medium text-amber-600 dark:text-amber-400">{item.prediabetesBn}</td>
                    <td className="py-3.5 px-4 font-medium text-rose-600 dark:text-rose-400">{item.diabetesBn}</td>
                  </tr>
                ))}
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
                ডায়াবেটিস নিয়ন্ত্রণ বা রক্তের শর্করা পরীক্ষা করাতে চান?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                ফেনী ডায়াবেটিক হাসপাতাল ও অভিজ্ঞ মেডিসিন বিশেষজ্ঞদের সিরিয়াল বুকিং করুন। হেলথ ক্লাবের মেম্বার কার্ডে ফাস্টিং সুগার, HbA1c ও লিপিড প্রোফাইলে ১০-৩০% নিশ্চিত ছাড় উপভোগ করুন।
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
            <span>ডায়াবেটিস ডাক্তারদের তালিকা</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>

        {/* Frequently Asked Questions */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>সাধারণ জিজ্ঞাসা ও উত্তর</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              রক্তের শর্করা ও ডায়াবেটিস কনভার্সন নিয়ে সচরাচর প্রশ্নসমূহ
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {BLOOD_SUGAR_FAQS.map((faq, idx) => (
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

        {/* Cross-navigation to other health calculators */}
        <div className="max-w-4xl mx-auto">
          <HealthToolsNavGrid currentSlug="blood-sugar-converter" />
        </div>
      </div>
    </div>
  );
}

