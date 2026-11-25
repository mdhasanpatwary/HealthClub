import type { Metadata } from "next";
import Link from "next/link";
import {
  FlaskConical, Sparkles, Clock, ShieldCheck, CheckCircle2,
  Building2, HelpCircle, ArrowRight, Stethoscope, Info, Calculator, Calendar,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import {
  ALL_DIAGNOSTIC_TESTS,
  getPopularDiagnosticTests,
  toDiagnosticTestCardItem,
} from "@/data/diagnosticTestsCatalog";
import { generateTestsHubJsonLd } from "./testsSeo";
import { TestDirectory } from "./components/TestDirectory";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "ডায়াগনস্টিক টেস্ট তালিকা ও খরচ | Diagnostic Tests Feni",
  description:
    "ডায়াগনস্টিক টেস্ট তালিকা (Diagnostic Tests in Feni): সিবিসি, ইউএসজি, সিটি স্ক্যান ও রক্তের পরীক্ষার সঠিক প্রস্তুতি ও খরচ। মেম্বার হলে ১০-৩০% ডিসকাউন্ট।",
  alternates: buildCanonicalAlternates(`${SITE_URL}/tests`),
  openGraph: {
    title: "ডায়াগনস্টিক টেস্ট ক্যাটালগ ও খরচ ২০২৬ | Diagnostic Lab Tests in Feni - হেলথ ক্লাব",
    description:
      "ফেনী সদরে ৬০+ প্যাথলজি ও রেডিওলজি পরীক্ষার সঠিক প্রস্তুতি, বাজারদর ও পার্টনার ল্যাব মেম্বার সুবিধা নির্দেশিকা। মেম্বার হলে ১০-৩০% ডিসকাউন্ট।",
    url: `${SITE_URL}/tests`,
    siteName: "হেলথ ক্লাব (Health Club)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "ডায়াগনস্টিক টেস্ট ক্যাটালগ ও পরীক্ষার প্রস্তুতি নির্দেশিকা - হেলথ ক্লাব",
    description:
      "৬০+ প্যাথলজি ও রেডিওলজি পরীক্ষার সঠিক প্রস্তুতি, বাজারদর ও ফেনী সদরের পার্টনার ল্যাব মেম্বার সুবিধা নির্দেশিকা।",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "ডায়াগনস্টিক টেস্ট ক্যাটালগ",
    "ফেনী ডায়াগনস্টিক টেস্ট খরচ",
    "diagnostic test in feni",
    "feni diagnostic lab test price",
    "সিরাম ক্রিয়েটিনিন টেস্ট খরচ",
    "eeg টেস্ট করতে কত টাকা লাগে",
    "জিএফআর টেস্ট খরচ কত",
    "হিস্টোপ্যাথলজি খরচ",
    "বিএমডি পরীক্ষা খরচ",
    "ইকো টেস্ট করতে কত টাকা লাগে",
    "কোলেস্টেরল পরীক্ষা খরচ কত",
    "ব্লাড টেস্ট প্রস্তুতি",
    "সিবিসি টেস্ট প্রাইস",
    "আল্ট্রাসনোগ্রাম খালি পেটে",
    "এমআরআই টেস্ট ফেনী",
    "সিটি স্ক্যান খরচ",
    "লিপিড প্রোফাইল ফাস্টিং",
    "ইউরিন কালচার টেস্ট",
    "থাইরয়েড হরমোন টেস্ট",
    "এইচবিএ১সি ডায়াবেটিস পরীক্ষা",
    "Health Club diagnostic catalog",
    "Feni lab test price list",
  ],
};

