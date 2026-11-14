import type { Metadata } from "next";
import Link from "next/link";
import { Baby, ShieldCheck, Stethoscope, ArrowRight, HelpCircle, Scale } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buttonVariants } from "@/components/ui/button";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import ChildGrowthCalculator from "@/components/tools/ChildGrowthCalculator";
import { HealthToolsNavGrid } from "../components/HealthToolsNavGrid";
import { HealthToolsTabNav } from "../components/HealthToolsTabNav";
import {
  generateChildGrowthJsonLd,
  CHILD_GROWTH_FAQS,
} from "./childGrowthSeo";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "শিশুর বয়স অনুযায়ী আদর্শ ওজন ও উচ্চতা ক্যালকুলেটর | Child Growth Calculator Bangladesh",
  description:
    "শিশুর আদর্শ ওজন ক্যালকুলেটর (Child Growth Calculator): বিশ্ব স্বাস্থ্য সংস্থার (WHO) স্ট্যান্ডার্ড অনুযায়ী ০-৫ বছর বয়সী শিশুর বয়স ও ওজন যাচাই করুন।",
  alternates: {
    canonical: `${SITE_URL}/health-tools/child-growth-calculator`,
  },
  openGraph: {
    title: "শিশুর বয়স অনুযায়ী আদর্শ ওজন ও উচ্চতা ক্যালকুলেটর | Child Growth Calculator Bangladesh - হেলথ ক্লাব",
    description:
      "শিশুর আদর্শ ওজন ক্যালকুলেটর (Child Growth Calculator): বিশ্ব স্বাস্থ্য সংস্থার (WHO) স্ট্যান্ডার্ড অনুযায়ী ০-৫ বছর বয়সী শিশুর বয়স ও ওজন যাচাই করুন।",
    url: `${SITE_URL}/health-tools/child-growth-calculator`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "শিশুর বয়স অনুযায়ী আদর্শ ওজন ও উচ্চতা ক্যালকুলেটর | Child Growth Calculator Bangladesh - হেলথ ক্লাব",
    description:
      "শিশুর আদর্শ ওজন ক্যালকুলেটর (Child Growth Calculator): বিশ্ব স্বাস্থ্য সংস্থার (WHO) স্ট্যান্ডার্ড অনুযায়ী ০-৫ বছর বয়সী শিশুর বয়স ও ওজন যাচাই করুন।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "child growth percentile calculator who",
    "shishur adorsho ojon calculator",
    "শিশুর আদর্শ ওজন ক্যালকুলেটর",
    "শিশুর বয়স অনুযায়ী ওজন চার্ট",
    "WHO baby growth chart bangla",
    "শিশুর উচ্চতা বৃদ্ধির চার্ট",
    "শিশু বিশেষজ্ঞ ফেনী",
  ],
};

