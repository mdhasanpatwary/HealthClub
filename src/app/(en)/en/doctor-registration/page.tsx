import type { Metadata } from "next";
import { Stethoscope, CheckCircle2, ShieldCheck } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import DoctorRegistrationForm from "@/app/(bn)/doctor-registration/DoctorRegistrationForm";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false;

const PAGE_URL = `${SITE_URL}/en/doctor-registration`;
const BN_URL = `${SITE_URL}/doctor-registration`;
const TITLE = "Doctor Chamber Registration in Feni | Health Club";
const DESC =
  "Register or update your BMDC-verified specialist doctor profile and chamber schedule in Feni Sadar on Health Club for free.";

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

export default function EnglishDoctorRegistrationPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: TITLE,
    url: PAGE_URL,
    description: DESC,
    inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
  };

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Doctors in Feni", href: "/en/consultants" },
              { label: "Doctor Registration" },
            ]}
          />
          <InlineLanguageLink href="/doctor-registration" targetLocale="bn" />
        </div>

        <header className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
            <Stethoscope className="h-3.5 w-3.5" />
            <span>BMDC Specialist Directory</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Register Your Doctor Profile &amp; Chamber Schedule
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            List your specialist qualifications, chamber visiting hours, and serial phone number in Feni&apos;s verified medical directory — 100% free.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-foreground">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card border border-border">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              100% Free Listing
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card border border-border">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              BMDC Verification Badge
            </span>
          </div>
        </header>

        <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs">
          <DoctorRegistrationForm />
        </div>
      </div>
    </div>
  );
}
