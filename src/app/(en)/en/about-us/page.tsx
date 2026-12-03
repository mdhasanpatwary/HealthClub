import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Building2, HeartHandshake, Stethoscope, ArrowRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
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

const PAGE_URL = `${SITE_URL}/en/about-us`;
const BN_URL = `${SITE_URL}/about-us`;
const TITLE = "About Health Club Feni | Mission, Partner Network & Editorial Team";
const DESC =
  "Learn about Health Club Feni (healthclubfeni.com): our digital healthcare membership, 10-30% Feni Sadar partner discounts, and medical editorial standards.";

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

export default function EnglishAboutUsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: TITLE,
    url: PAGE_URL,
    description: DESC,
    inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
    mainEntity: {
      "@type": "Organization",
      name: "Health Club Feni",
      url: SITE_URL,
      email: SITE_NAP.email,
      telephone: SITE_NAP.hotlineE164,
      areaServed: "Feni, Bangladesh",
    },
  };

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "About Health Club" },
            ]}
          />
          <InlineLanguageLink href="/about-us" targetLocale="bn" />
        </div>

        <header className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>About Health Club Feni</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Making Quality Healthcare Accessible &amp; Affordable in Feni
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            <strong>Health Club (healthclubfeni.com)</strong> is a digital healthcare membership platform and medical directory in Feni Sadar, Bangladesh — not a gym or fitness center. We connect patients with BMDC-verified specialist doctors, 24/7 emergency ambulance and blood donor contacts, and{" "}
            <strong className="text-foreground">10-30% member discounts</strong> at contracted partner hospitals and diagnostic centers strictly inside Feni Sadar.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-2.5">
            <Building2 className="h-6 w-6 text-primary" />
            <h2 className="font-heading text-lg font-bold text-foreground">Feni Sadar Partner Network</h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Members enjoy 10-30% verified discounts on lab tests and hospital billing at contracted facilities in Feni Sadar.
            </p>
          </div>
          <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-2.5">
            <Stethoscope className="h-6 w-6 text-primary" />
            <h2 className="font-heading text-lg font-bold text-foreground">Verified Doctor Directory</h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Accurate chamber schedules, visiting hours, and direct serial hotlines for specialists across all major departments.
            </p>
          </div>
          <div className="rounded-2xl border border-border/80 bg-card p-6 space-y-2.5">
            <HeartHandshake className="h-6 w-6 text-primary" />
            <h2 className="font-heading text-lg font-bold text-foreground">Health Club Editorial Team</h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              All clinical guides, test reference ranges, and medicine sheets are reviewed by the Health Club Editorial Team against WHO and DGHS guidelines.
            </p>
          </div>
        </section>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/en/editorial-policy"
            prefetch={false}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark transition-colors"
          >
            <span>Read Our Editorial Policy</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/en/contact"
            prefetch={false}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-muted text-foreground text-xs font-bold transition-colors"
          >
            <span>Contact Support</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