const WHO_SUMMARY_BENCHMARKS = [
  { ageBn: "জন্মের সময় (০ মাস)", boyWeight: "৩.৩ কেজি (২.৫ - ৪.৪)", girlWeight: "৩.২ কেজি (২.৪ - ৪.২)", boyHeight: "৪৯.৯ সেমি", girlHeight: "৪৯.১ সেমি" },
  { ageBn: "৩ মাস", boyWeight: "৬.৪ কেজি (৫.০ - ৮.০)", girlWeight: "৫.৮ কেজি (৪.৫ - ৭.৫)", boyHeight: "৬১.৪ সেমি", girlHeight: "৫৯.৮ সেমি" },
  { ageBn: "৬ মাস", boyWeight: "৭.৯ কেজি (৬.৪ - ৯.৮)", girlWeight: "৭.৩ কেজি (৫.৭ - ৯.৩)", boyHeight: "৬৭.৬ সেমি", girlHeight: "৬৫.৭ সেমি" },
  { ageBn: "৯ মাস", boyWeight: "৮.৯ কেজি (৭.২ - ১০.৯)", girlWeight: "৮.২ কেজি (৬.৫ - ১০.৪)", boyHeight: "৭২.০ সেমি", girlHeight: "৭০.১ সেমি" },
  { ageBn: "১ বছর (১২ মাস)", boyWeight: "৯.৬ কেজি (৭.৭ - ১১.৮)", girlWeight: "৮.৯ কেজি (৭.০ - ১১.৩)", boyHeight: "৭৫.৭ সেমি", girlHeight: "৭৪.০ সেমি" },
  { ageBn: "২ বছর (২৪ মাস)", boyWeight: "১২.২ কেজি (৯.৭ - ১৫.৩)", girlWeight: "১১.৫ কেজি (৯.০ - ১৪.৮)", boyHeight: "৮৭.৮ সেমি", girlHeight: "৮৬.৪ সেমি" },
  { ageBn: "৩ বছর (৩৬ মাস)", boyWeight: "১৪.৩ কেজি (১১.৩ - ১৮.৩)", girlWeight: "১৩.৯ কেজি (১০.৮ - ১৮.১)", boyHeight: "৯৬.১ সেমি", girlHeight: "৯৫.১ সেমি" },
  { ageBn: "৫ বছর (৬০ মাস)", boyWeight: "১৮.৩ কেজি (১৪.১ - ২৪.২)", girlWeight: "১৮.২ কেজি (১৩.৭ - ২৪.৯)", boyHeight: "১১০.০ সেমি", girlHeight: "১০৯.৪ সেমি" },
];

