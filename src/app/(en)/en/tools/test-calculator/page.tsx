import type { Metadata } from "next";
import Link from "next/link";
import {
  Calculator,
  ShieldCheck,
  Languages,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import EnDiagnosticCostCalculator from "./components/EnDiagnosticCostCalculator";
import {
  SITE_URL,
  SITE_NAP,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false;

const PAGE_URL = `${SITE_URL}/en/tools/test-calculator`;
const BN_URL = `${SITE_URL}/tools/test-calculator`;

const EN_CALCULATOR_FAQS = [
  {
    q: "How accurate are the diagnostic test prices in the Feni calculator?",
    a: "All regular fees reflect standard 2026 private hospital and diagnostic center market ranges in Feni Sadar (BDT). Actual charges can vary slightly depending on laboratory reagents, imaging contrast dye requirements, or specialized equipment.",
  },
  {
    q: "How much can Health Club members save on diagnostic tests in Feni Sadar?",
    a: "Active Health Club cardholders receive a verified 10-30% Member Discount when completing blood, urine, X-ray, ultrasonography, ECG, or MRI tests at contracted partner facilities in Feni Sadar.",
  },
  {
    q: "Do these 10-30% member discounts work in upazila labs outside Feni Sadar?",
    a: "No. Contracted partner discounts currently apply strictly inside Feni Sadar partner hospitals and diagnostic centers. Patients from Daganbhuiyan, Chhagalnaiya, Sonagazi, Fulgazi, or Parshuram receive full member benefits upon visiting our Feni Sadar partner centers.",
  },
  {
    q: "Can I understand what each diagnostic test means before booking?",
    a: "Yes. Visit our English Diagnostic & Lab Test Encyclopedia (/en/tests) to read normal reference ranges, preparation instructions, and fasting requirements for every listed pathology and radiology test.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const title = "Diagnostic Test Cost & Savings Calculator Feni (EN) | Health Club";
  const description =
    "Calculate regular BDT medical test costs in Feni Sadar (CBC, HbA1c, Lipid, X-Ray, USG, MRI) and check your 10-30% Health Club partner member savings before visiting.";

  return {
    title,
    description,
    keywords: [
      "diagnostic test price feni calculator",
      "blood test cost bangladesh feni",
      "mri xray ultrasound cost feni",
      "health club 10-30% discount calculator",
      "medical test budget planner feni",
    ],
    alternates: buildCanonicalAlternates(PAGE_URL, {
      bnUrl: BN_URL,
      enUrl: PAGE_URL,
    }),
    openGraph: {
      title,
      description,
      url: PAGE_URL,
      siteName: SITE_NAP.nameEn,
      type: "website",
      locale: SITE_LOCALE_CONFIG.en.ogLocale,
      alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export default function EnglishTestCostCalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${PAGE_URL}#webapp`,
        name: "Feni Diagnostic Test Cost & Savings Calculator",
        url: PAGE_URL,
        applicationCategory: "HealthApplication",
        operatingSystem: "Any",
        inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
        description:
          "Interactive calculator estimating regular BDT diagnostic test fees in Feni Sadar and calculating 10-30% Health Club member savings.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "BDT",
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Diagnostic Test Cost Calculator in Feni (English)",
        inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
        reviewedBy: {
          "@type": "Organization",
          name: "Health Club Editorial Team",
          url: `${SITE_URL}/about-us`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
          { "@type": "ListItem", position: 2, name: "Health Tools", item: `${SITE_URL}/en/health-tools` },
          { "@type": "ListItem", position: 3, name: "Test Cost Calculator", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
        mainEntity: EN_CALCULATOR_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Health Tools", href: "/en/health-tools" },
                { label: "Test Cost Calculator" },
              ]}
            />
            <Link
              href="/tools/test-calculator"
              prefetch={false}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors"
            >
              <Languages className="h-3.5 w-3.5" />
              বাংলা ভার্সন দেখুন
            </Link>
          </div>

          <section className="rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50/70 via-background to-teal-50/40 p-6 sm:p-10 space-y-4">
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 border-emerald-200">
              <Calculator className="h-3.5 w-3.5 mr-1.5" />
              2026 Feni Diagnostic Budget Tool
            </Badge>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Diagnostic Test Cost & Savings Calculator (Feni Sadar)
            </h1>

            <p className="max-w-3xl text-base text-muted-foreground leading-relaxed">
              <strong>Quick Overview:</strong> Select multiple blood tests, hormone panels, X-rays, ultrasounds,
              or cardiac investigations prescribed by your doctor to preview regular BDT fees in Feni Sadar and
              estimate your <strong>10-30% Health Club Member Discount</strong> at contracted Feni Sadar partner
              diagnostic centers.
            </p>
          </section>

          <EnDiagnosticCostCalculator />

          <section className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
              <div className="text-sm text-emerald-950">
                <p className="font-bold">10-30% Member Discounts Apply Strictly at Feni Sadar Partners</p>
                <p className="text-muted-foreground">
                  Browse verified partner hospitals & labs or read normal reference ranges in English before going.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/en/partner-hospitals"
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                Feni Sadar Partners
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/en/tests"
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground hover:border-emerald-300"
              >
                English Lab Test Guides
              </Link>
            </div>
          </section>

          <section id="faq-section" className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-emerald-600" />
              <h2 className="text-2xl font-bold text-foreground">
                Frequently Asked Questions (Diagnostic Cost Calculator)
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EN_CALCULATOR_FAQS.map((faq) => (
                <div key={faq.q} className="rounded-2xl border border-border bg-card p-5 space-y-2">
                  <h3 className="font-bold text-base text-foreground">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
