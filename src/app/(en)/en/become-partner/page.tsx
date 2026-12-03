import type { Metadata } from "next";
import { Building2, ShieldCheck, CheckCircle2 } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import PartnerRequestForm from "@/app/(bn)/become-partner/PartnerRequestForm";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import { toAsciiDigits } from "@/lib/seo/bilingualProfileHelper";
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

const PAGE_URL = `${SITE_URL}/en/become-partner`;
const BN_URL = `${SITE_URL}/become-partner`;
const TITLE = "Become a Healthcare Partner in Feni Sadar | Health Club";
const DESC =
  "Partner your hospital, diagnostic center, or model pharmacy in Feni Sadar with Health Club to reach digital members and grow patient referrals.";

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

export default async function EnglishBecomePartnerPage() {
  const contact = await getCachedContactSettings();
  const hotline = toAsciiDigits(contact.whatsapp || contact.hotline || SITE_NAP.hotlineLocal);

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

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Partner Hospitals", href: "/en/partner-hospitals" },
              { label: "Become a Partner" },
            ]}
          />
          <InlineLanguageLink href="/become-partner" targetLocale="bn" />
        </div>

        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
            <Building2 className="h-3.5 w-3.5" />
            <span>Feni Sadar Partner Network</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Become an Official Health Club Partner Facility
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Private hospitals, diagnostic centers, and model pharmacies in Feni Sadar can join Health Club&apos;s verified partner network with zero setup cost.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-foreground">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card border border-border">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              Zero Listing Fee
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card border border-border">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Instant QR Verification Portal
            </span>
          </div>
        </header>

        <div className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs">
          <PartnerRequestForm hotline={hotline} />
        </div>
      </div>
    </div>
  );
}
