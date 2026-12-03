import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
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

const PAGE_URL = `${SITE_URL}/en/privacy-policy`;
const BN_URL = `${SITE_URL}/privacy-policy`;
const TITLE = "Privacy Policy | Health Club Feni";
const DESC =
  "Read Health Club Feni's privacy policy covering member registration data, digital QR card verification, analytics consent, and data protection.";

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

export default function EnglishPrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Privacy Policy" },
            ]}
          />
          <InlineLanguageLink href="/privacy-policy" targetLocale="bn" />
        </div>

        <header className="space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Privacy &amp; Data Protection</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground">
            Health Club Feni is committed to protecting the privacy and personal information of our members, patients, and partners.
          </p>
        </header>

        <section className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-5 text-sm text-muted-foreground leading-relaxed">
          <div className="space-y-1.5">
            <h2 className="font-heading text-base font-bold text-foreground">1. Information We Collect</h2>
            <p>
              When you register for a Health Club digital membership card, we collect your name, phone number, email address, and optional profile photo strictly to generate and verify your membership ID.
            </p>
          </div>
          <div className="space-y-1.5">
            <h2 className="font-heading text-base font-bold text-foreground">2. QR Card Verification</h2>
            <p>
              Scanning your digital QR code at a contracted Feni Sadar partner facility displays only your member name, ID, tier, and active status for discount verification.
            </p>
          </div>
          <div className="space-y-1.5">
            <h2 className="font-heading text-base font-bold text-foreground">3. Data Security &amp; Contact</h2>
            <p>
              We never sell personal data to third parties. For privacy inquiries or account deletion requests, email{" "}
              <a href={`mailto:${SITE_NAP.email}`} className="text-primary font-semibold underline">
                {SITE_NAP.email}
              </a>{" "}
              or visit our{" "}
              <Link href="/en/contact" prefetch={false} className="text-primary font-semibold underline">
                Contact Page
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