export default function ChildGrowthCalculatorPage() {
  const jsonLdData = generateChildGrowthJsonLd();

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
              { label: "শিশুর আদর্শ ওজন ও বৃদ্ধি ক্যালকুলেটর" },
            ]}
          />
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-background dark:from-blue-950/20 dark:via-cyan-950/10 dark:to-background py-8 sm:py-14 border-b border-border/60">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-[11px] sm:text-xs font-bold">
            <Baby className="h-3.5 w-3.5" />
            <span>শিশু স্বাস্থ্য ও পুষ্টি বিকাশ টুল</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-secondary dark:text-white tracking-tight">
            শিশুর বয়স অনুযায়ী আদর্শ ওজন ও উচ্চতা ক্যালকুলেটর{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-blue-600 dark:text-blue-400 font-bold mt-1">
              (Child Growth & Ideal Weight Calculator Bangladesh)
            </span>
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
            বিশ্ব স্বাস্থ্য সংস্থা (WHO) এর আন্তর্জাতিক মানদণ্ড অনুযায়ী ০ থেকে ৫ বছর বয়সী ছেলে ও মেয়ে শিশুর বয়স, ওজন ও উচ্চতা যাচাই করে শারীরিক বৃদ্ধি মূল্যায়ন করুন।
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 sm:space-y-12">
        {/* Sticky Tab Navigator */}
        <HealthToolsTabNav activeTool="child-growth" />

        {/* Interactive Calculator */}
        <section className="max-w-4xl mx-auto">
          <ChildGrowthCalculator />
        </section>

        {/* GEO BLUF Direct Answer Capsule */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-card border border-border/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            <span>WHO পেডিয়াট্রিক ওভারভিউ ও বৃদ্ধি মানদণ্ড (BLUF)</span>
          </div>
          <h2 className="font-heading font-bold text-lg sm:text-xl text-secondary dark:text-white">
            ০ থেকে ৫ বছর বয়সী শিশুর স্বাভাবিক ওজন কত হওয়া উচিত?
          </h2>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            বিশ্ব স্বাস্থ্য সংস্থার (WHO Child Growth Standards) ক্লিনিক্যাল নির্দেশিকা অনুযায়ী, জন্মকালে একটি পূর্ণমেয়াদী সুস্থ নবজাতকের গড় ওজন <strong>৩.২ থেকে ৩.৩ কেজি</strong> (স্বাভাবিক রেঞ্জ ২.৫ - ৪.৪ কেজি)। সাধারণত শিশুর ওজন ৫ মাসে দ্বিগুণ (গড়ে ৬.০ - ৭.০ কেজি) এবং ১ বছর বয়সে তিনগুণ (গড়ে ৮.৯ - ৯.৬ কেজি) হয়। ২ বছর বয়সে শিশুর গড় ওজন প্রায় ১২ কেজি এবং ৫ বছর বয়সে ১৮ কেজির কাছাকাছি পৌঁছায়। যদি শিশুর ওজন -2SD সীমার নিচে নেমে যায়, তবে তাকে চিকিৎসাগতভাবে আন্ডারওয়েট বিবেচনা করে পুষ্টি মূল্যায়ন করতে হয়।
          </p>
        </section>

        {/* WHO Standard Table */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              <Scale className="h-3.5 w-3.5" />
              <span>WHO আন্তর্জাতিক গ্রোথ স্ট্যান্ডার্ড রেফারেন্স চার্ট</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              বয়স অনুযায়ী ছেলে ও মেয়ে শিশুর আদর্শ ওজন ও গড় উচ্চতা
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              নিচের সারণিতে ০ থেকে ৫ বছর বয়সী সুস্থ শিশুদের মধ্যম আদর্শ ওজন, স্বাভাবিক ওজনের রেঞ্জ এবং মধ্যম উচ্চতা তুলে ধরা হলো:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border/60 bg-card shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-muted/70 text-secondary dark:text-white font-bold border-b border-border/60">
                <tr>
                  <th className="py-3 px-4">শিশুর বয়স</th>
                  <th className="py-3 px-4">ছেলে শিশুর আদর্শ ওজন (কেজি)</th>
                  <th className="py-3 px-4">মেয়ে শিশুর আদর্শ ওজন (কেজি)</th>
                  <th className="py-3 px-4">ছেলের গড় উচ্চতা</th>
                  <th className="py-3 px-4">মেয়ের গড় উচ্চতা</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 text-muted-foreground">
                {WHO_SUMMARY_BENCHMARKS.map((item, idx) => (
                  <tr key={idx} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-secondary dark:text-white">{item.ageBn}</td>
                    <td className="py-3.5 px-4 font-medium text-blue-600 dark:text-blue-400">{item.boyWeight}</td>
                    <td className="py-3.5 px-4 font-medium text-pink-600 dark:text-pink-400">{item.girlWeight}</td>
                    <td className="py-3.5 px-4">{item.boyHeight}</td>
                    <td className="py-3.5 px-4">{item.girlHeight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pediatrician Consultation CTA */}
        <section className="max-w-4xl mx-auto p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-card border border-blue-500/20 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-xs">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-4 text-center sm:text-left">
            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <Stethoscope className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white">
                শিশুর শারীরিক বৃদ্ধি ও পুষ্টি নিয়ে বিশেষজ্ঞ ডাক্তারের পরামর্শ চান?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xl">
                ফেনী সদরের অভিজ্ঞ শিশু রোগ বিশেষজ্ঞদের ওপিডি সিরিয়াল বুক করুন। হেলথ ক্লাবের মেম্বার কার্ডে শিশুদের রক্ত, প্রস্রাব ও রুটিন টেস্টে ১০-৩০% নিশ্চিত ছাড় উপভোগ করুন।
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/consultants/department/pediatrics"
            className={buttonVariants({
              size: "lg",
              className: "shrink-0 w-full sm:w-auto font-bold h-11 text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-md",
            })}
          >
            <span>শিশু বিশেষজ্ঞ ডাক্তারদের তালিকা</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </section>

        {/* Frequently Asked Questions */}
        <section className="max-w-4xl mx-auto space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>সাধারণ জিজ্ঞাসা ও উত্তর</span>
            </div>
            <h2 className="font-heading font-bold text-lg sm:text-2xl text-secondary dark:text-white">
              শিশুর বৃদ্ধি ও আদর্শ ওজন নিয়ে সচরাচর প্রশ্নসমূহ
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {CHILD_GROWTH_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-card border border-border/60 space-y-2 hover:border-blue-500/30 transition-colors"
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
          <HealthToolsNavGrid currentSlug="child-growth-calculator" />
        </div>
      </div>
    </div>
  );
}
