import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Clock,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Stethoscope,
  ShieldCheck,
  BookOpen,
  Info,
  HelpCircle,
  ArrowRight,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { ContentEngagementTracker } from "@/components/analytics/ContentEngagementTracker";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  ALL_DIAGNOSTIC_TESTS,
  getDiagnosticTestBySlug,
} from "@/data/diagnosticTestsCatalog";
import {
  ALL_DIAGNOSTIC_REPORTS,
  getTestReportBySlug,
} from "@/data/diagnosticTestReportsData";
import {
  generateTestReportMetadata,
  generateTestReportJsonLd,
} from "@/lib/seo/testReportSeo";
import { TestReportExplainer } from "@/components/diagnostic/TestReportExplainer";
import { NormalRangeTable } from "@/components/diagnostic/NormalRangeTable";
import { TestRedFlagsCard } from "@/components/diagnostic/TestRedFlagsCard";
import { NationalTestPriceMatrix } from "@/components/diagnostic/NationalTestPriceMatrix";
import { PremiumUpgradeCallout } from "@/components/membership/PremiumUpgradeCallout";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false; // Pure static SSG (zero ISR writes)

interface TestDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const catalogSlugs = ALL_DIAGNOSTIC_TESTS.map((t) => t.slug);
  const reportSlugs = ALL_DIAGNOSTIC_REPORTS.map((r) => r.slug);
  const allSlugs = Array.from(new Set([...catalogSlugs, ...reportSlugs]));

  return allSlugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: TestDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  return generateTestReportMetadata(slug);
}