export default function TestsHubPage() {
  const tests = ALL_DIAGNOSTIC_TESTS;
  const jsonLdData = generateTestsHubJsonLd(tests);
  const popularTests = getPopularDiagnosticTests();
  const testCards = tests.map(toDiagnosticTestCardItem);

  return (
    <>
      <JsonLd data={jsonLdData} />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Breadcrumbs */}
          <Breadcrumbs
            items={[
              { label: "হোম", labelEn: "Home", href: "/" },
              { label: "ডায়াগনস্টিক টেস্ট ও প্রস্তুতি নির্দেশিকা", labelEn: "Diagnostic Tests & Lab Guide" },
            ]}
          />

          {/* Hero Section with BLUF Direct Answer Capsule */}
          <section className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                <FlaskConical className="h-3.5 w-3.5" />
                <span>ক্লিনিক্যাল ডায়াগনস্টিক ও ইনভেস্টিগেশন হাব</span>
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-foreground font-heading">
                ডায়াগনস্টিক টেস্ট ক্যাটালগ ও প্রস্তুতি গাইড{" "}
                <span className="block text-xl sm:text-2xl lg:text-3xl text-primary font-bold mt-1">
                  (Diagnostic Lab Tests & Price in Feni)
                </span>
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
                রক্ত পরীক্ষা, এক্স-রে, আল্ট্রাসাউন্ড বা এমআরআই করার পূর্বে সঠিক ফাস্টিং ও প্রস্তুতি জানা নির্ভুল রিপোর্টের পূর্বশর্ত। জেনে নিন ৬০+ সাধারণ পরীক্ষার ক্লিনিক্যাল উদ্দেশ্য, প্রস্তুতি নিয়ম ও ফেনী সদরের নির্ভরযোগ্য খরচ নির্দেশিকা।
              </p>
            </div>

            {/* Direct Answer Capsule (BLUF - Bottom Line Up Front for AI / GEO) */}
            <div
              id="tests-hub-bluf"
              className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/25 p-5 sm:p-6 space-y-2 shadow-2xs"
            >
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>সরাসরি উত্তর (BLUF — Bottom Line Up Front):</span>
              </div>
              <p className="text-sm sm:text-base font-medium text-foreground/90 leading-relaxed">
                ডায়াগনস্টিক পরীক্ষার নির্ভুলতা নিশ্চিত করতে ফাস্টিং রক্ত সুগারে ৮-১০ ঘণ্টা, লিপিড প্রোফাইলে ১০-১২ ঘণ্টা, পেটের আল্ট্রাসাউন্ডে ৬ ঘণ্টা খালি পেট ও পূর্ণ প্রস্রাবের বেগ এবং ভিডিও এন্ডোস্কোপিতে ৮ ঘণ্টা ফাস্টিং থাকা অপরিহার্য। তবে সাধারণ সিবিসি, ইসিজি বা থাইরয়েড টেস্টে কোনো ফাস্টিং প্রয়োজন নেই। হেলথ ক্লাব নিবন্ধিত রোগীরা ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টারগুলোতে সকল প্যাথলজি ও রেডিওলজি পরীক্ষায় নিশ্চিত ১০-৩০% মেম্বার ছাড় পান।
              </p>
            </div>

            {/* Interactive Calculator Callout Banner */}
            <div className="rounded-2xl border border-primary/20 bg-linear-to-r from-primary/10 via-emerald-500/5 to-transparent p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
              <div className="flex items-center gap-3 text-center sm:text-left">
                <div className="h-10 w-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Calculator className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-sm sm:text-base text-foreground">
                    একাধিক টেস্টের মোট খরচ ও মেম্বার সাশ্রয় হিসাব করতে চান?
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    আমাদের ইন্টারেক্টিভ ডায়াগনস্টিক ক্যালকুলেটরে এক ক্লিকে টেস্ট সিলেক্ট করে ১০-৩০% মেম্বার সাশ্রয় হিসাব করুন।
                  </p>
                </div>
              </div>
              <Link
                prefetch={false}
                href="/tools/test-calculator"
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold shadow-xs hover:bg-primary/90 transition-colors w-full sm:w-auto justify-center"
              >
                <span>ক্যালকুলেটর ওপেন করুন</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Essential Preparation Rules Summary Box */}
            <div
              id="tests-preparation-summary"
              className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 space-y-4 shadow-xs"
            >
              <div className="flex items-center gap-2 text-foreground font-bold text-base">
                <Clock className="h-4 w-4 text-primary" />
                <span>রোগীদের জন্য সাধারণ প্রস্তুতি নির্দেশিকা (Clinical Preparation Rules):</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-1">
                  <div className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5" />
                    <span>খালি পেটে থাকা (Fasting)</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-xs">
                    লিপিড প্রোফাইলে ১০-১২ ঘণ্টা এবং ফাস্টিং সুগারে ৮-১০ ঘণ্টা ফাস্টিং আবশ্যক। শুধু সাধারণ পানি পান করা যাবে।
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-purple-500/5 border border-purple-500/20 space-y-1">
                  <div className="font-bold text-purple-700 dark:text-purple-400 flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5" />
                    <span>ইইজি ও ইমেজিং (EEG & X-Ray)</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-xs">
                    ইইজির আগে শ্যাম্পু দিয়ে তেলমুক্ত চুল শুকিয়ে আসুন। এক্স-রে ও এমআরআই-এর পূর্বে সব ধাতব গয়না ও বেল্ট খুলে রাখুন।
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/20 space-y-1">
                  <div className="font-bold text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5" />
                    <span>কিডনি ও জিএফআর (Kidney Prep)</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-xs">
                    ক্রিয়েটিনিন ও জিএফআরের আগে অতিরিক্ত রেড মিট পরিহার করুন এবং স্বাভাবিক পানি পান করে ল্যাবে রক্ত দিন।
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-teal-500/5 border border-teal-500/20 space-y-1">
                  <div className="font-bold text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
                    <Info className="h-3.5 w-3.5" />
                    <span>ওষুধ ও বায়োপসি (Meds & Biopsy)</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-xs">
                    বিএমডি স্ক্যানের ২৪ ঘণ্টা আগে ক্যালসিয়াম ট্যাবলেট বন্ধ রাখুন। সার্জিক্যাল বায়োপসি দ্রুত ১০% ফরমালিনে পাঠাতে হয়।
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Search & Filter Catalog Component */}
          <section aria-label="ডায়াগনস্টিক টেস্ট ক্যাটালগ ও অনুসন্ধান" className="space-y-4">
            <TestDirectory tests={testCards} />

            {/* Crawlable SEO Link Index for All Diagnostic Tests (avoids extra client card bloat) */}
            <details className="rounded-2xl border border-border/70 bg-card p-4">
              <summary className="cursor-pointer list-none flex items-center justify-between text-xs sm:text-sm font-bold text-foreground">
                <span>সকল ডায়াগনস্টিক টেস্ট ও নরমাল রেঞ্জ সূচিপত্র ({testCards.length}টি পরীক্ষা)</span>
                <span className="text-xs font-semibold text-primary">সবগুলো দেখুন ▾</span>
              </summary>
              <nav aria-label="সকল ডায়াগনস্টিক টেস্ট তালিকা" className="mt-3 pt-3 border-t border-border/60">
                <ul className="flex flex-wrap gap-2">
                  {testCards.map((test) => (
                    <li key={test.id}>
                      <Link
                        href={`/tests/${test.slug}`}
                        prefetch={false}
                        className="inline-block rounded-lg border border-border/70 bg-muted/40 px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                      >
                        {test.nameBn}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>
          </section>

          {/* High Information Density Structured Comparison Table for AI Search Engines (GEO) */}
          <section
            aria-label="জনপ্রিয় ডায়াগনস্টিক টেস্ট সারসংক্ষেপ ও খরচের তুলনা"
            className="space-y-4"
          >
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <Building2 className="h-5 w-5 text-primary" />
                <span>জনপ্রিয় ডায়াগনস্টিক পরীক্ষা, প্রস্তুতি ও ফেনী সদরের খরচ তালিকা</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                ফেনী সদরের আধুনিক ডায়াগনস্টিক সেন্টারের নিয়মিত বাজার মূল্য পরিসীমা ও হেলথ ক্লাব মেম্বার সুবিধা সারসংক্ষেপ।
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 overflow-hidden shadow-xs bg-card">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-muted/80 text-foreground font-bold border-b border-border/80">
                    <tr>
                      <th scope="col" className="p-3 sm:p-4">পরীক্ষার নাম (Test Name)</th>
                      <th scope="col" className="p-3 sm:p-4">বিভাগ ও নমুনা</th>
                      <th scope="col" className="p-3 sm:p-4">ক্লিনিক্যাল উদ্দেশ্য</th>
                      <th scope="col" className="p-3 sm:p-4">পূর্ব প্রস্তুতি</th>
                      <th scope="col" className="p-3 sm:p-4 text-right">বাজারদর (ফেনী সদর)</th>
                      <th scope="col" className="p-3 sm:p-4 text-center">হেলথ ক্লাব সুবিধা</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {popularTests.slice(0, 15).map((test) => (
                      <tr key={test.id} className="hover:bg-muted/40 transition-colors">
                        <td className="p-3 sm:p-4 font-semibold text-foreground">
                          <div>{test.nameBn}</div>
                          <div className="text-[11px] text-muted-foreground font-mono">
                            {test.nameEn}
                          </div>
                        </td>
                        <td className="p-3 sm:p-4 text-muted-foreground">
                          <span className="font-medium text-foreground">{test.categoryNameBn}</span>
                          <span className="block text-[11px]">{test.specimenTypeBn}</span>
                        </td>
                        <td className="p-3 sm:p-4 text-muted-foreground max-w-xs leading-relaxed">
                          {test.indicationBn}
                        </td>
                        <td className="p-3 sm:p-4 text-muted-foreground max-w-xs">
                          <span
                            className={`inline-block font-semibold text-[11px] px-2 py-0.5 rounded-md ${
                              test.fastingRequired
                                ? "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                                : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                            }`}
                          >
                            {test.fastingRequired ? "ফাস্টিং প্রয়োজন" : "ফাস্টিং নেই"}
                          </span>
                          <span className="block text-[11px] mt-0.5">{test.preparationBn}</span>
                        </td>
                        <td className="p-3 sm:p-4 text-right font-mono font-bold text-foreground">
                          {test.regularPriceRangeBn}
                        </td>
                        <td className="p-3 sm:p-4 text-center">
                          {/* Strict compliance with pricing rule: NEVER show direct discounted taka amounts! */}
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 whitespace-nowrap">
                            {test.memberBenefitBn}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Conversational FAQ Section for Voice / AEO & GEO */}
          <section id="tests-faq-section" aria-label="সাধারণ প্রশ্নোত্তর" className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-primary" />
                <span>ডায়াগনস্টিক টেস্ট ও পরীক্ষা সংক্রান্ত সাধারণ প্রশ্নোত্তর (FAQ)</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                ল্যাব টেস্টের পূর্ব প্রস্তুতি, ফাস্টিং ও মেম্বার ছাড় সংক্রান্ত সবচেয়ে বেশি জিজ্ঞাসিত প্রশ্নের চিকিৎসাবিজ্ঞানের উত্তর।
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
                <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>সিবিসি রক্তের পরীক্ষায় কি ফাস্টিং (খালি পেট) থাকতে হয়?</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  না, কমপ্লিট ব্লাড কাউন্ট (CBC) টেস্টের জন্য খালি পেটে থাকার কোনো বাধ্যবাধকতা নেই। দিনের যেকোনো সময়ে স্বাভাবিক খাবার খেয়ে রক্ত দেওয়া যায়। তবে সাথে যদি ব্লাড সুগার বা লিপিড প্রোফাইল থাকে, তবে ফাস্টিং আবশ্যক।
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
                <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>এমআরআই পরীক্ষার সময় মেটাল বা ধাতব জিনিস কেন নিষিদ্ধ?</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  ১.৫ টেসলা এমআরআই মেশিন শক্তিশালী চৌম্বক ক্ষেত্র তৈরি করে। পেসমেকার, কৃত্রিম ধাতব জয়েন্ট, ঘড়ি বা বেল্ট থাকলে তা ম্যাগনেটে আকৃষ্ট হয়ে মারাত্মক দুর্ঘটনার ঝুঁকি তৈরি করে এবং ছবির স্বচ্ছতা নষ্ট করে।
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
                <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>হেলথ ক্লাব কার্ডে কোন কোন ডায়াগনস্টিক সেন্টারে মেম্বার ছাড় পাওয়া যায়?</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  ফেনী সদরের অনুমোদিত পার্টনার ডায়াগনস্টিক সেন্টার ও হাসপাতালগুলোতে (যেমন: লাইফ কেয়ার, ইমপেরিয়াল নিউরোকেয়ার, নিরাময় ডায়াগনস্টিক, ফেনী ম্যাক্স ও প্যাসিফিক হেলথ কেয়ার) সকল প্যাথলজি ও রেডিওলজি পরীক্ষায় নিশ্চিত ১০-৩০% মেম্বার ছাড় পাওয়া যায়।
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
                <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>ইউরিন কালচার টেস্টের আগে অ্যান্টিবায়োটিক বন্ধ রাখা কেন জরুরি?</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  অ্যান্টিবায়োটিক চলমান অবস্থায় প্রস্রাবের নমুনা দিলে ওষুধ ব্যাকটেরিয়া মেরে ফেলে বা বৃদ্ধি স্তব্ধ করে দেয়, ফলে কালচার প্লেটে জীবাণু জন্মায় না এবং রিপোর্ট ভুল নেগেটিভ আসার আশঙ্কা তৈরি হয়।
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
                <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>EEG টেস্ট করতে কত টাকা লাগে এবং কী কী প্রস্তুতি প্রয়োজন?</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  ফেনী সদরে ডিজিটাল ইইজি পরীক্ষার নিয়মিত বাজার খরচ সাধারণত ৳১,৮০০ থেকে ৳২,৮০০ টাকা। হেলথ ক্লাব মেম্বাররা ডিজিটাল কার্ড দেখালে নির্ধারিত ১০-৩০% মেম্বার ছাড় পান। পরীক্ষার আগের রাতে শ্যাম্পু দিয়ে চুল তেলমুক্ত ও পরিষ্কার রাখা আবশ্যক।
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
                <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>সিরাম ক্রিয়েটিনিন, জিএফআর ও কোলেস্টেরল পরীক্ষা খরচ কত?</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  ফেনীতে সিরাম ক্রিয়েটিনিন টেস্ট খরচ ৳৩৫০-৳৫০০, জিএফআর (eGFR) ৳৪০০-৳৬০০ এবং কোলেস্টেরল ও লিপিড প্রোফাইল টেস্টের নিয়মিত খরচ ৳১,০০০-৳১,৫০০ টাকা। হেলথ ক্লাব মেম্বারশিপে প্রতিটিতে নিশ্চিত ১০-৩০% মেম্বার ছাড় পাওয়া যায়।
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
                <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>ইকো টেস্ট, হিস্টোপ্যাথলজি ও বিএমডি পরীক্ষা করতে কত খরচ হয়?</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  ২ডি কালার ডপলার ইকো টেস্টে খরচ হয় ৳১,৮০০-৳২,৮০০, হিস্টোপ্যাথলজি বায়োপসিতে ৳১,৫০০-৳৩,০০০ এবং বিএমডি ডেক্সা স্ক্যানে খরচ হয় ৳২,০০০-৳৩,২০০ টাকা। ফেনী সদরের পার্টনার ল্যাবগুলোতে হেলথ ক্লাব মেম্বাররা ১০-৩০% ছাড় পান।
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
                <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>ডায়াগনস্টিক টেস্টের আগে কোন কোন পরীক্ষায় ফাস্টিং বাধ্যতামূলক?</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  ফাস্টিং ব্লাড সুগার (FBS), লিপিড প্রোফাইল (১০-১২ ঘণ্টা ফাস্টিং), পেটের আল্ট্রাসনোগ্রাম (৬ ঘণ্টা ফাস্টিং), ভিডিও এন্ডোস্কোপি (৮ ঘণ্টা ফাস্টিং) এবং কন্ট্রাস্ট সিটি স্ক্যানের পূর্বে খালি পেটে থাকা অপরিহার্য। তবে সাধারণ সিবিসি, ইসিজি বা ডেঙ্গু টেস্টে ফাস্টিং লাগে না।
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
                <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>পেটের আল্ট্রাসনোগ্রামের আগে কেন পানি খেয়ে প্রস্রাবের বেগ রাখতে হয়?</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  মূত্রথলি তরল প্রস্রাবে পূর্ণ থাকলে তা সোনোগ্রাফিক উইন্ডো হিসেবে কাজ করে, যার ফলে তলপেটের মূত্রথলি, জরায়ু, ওভারি বা প্রোস্টেটের ছবি নিখুঁত ও পরিষ্কার দেখা যায়।
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
                <h3 className="text-sm font-bold text-foreground flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>টেস্টের রিপোর্ট কত দ্রুত সরবরাহ করা হয়?</span>
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  রুটিন সিবিসি, ব্লাড সুগার, ক্রিয়েটিনিন ও ইসিজির রিপোর্ট সাধারণত ১ থেকে ৪ ঘণ্টার মধ্যে পাওয়া যায়। তবে কালচার ও বায়োপসি পরীক্ষার জন্য যথাক্রমে ৪৮ ঘণ্টা ও ৫-৭ দিন সময় প্রয়োজন।
                </p>
              </div>
            </div>
          </section>

          {/* Membership Benefit & Doctor Referral CTA Banner */}
          <section className="rounded-3xl border border-primary/20 bg-linear-to-br from-primary/10 via-background to-emerald-500/10 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary border border-primary/30">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>হেলথ ক্লাব ডিজিটাল মেম্বার কার্ড</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-foreground">
                ফেনী সদরে টেস্ট খরচে সাশ্রয় করুন ১০-৩০% মেম্বার ছাড়
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                একটি হেলথ ক্লাব মেম্বারশিপে আপনি ও আপনার পরিবার ফেনী সদরের শীর্ষ ডায়াগনস্টিক ল্যাবগুলোতে বছরজুড়ে সকল প্যাথলজি ও রেডিওলজি টেস্টে নিশ্চিত মেম্বার ছাড় ও অগ্রাধিকার সিরিয়াল সুবিধা উপভোগ করতে পারবেন।
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <Link
                prefetch={false}
                href="/membership"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-all shadow-xs group"
              >
                <span>মেম্বারশিপ গ্রহণ করুন</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                prefetch={false}
                href="/consultants"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl border border-border bg-background hover:bg-muted text-foreground font-bold text-sm transition-colors"
              >
                <Stethoscope className="h-4 w-4 text-primary" />
                <span>বিশেষজ্ঞ ডাক্তার খুঁজুন</span>
              </Link>
            </div>
          </section>

          {/* Partner Facility & Geographic Scope Notice */}
          <section className="rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6 space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base">
              <Building2 className="h-5 w-5" />
              <span>চুক্তিভুক্ত পার্টনার ডায়াগনস্টিক সুবিধা ও ভৌগোলিক পরিধি (ফেনী সদর)</span>
            </div>
            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium">
              হেলথ ক্লাব বর্তমানে শুধুমাত্র <strong>ফেনী সদর</strong> অঞ্চলে অনুমোদিত ও চুক্তিভুক্ত বেসরকারি হাসপাতাল ও ডায়াগনস্টিক সেন্টারের সাথে সরাসরি পার্টনারশিপ পরিচালনা করছে। দাগনভূঞা, ছাগলনাইয়া, সোনাগাজী, পরশুরাম বা ফুলগাজী উপজেলায় হেলথ ক্লাবের কোনো চুক্তিভুক্ত প্রতিষ্ঠান নেই; তবে ফেনী সদরের পার্টনার ল্যাবে সেবা গ্রহণকারী সকল মেম্বার নিশ্চিত <strong>১০-৩০% ছাড়</strong> সুবিধা উপভোগ করতে পারবেন।
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                prefetch={false}
                href="/partner-hospitals"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary hover:underline"
              >
                <span>ফেনী সদরের পার্টনার ডায়াগনস্টিক সেন্টারের তালিকা দেখুন</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>

          {/* Medical E-E-A-T Reviewer Badge & Editorial Policy */}
          <section className="rounded-2xl border border-border/80 bg-muted/30 p-5 sm:p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-foreground">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>মেডিকেল তথ্য পর্যালোচনা করেছেন: <strong>হেলথ ক্লাব এডিটোরিয়াল টিম</strong></span>
              </div>
              <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                <Calendar className="h-3 w-3" />
                <span>সর্বশেষ হালনাগাদ: নভেম্বর ২০২৬</span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              এই নির্দেশিকায় পরিবেশিত সকল ক্লিনিক্যাল তথ্য বাংলাদেশ মেডিকেল অ্যান্ড ডেন্টাল কাউন্সিল (BMDC) প্রণীত গাইডলাইন এবং বিশ্ব স্বাস্থ্য সংস্থা (WHO)-এর আন্তর্জাতিক ক্লিনিক্যাল প্রোটোকল পর্যালোচনার মাধ্যমে প্রস্তুত করা হয়েছে। হেলথ ক্লাব নিবন্ধিত চিকিৎসক প্যানেল দ্বারা বিষয়বস্তুর নিয়মিত তথ্য যাচাই ও সত্যতা নিশ্চিত করা হয়।
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
              <Link
                prefetch={false}
                href="/editorial-policy"
                className="font-bold text-primary hover:underline flex items-center gap-1"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>আমাদের এডিটোরিয়াল ও ফ্যাক্ট-চেকিং নীতিমালা পড়ুন</span>
              </Link>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">
                জরুরি স্বাস্থ্য পরামর্শের বিকল্প নয়; যেকোনো গুরুতর লক্ষণে সরাসরি হাসপাতালে যান।
              </span>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
