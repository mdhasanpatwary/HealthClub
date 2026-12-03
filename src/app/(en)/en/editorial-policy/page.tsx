import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, BookOpen, CheckCircle2, ArrowRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false;

const PAGE_URL = `${SITE_URL}/en/editorial-policy`;
const BN_URL = `${SITE_URL}/editorial-policy`;
const TITLE = "Medical Editorial Policy & Fact-Checking | Health Club";
const DESC =
  "How the Health Club Editorial Team researches, verifies, and updates medical guides, diagnostic test ranges, medicine safety sheets, and doctor directories.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: buildCanonicalAlternates(PAGE_URL, { bnUrl: BN_URL, enUrl: PAGE_URL }),
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PAGE_URL,
    siteName: "Health Club Feni",
    type: "website",
    locale: SITE_LOCALE_CONFIG.en.ogLocale,
    alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default function EnglishEditorialPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: TITLE,
    url: PAGE_URL,
    description: DESC,
    inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
    reviewedBy: {
      "@type": "Organization",
      name: "Health Club Editorial Team",
      url: `${SITE_URL}/en/about-us`,
    },
  };

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Editorial Policy" },
            ]}
          />
          <InlineLanguageLink href="/editorial-policy" targetLocale="bn" />
        </div>

        <header className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Medical E-E-A-T &amp; Fact-Checking</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Medical Editorial Policy &amp; Fact-Checking Standards
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Every medical guide, diagnostic test explainer, medicine dosage summary, and directory listing on Health Club is reviewed by the{" "}
            <strong className="text-foreground">Health Club Editorial Team</strong>.
          </p>
        </header>

        <section className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-5 text-sm text-muted-foreground leading-relaxed">
          <div className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-foreground flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span>1. Evidence-Based Clinical Sources</span>
            </h2>
            <p>
              Clinical reference ranges, symptom red flags, and medicine safety guidance follow World Health Organization (WHO), Directorate General of Health Services (DGHS Bangladesh), British National Formulary (BNF), and BMDC standards.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-foreground flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span>2. Strict Partner &amp; Geographic Accuracy</span>
            </h2>
            <p>
              Health Club partner discounts (10-30%) are verified against active contracts strictly within Feni Sadar. Public government hospitals and non-partner clinics are never mislabeled as discount partners.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-heading text-lg font-bold text-foreground flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span>3. Educational Purpose Disclaimer</span>
            </h2>
            <p>
              Information published on Health Club is for patient education and healthcare navigation only and does not replace a licensed physician&apos;s consultation, diagnosis, or prescription.
            </p>
          </div>
        </section>

        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <Link href="/en/about-us" prefetch={false} className="text-sm font-bold text-primary hover:underline inline-flex items-center gap-1">
            <span>Learn more about Health Club</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
