import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  FlaskConical,
  ArrowRight,
  ShieldCheck,
  Clock,
  Calculator,
  Info,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { ALL_DIAGNOSTIC_TESTS, DIAGNOSTIC_CATEGORIES } from "@/data/diagnosticTestsCatalog";
import { toEnDiagnosticTestCardItem, generateEnTestsHubJsonLd } from "@/lib/seo/enTestReportSeo";
import { EnTestsDirectory } from "./components/EnTestsDirectory";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)

const enHubUrl = `${SITE_URL}/en/tests`;
const bnHubUrl = `${SITE_URL}/tests`;

export const metadata: Metadata = {
  title: "Diagnostic Test Prices & Normal Ranges BD | Health Club",
  description:
    "Browse 120+ diagnostic lab tests in Bangladesh & Feni: CBC, TSH, Lipid Profile, HbA1c, MRI & Ultrasound prices, fasting prep & 10-30% member discounts.",
  alternates: buildCanonicalAlternates(enHubUrl, { bnUrl: bnHubUrl, enUrl: enHubUrl }),
  openGraph: {
    title: "Diagnostic Lab Test Prices, Normal Ranges & Prep | Health Club",
    description:
      "Compare diagnostic pathology, hormone, imaging & cardiac test costs in Feni and Bangladesh with fasting preparation and 10-30% Health Club member discounts.",
    url: enHubUrl,
    siteName: "Health Club Feni",
    type: "website",
    locale: "en_BD",
    alternateLocale: ["bn_BD"],
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Diagnostic Lab Test Prices & Normal Ranges | Health Club",
    description:
      "120+ diagnostic tests with reference ranges, fasting instructions & 10-30% member discounts in Feni Sadar.",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "diagnostic test price in bangladesh",
    "pathology lab test cost in feni",
    "cbc test normal range and price",
    "thyroid tsh test cost bangladesh",
    "mri ct scan price feni",
    "Health Club diagnostic directory",
  ],
};

export default function EnglishTestsHubPage() {
  const tests = ALL_DIAGNOSTIC_TESTS;
  const jsonLd = generateEnTestsHubJsonLd(tests);
  const enTestCards = tests.map(toEnDiagnosticTestCardItem);
  const enCategories = DIAGNOSTIC_CATEGORIES.map((cat) => ({
    id: cat.id,
    labelEn: cat.labelEn,
  }));

  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Diagnostic Tests" },
              ]}
            />
            <InlineLanguageLink href="/tests" targetLocale="bn" />
          </div>

          <header className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
              <FlaskConical className="h-3.5 w-3.5" />
              <span>Diagnostic Lab Directory (English Edition)</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
              Diagnostic Lab Test Prices, Normal Ranges &amp; Preparation Guide
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Verified reference guide for {tests.length}+ pathology, hormone, ultrasound, cardiac, and radiology tests in Feni &amp; Bangladesh. Health Club members receive{" "}
              <strong className="text-foreground">10-30% instant discounts</strong> at contracted partner diagnostic centers in Feni Sadar.
            </p>
          </header>

          {/* Interactive Calculator Callout Banner (matching /tests) */}
          <div className="rounded-2xl border border-primary/20 bg-linear-to-r from-primary/10 via-emerald-500/5 to-transparent p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="h-10 w-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-xs">
                <Calculator className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-sm sm:text-base text-foreground">
                  Want to Estimate Total Cost &amp; Member Savings?
                </h2>
                <p className="text-xs text-muted-foreground">
                  Select multiple lab tests in one click to calculate 10-30% Health Club member savings.
                </p>
              </div>
            </div>
            <Link
              prefetch={false}
              href="/en/tools/test-calculator"
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold shadow-xs hover:bg-primary/90 transition-colors w-full sm:w-auto justify-center"
            >
              <span>Open Test Calculator</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Searchable Interactive Directory (supports ?search= & ?q= from WebSite SearchAction) */}
          <Suspense fallback={<div className="h-96 animate-pulse bg-muted/20 rounded-2xl" />}>
            <EnTestsDirectory tests={enTestCards} categories={enCategories} />
          </Suspense>

          {/* Essential Preparation Rules Summary Box (matching /tests) */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-foreground font-bold text-base">
              <Clock className="h-4 w-4 text-primary" />
              <span>Clinical Preparation Rules for Patients</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-1">
                <div className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5" />
                  <span>Fasting Requirements</span>
                </div>
                <p className="text-muted-foreground leading-relaxed text-xs">
                  10–12 hours fasting for Lipid Profile and 8–10 hours for Fasting Blood Sugar. Plain water is allowed.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-purple-500/5 border border-purple-500/20 space-y-1">
                <div className="font-bold text-purple-700 dark:text-purple-400 flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5" />
                  <span>EEG &amp; Imaging</span>
                </div>
                <p className="text-muted-foreground leading-relaxed text-xs">
                  Wash hair without oil before EEG. Remove all metallic jewelry and belts before X-Ray or MRI scans.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/20 space-y-1">
                <div className="font-bold text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5" />
                  <span>Kidney &amp; eGFR Prep</span>
                </div>
                <p className="text-muted-foreground leading-relaxed text-xs">
                  Avoid heavy red meat meals before Serum Creatinine &amp; eGFR testing and stay normally hydrated.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-teal-500/5 border border-teal-500/20 space-y-1">
                <div className="font-bold text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5" />
                  <span>Meds &amp; Biopsy</span>
                </div>
                <p className="text-muted-foreground leading-relaxed text-xs">
                  Pause calcium tablets 24 hours before BMD scan. Send surgical biopsy samples promptly in 10% formalin.
                </p>
              </div>
            </div>
          </div>

          <AdSenseUnit variant="banner" format="horizontal" />

          <footer className="pt-6 border-t border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span>
                Medically Reviewed by{" "}
                <Link href="/about-us" prefetch={false} className="font-bold text-foreground underline">
                  Health Club Editorial Team
                </Link>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-primary" />
                Feni Sadar Partner Labs
              </span>
              <Link href="/tests" prefetch={false} className="font-semibold text-primary hover:underline inline-flex items-center gap-1">
                <span>Bengali Catalog</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
}
