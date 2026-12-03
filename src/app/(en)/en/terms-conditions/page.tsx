import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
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

const PAGE_URL = `${SITE_URL}/en/terms-conditions`;
const BN_URL = `${SITE_URL}/terms-conditions`;
const TITLE = "Terms & Conditions | Health Club Feni";
const DESC =
  "Terms and conditions for using Health Club Feni digital membership cards, partner diagnostic discounts, and medical directory services.";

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

export default function EnglishTermsConditionsPage() {
  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Terms & Conditions" },
            ]}
          />
          <InlineLanguageLink href="/terms-conditions" targetLocale="bn" />
        </div>

        <header className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
            <FileText className="h-3.5 w-3.5" />
            <span>Terms of Service</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-muted-foreground">
            Please read these terms carefully before using Health Club Feni membership and directory services.
          </p>
        </header>

        <section className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-5 text-sm text-muted-foreground leading-relaxed">
          <div className="space-y-1.5">
            <h2 className="font-heading text-base font-bold text-foreground">1. Membership &amp; Discount Scope</h2>
            <p>
              Health Club member discounts (10-30%) apply strictly at contracted partner hospitals, diagnostic centers, and model pharmacies located in Feni Sadar upon presenting an active digital QR card before billing.
            </p>
          </div>
          <div className="space-y-1.5">
            <h2 className="font-heading text-base font-bold text-foreground">2. No Auto-Renewal Charges</h2>
            <p>
              Free membership is free for life. Premium annual membership (BDT 500/year) has no automatic renewal or hidden charges; if not renewed after 1 year, your account continues as an active Free membership.
            </p>
          </div>
          <div className="space-y-1.5">
            <h2 className="font-heading text-base font-bold text-foreground">3. Medical Disclaimer</h2>
            <p>
              Health Club is a healthcare information and discount membership platform, not a medical provider. Always consult a registered physician for diagnosis and treatment. See our{" "}
              <Link href="/en/editorial-policy" prefetch={false} className="text-primary font-semibold underline">
                Editorial Policy
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
