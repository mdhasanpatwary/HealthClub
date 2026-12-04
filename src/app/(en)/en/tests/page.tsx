import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  FlaskConical,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  MapPin,
  ArrowRight,
  Info,
  Languages,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import {
  ALL_DIAGNOSTIC_TESTS,
  DIAGNOSTIC_CATEGORIES,
  getPopularDiagnosticTests,
} from "@/data/diagnosticTestsCatalog";
import {
  formatBdtRangeEn,
  toEnDiagnosticTestCardItem,
  generateEnTestsHubJsonLd,
} from "@/lib/seo/enTestReportSeo";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { EnTestsDirectory } from "@/app/(en)/en/tests/components/EnTestsDirectory";
import { TestsFaqSection } from "@/app/(bn)/tests/components/TestsFaqSection";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

export const metadata: Metadata = {
  title: "Diagnostic Lab Tests, Price List & Fasting Guide | Health Club",
  description:
    "Compare 60+ diagnostic lab tests in Feni Sadar: CBC, HbA1c, Thyroid TSH, Lipid Profile, Ultrasound, MRI & ECG rates, fasting prep, and 10-30% member discounts.",
  keywords: [
    "diagnostic lab tests feni",
    "cbc blood test price bangladesh",
    "mri cost feni sadar",
    "fasting blood sugar preparation",
    "health club diagnostic discount",
  ],
  alternates: buildCanonicalAlternates("/en/tests", {
    bnUrl: "/tests",
    enUrl: "/en/tests",
  }),
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    url: `${SITE_URL}/en/tests`,
    title: "Diagnostic Lab Tests, Price List & Fasting Guide | Health Club",
    description:
      "Search 60+ clinical pathology and radiology tests with market rates, sample prep, and 10-30% member discounts in Feni Sadar.",
    siteName: "Health Club (হেলথ ক্লাব)",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Diagnostic Lab Tests & Price List | Health Club",
    description:
      "60+ pathology & radiology tests with normal range guides, fasting rules, and 10-30% partner discounts.",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default function EnglishDiagnosticTestsPage() {
  const jsonLd = generateEnTestsHubJsonLd(ALL_DIAGNOSTIC_TESTS);
  const testCards = ALL_DIAGNOSTIC_TESTS.map(toEnDiagnosticTestCardItem);
  const categories = DIAGNOSTIC_CATEGORIES.map((c) => ({
    id: c.id,
    labelEn: c.labelEn,
  }));
  const popularTests = getPopularDiagnosticTests();

  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          {/* Breadcrumbs + Language Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Diagnostic Tests" },
              ]}
            />
            <Link
              href="/tests"
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors"
            >
              <Languages className="h-3.5 w-3.5 text-primary" />
              <span>বাংলায় পড়ুন</span>
            </Link>
          </div>

          {/* Hero Section */}
          <section className="space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                <FlaskConical className="h-3.5 w-3.5" />
                <span>Clinical Diagnostic &amp; Investigation Hub</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
                Diagnostic Lab Tests, Fee List &amp; Patient Preparation Guide
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
                Find clinical purpose, fasting rules, sample type, normal range guides, and{" "}
                <strong className="text-foreground font-semibold">Feni Sadar</strong> regular market
                rates for {ALL_DIAGNOSTIC_TESTS.length} essential pathology and radiology tests.
                Health Club members get{" "}
                <strong className="text-emerald-700 dark:text-emerald-400">
                  10-30% Member Discount
                </strong>{" "}
                at contracted partner labs in Feni Sadar.
              </p>
            </div>

            {/* Direct Answer Capsule (BLUF - Bottom Line Up Front for AI Search / GEO) */}
            <div
              id="tests-quick-summary"
              className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/20 p-4 sm:p-5 space-y-2"
            >
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-xs sm:text-sm">
                <Info className="h-4 w-4 shrink-0" />
                <span>At a Glance: Diagnostic Costs &amp; Member Benefits in Feni</span>
              </div>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                In Feni Sadar, routine blood tests like CBC cost BDT 400-550, Serum Creatinine BDT
                350-500, Lipid Profile BDT 1,000-1,500, Digital EEG BDT 1,800-2,800, 2D Echo BDT
                1,800-2,800, and 1.5T MRI BDT 6,000-8,500. Showing a Health Club digital card at
                contracted Feni Sadar partner diagnostic centers (Life Care, Imperial NeuroCare,
                Niramoy, Feni Max, Pacific) unlocks a guaranteed{" "}
                <strong>10-30% member discount</strong>.
              </p>
            </div>

            {/* Interactive Lab Test Discount & Cost Estimator Callout */}
            <div className="rounded-2xl border border-primary/25 bg-linear-to-r from-primary/10 via-primary/5 to-emerald-500/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Interactive Diagnostic Cost Calculator</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-foreground">
                  Calculate total lab fees and estimated 10-30% member savings before visiting the lab
                </p>
              </div>
              <Link
                href="/en/tools/test-calculator"
                prefetch={false}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-colors shrink-0 shadow-xs"
              >
                <span>Open Cost Calculator</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Essential Preparation Rules Summary Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-3.5 space-y-1">
                <div className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>Fasting Tests</span>
                </div>
                <p className="text-muted-foreground leading-snug">
                  8-12 hours overnight fasting required for FBS, Lipid Profile, and Endoscopy (plain
                  water only).
                </p>
              </div>

              <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-3.5 space-y-1">
                <div className="font-bold text-blue-800 dark:text-blue-300 flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>EEG &amp; X-Ray Prep</span>
                </div>
                <p className="text-muted-foreground leading-snug">
                  Keep hair oil-free for EEG; remove metal jewelry and watches before X-Ray, CT, or
                  MRI.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-3.5 space-y-1">
                <div className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Kidney &amp; eGFR</span>
                </div>
                <p className="text-muted-foreground leading-snug">
                  Stay normally hydrated; recent Serum Creatinine is required before Contrast CT or
                  MRI.
                </p>
              </div>

              <div className="rounded-2xl border border-purple-500/30 bg-purple-500/5 p-3.5 space-y-1">
                <div className="font-bold text-purple-800 dark:text-purple-300 flex items-center gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>Meds &amp; Biopsy</span>
                </div>
                <p className="text-muted-foreground leading-snug">
                  Inform the lab about antibiotics before Culture tests and blood thinners before
                  biopsy.
                </p>
              </div>
            </div>
          </section>

          {/* Interactive Search & Directory */}
          <section aria-label="Diagnostic test directory">
            <Suspense
              fallback={
                <div className="h-64 rounded-2xl border border-border/80 bg-card animate-pulse" />
              }
            >
              <EnTestsDirectory tests={testCards} categories={categories} />
            </Suspense>

            {/* Crawlable SEO & AI Index Links for all diagnostic tests */}
            <details className="mt-6 rounded-2xl border border-border/60 bg-card/60 px-4 py-3 text-xs">
              <summary className="cursor-pointer font-semibold text-foreground select-none">
                Complete Index of All {ALL_DIAGNOSTIC_TESTS.length} Diagnostic Tests &amp; Report
                Guides (Quick Links)
              </summary>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-1.5 text-muted-foreground">
                {ALL_DIAGNOSTIC_TESTS.map((test) => (
                  <li key={test.id}>
                    <Link
                      href={`/en/tests/${test.slug}`}
                      prefetch={false}
                      className="hover:text-primary hover:underline transition-colors"
                    >
                      {test.nameEn}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </section>

          {/* Popular Diagnostic Tests Comparison Table (GEO / AI Structured Extraction) */}
          <section aria-label="Popular diagnostic tests comparison table" className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <span>Popular Diagnostic Tests Price &amp; Preparation Table</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Quick comparison of regular market rates in Feni Sadar, preparation rules, and
                10-30% member discounts for high-demand tests.
              </p>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-muted/60 border-b border-border/80 text-foreground">
                      <th className="py-3 px-4 font-bold">Test Name</th>
                      <th className="py-3 px-4 font-bold">Category</th>
                      <th className="py-3 px-4 font-bold">Clinical Purpose</th>
                      <th className="py-3 px-4 font-bold">Preparation</th>
                      <th className="py-3 px-4 font-bold text-right">Regular Rate (Feni)</th>
                      <th className="py-3 px-4 font-bold text-center">Health Club Benefit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {popularTests.slice(0, 15).map((test) => (
                      <tr key={test.id} className="hover:bg-muted/30 transition-colors">
                        <td className="py-3 px-4 font-bold text-foreground">
                          <Link
                            href={`/en/tests/${test.slug}`}
                            prefetch={false}
                            className="hover:text-primary hover:underline transition-colors block"
                          >
                            {test.nameEn}
                          </Link>
                          <div className="text-[11px] font-mono font-normal text-muted-foreground">
                            {test.nameBn}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground">{test.categoryNameEn}</td>
                        <td className="py-3 px-4 text-muted-foreground max-w-xs">
                          {test.indicationEn}
                        </td>
                        <td className="py-3 px-4">
                          {test.fastingRequired ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-400">
                              Fasting Required
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400">
                              No Fasting
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-right font-mono font-bold text-foreground whitespace-nowrap">
                          {formatBdtRangeEn(test.regularPriceRangeBn)}
                        </td>
                        <td className="py-3 px-4 text-center whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-black bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                            10-30% Member Discount
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Sponsored Ad Banner Unit */}
          <AdSenseUnit variant="banner" format="horizontal" />

          {/* Comprehensive FAQ Section */}
          <TestsFaqSection locale="en" />

          {/* Membership Benefit & Doctor Referral CTA Banner */}
          <section className="rounded-3xl bg-linear-to-br from-primary/10 via-card to-emerald-500/10 border border-primary/20 p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Health Club Digital Membership Benefit</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Save 10-30% on Every Diagnostic Test in Feni Sadar
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Show your Health Club Digital Member Card at billing counters across contracted
                  partner diagnostic centers in Feni Sadar to get an instant{" "}
                  <strong>10-30% Member Discount</strong> on pathology, radiology, and imaging
                  tests.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/en/membership"
                  prefetch={false}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors shadow-xs"
                >
                  <span>Join Health Club</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/en/consultants"
                  prefetch={false}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-card text-foreground font-bold text-sm hover:bg-muted transition-colors"
                >
                  <span>Find Specialist Doctors</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Partner Facility & Geographic Scope Notice (Strict Compliance) */}
          <section className="rounded-2xl border border-border/80 bg-muted/40 p-5 space-y-2 text-xs sm:text-sm">
            <div className="flex items-center gap-2 font-bold text-foreground">
              <MapPin className="h-4 w-4 text-primary shrink-0" />
              <span>Geographic Scope of Partner Diagnostic Centers (Feni Sadar Only)</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Health Club&apos;s <strong>10-30% member discount</strong> applies strictly to
              contracted partner diagnostic centers and hospitals located within{" "}
              <strong>Feni Sadar</strong>. Health Club currently has no partner agreements with
              diagnostic centers outside Feni Sadar (e.g. Daganbhuiyan, Chhagalnaiya, Sonagazi,
              Parshuram, or Fulgazi) or government hospitals. Check our{" "}
              <Link
                href="/en/partner-hospitals"
                prefetch={false}
                className="text-primary font-semibold hover:underline"
              >
                Feni Sadar Partner Labs Directory
              </Link>{" "}
              before visiting.
            </p>
          </section>

          {/* Medical E-E-A-T Reviewer Badge & Editorial Policy */}
          <section className="rounded-2xl border border-border/60 bg-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-foreground">
                  Medically Reviewed by: Health Club Editorial Team
                </p>
                <p>
                  All clinical test parameters, preparations, and market rate ranges follow DGHS
                  and WHO diagnostic reference guidelines.
                </p>
              </div>
            </div>
            <Link
              href="/en/editorial-policy"
              prefetch={false}
              className="text-primary font-semibold hover:underline shrink-0"
            >
              Read Editorial Policy &rarr;
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}