export default async function TestDetailPage({ params }: TestDetailPageProps) {
  const { slug } = await params;
  const report = getTestReportBySlug(slug);
  const catalogItem = getDiagnosticTestBySlug(slug);

  if (!report && !catalogItem) {
    notFound();
  }

  const nameBn = report?.nameBn || catalogItem?.nameBn || "";
  const nameEn = report?.nameEn || catalogItem?.nameEn || "";
  const categoryNameBn = report?.categoryNameBn || catalogItem?.categoryNameBn || "";
  const specimenBn = report?.samplePreparation.sampleTypeBn || catalogItem?.specimenTypeBn || "";
  const fastingRequired = report?.samplePreparation.fastingRequired ?? catalogItem?.fastingRequired ?? false;
  const fastingDurationBn = report?.samplePreparation.fastingDurationBn || catalogItem?.fastingDurationBn;
  const deliveryTimeBn = report?.samplePreparation.deliveryTimeBn || catalogItem?.turnaroundTimeBn || "একই দিনে";
  const regularPrice = report?.regularPriceRangeBn || catalogItem?.regularPriceRangeBn || "৳৩০০ - ৳৬০০";
  const memberBenefit = report?.memberBenefitBn || catalogItem?.memberBenefitBn || "১০-৩০% মেম্বার ছাড়";
  const deptSlug = report?.relevantDepartmentSlug || catalogItem?.relevantDepartmentSlug || "medicine";
  const deptNameBn = report?.relevantDepartmentNameBn || catalogItem?.relevantDepartmentNameBn || "মেডিসিন";
  const bluf = report?.blufBn || catalogItem?.indicationBn || "";
  const guideSlug = catalogItem?.guideSlug;
  const guideTitleBn = catalogItem?.guideTitleBn;

  const jsonLd = generateTestReportJsonLd(slug);

  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentEngagementTracker
        contentType="test"
        slug={slug}
        title={nameBn}
        category={catalogItem?.category}
      />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Breadcrumbs + English Link */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "হোম", labelEn: "Home", href: "/" },
                { label: "ডায়াগনস্টিক টেস্ট ও প্রস্তুতি নির্দেশিকা", labelEn: "Diagnostic Tests", href: "/tests" },
                { label: nameBn, labelEn: nameEn },
              ]}
            />
            <Link
              href={`/en/tests/${slug}`}
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors shrink-0"
            >
              <span>English Version</span>
              <ArrowRight className="h-3.5 w-3.5 text-primary" />
            </Link>
          </div>

          {/* Hero Header Card */}
          <header className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-6 shadow-2xs">
            {/* Badges Row */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                  {categoryNameBn}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-xl text-xs font-medium bg-muted text-muted-foreground border border-border/60">
                  {specimenBn}
                </span>
                {fastingRequired ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{fastingDurationBn || "ফাস্টিং প্রয়োজন"}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>সাধারণ প্রস্তুতি (ফাস্টিং নেই)</span>
                  </span>
                )}
              </div>

              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-primary" />
                <span>রিপোর্ট ডেলিভারি: {deliveryTimeBn}</span>
              </span>
            </div>

            {/* Test Titles */}
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground leading-tight tracking-tight">
                {nameBn}
              </h1>
              <p className="text-sm sm:text-base font-mono text-muted-foreground font-medium">
                {nameEn} — Normal Range, Report Interpretation & Cost in Feni
              </p>
            </div>

            {/* Price & Health Club Member Benefit Row */}
            <div className="pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-xs text-muted-foreground">নিয়মিত বাজারদর (ফেনী সদর):</span>
                <p className="text-lg sm:text-xl font-bold font-mono text-foreground">
                  {regularPrice}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="text-left sm:text-right">
                  <span className="text-[11px] text-muted-foreground block">হেলথ ক্লাব সুবিধা:</span>
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-black bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 shadow-2xs">
                    <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{memberBenefit}</span>
                  </span>
                </div>

                <Link
                  prefetch={false}
                  href={`/register?plan=free&ref=test_${slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-all shadow-xs"
                >
                  <span>ফ্রি কার্ডে ছাড় নিন</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Guide Link (if present) */}
            {guideSlug && (
              <div className="pt-2">
                <Link
                  prefetch={false}
                  href={`/blog/${guideSlug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{guideTitleBn || "বিস্তারিত ব্লগ গাইড ও ল্যাব তুলনা পড়ুন"} &rarr;</span>
                </Link>
              </div>
            )}
          </header>

          {/* Direct Answer Capsule (BLUF) for AI & Search Snippets */}
          <section
            id="test-quick-summary"
            aria-label="টেস্ট পরিচিতি ও সারসংক্ষেপ"
            className="rounded-3xl border border-primary/25 bg-primary/5 p-5 sm:p-6 space-y-2.5"
          >
            <div className="flex items-center gap-2 text-primary font-bold text-xs">
              <Info className="h-4 w-4" />
              <span>একনজরে টেস্ট সারসংক্ষেপ (Quick Summary)</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-foreground leading-snug">
              {nameBn} নরমাল রেঞ্জ কত এবং কেন করা হয়?
              <span className="block text-xs sm:text-sm font-normal text-muted-foreground mt-0.5">
                {nameEn} — Normal Range, Cost &amp; Preparation
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
              {bluf}
            </p>
          </section>

          {/* 3-Tier National vs Local Price Matrix */}
          <NationalTestPriceMatrix
            testNameBn={nameBn}
            testNameEn={nameEn}
            regularPriceRangeBn={regularPrice}
            turnaroundTimeBn={deliveryTimeBn}
          />

          {/* Interactive Report Explainer (For Pillar Lab Reports) */}
          {report && (
            <section aria-label="ইন্টারঅ্যাক্টিভ রিপোর্ট ভ্যালু চেকার">
              <TestReportExplainer report={report} />
            </section>
          )}

          {/* Structured Normal Reference Range Table */}
          {report && report.parameters.length > 0 && (
            <section aria-label="স্বাভাবিক রেফারেন্স রেঞ্জ তালিকা">
              <NormalRangeTable
                parameters={report.parameters}
                testNameBn={report.nameBn}
              />
            </section>
          )}

          {/* Causes of High / Low Results (for pillar reports) */}
          {report && (
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-3">
                <h3 className="text-sm sm:text-base font-bold text-amber-800 dark:text-amber-300 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-amber-600" />
                  <span>{report.causesOfAbnormal.highTitleBn}</span>
                </h3>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  {report.causesOfAbnormal.highPointsBn.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-3">
                <h3 className="text-sm sm:text-base font-bold text-blue-800 dark:text-blue-300 flex items-center gap-2">
                  <Info className="h-4 w-4 text-blue-600" />
                  <span>{report.causesOfAbnormal.lowTitleBn}</span>
                </h3>
                <ul className="space-y-2 text-xs text-muted-foreground">
                  {report.causesOfAbnormal.lowPointsBn.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Patient Preparation & Specimen Instructions */}
          <section className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 space-y-4">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <span>রোগীর সঠিক পূর্বপ্রস্তুতি ও নমুনা প্রদানের নিয়ম</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-muted/60 border border-border/60 space-y-1">
                <span className="font-bold text-foreground block">ফাস্টিংয়ের নিয়ম:</span>
                <p className="text-muted-foreground">
                  {fastingRequired
                    ? fastingDurationBn || "৮ থেকে ১০ ঘণ্টা খালি পেটে থাকতে হবে।"
                    : "কোনো ফাস্টিং নেই, সাধারণ খাবারের পর পরীক্ষা করা যাবে।"}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-muted/60 border border-border/60 space-y-1">
                <span className="font-bold text-foreground block">নমুনার ধরন:</span>
                <p className="text-muted-foreground">{specimenBn}</p>
              </div>

              <div className="p-3 rounded-xl bg-muted/60 border border-border/60 space-y-1">
                <span className="font-bold text-foreground block">রিপোর্ট ডেলিভারি:</span>
                <p className="text-muted-foreground">{deliveryTimeBn}</p>
              </div>
            </div>

            {report?.samplePreparation.patientInstructionsBn && (
              <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                <span className="font-semibold text-foreground">নির্দেশনা: </span>
                {report.samplePreparation.patientInstructionsBn}
              </p>
            )}
          </section>

          {/* High-Converting Member Discount & Premium Upgrade Callout */}
          <PremiumUpgradeCallout
            context="test"
            itemName={nameBn}
            regularPriceRange={regularPrice}
            sourceSlug={`tests-${slug}`}
          />

          {/* Red Flags & Specialist Doctor Links */}
          {report ? (
            <TestRedFlagsCard
              redFlags={report.redFlags}
              departmentSlug={deptSlug}
              departmentNameBn={deptNameBn}
              testNameBn={nameBn}
            />
          ) : (
            <div className="rounded-2xl border border-border/80 bg-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-sm font-bold text-foreground">
                  ফেনী সদরে {deptNameBn} বিশেষজ্ঞ ডাক্তার খুঁজছেন?
                </h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  রিপোর্টে কোনো অস্বাভাবিকতা থাকলে ফেনীর রেজিস্টার্ড কনসালট্যান্টদের সিরিয়াল নিন।
                </p>
              </div>
              <Link
                prefetch={false}
                href={`/consultants?department=${deptSlug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary/90 transition-colors shrink-0"
              >
                <Stethoscope className="h-4 w-4" />
                <span>ডাক্তার তালিকা দেখুন</span>
              </Link>
            </div>
          )}

          {/* Lifestyle & Diet Tips (if pillar report) */}
          {report && report.lifestyleAndDietTips.length > 0 && (
            <section className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 dark:bg-emerald-950/20 p-5 sm:p-6 space-y-3">
              <h3 className="text-sm sm:text-base font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>রিপোর্ট স্বাভাবিক রাখতে প্রয়োজনীয় খাদ্যাভ্যাস ও পরামর্শ</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-foreground">
                {report.lifestyleAndDietTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Sponsored Ad Banner Unit */}
          <AdSenseUnit variant="banner" format="horizontal" />

          {/* FAQs Accordion */}
          {((report?.faqs && report.faqs.length > 0) || (catalogItem?.faqs && catalogItem.faqs.length > 0)) && (
            <section id="faq-section" className="space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-primary" />
                <span>{nameBn} সম্পর্কিত সাধারণ প্রশ্নোত্তর (FAQs)</span>
              </h3>

              <div className="space-y-3">
                {[...(report?.faqs || []), ...(catalogItem?.faqs || [])].map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-border/80 bg-card p-4 space-y-1.5 text-xs sm:text-sm"
                  >
                    <p className="font-bold text-foreground">প্রশ্ন: {faq.qBn}</p>
                    <p className="text-muted-foreground leading-relaxed">
                      উত্তর: {faq.aBn}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Medical Editorial Team Review Attribution Stamp */}
          <footer className="pt-6 border-t border-border/80 text-xs text-muted-foreground flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span>
                মেডিকেল তথ্য পর্যালোচনা করেছেন:{" "}
                <Link
                  prefetch={false}
                  href="/about-us"
                  className="font-bold text-foreground hover:text-primary transition-colors underline"
                >
                  হেলথ ক্লাব এডিটোরিয়াল টিম (Health Club Editorial Team)
                </Link>
              </span>
            </div>
            <p className="text-[11px]">
              সর্বশেষ আপডেট: মার্চ ২০২৬ | ক্লিনিক্যাল প্রটোকল: DGHS ও WHO স্ট্যান্ডার্ড
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
