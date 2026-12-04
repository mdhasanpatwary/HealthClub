import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  QrCode,
  TrendingUp,
  Percent,
  PhoneCall,
  MapPin,
  Sparkles,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import PartnerRequestForm from "@/app/(bn)/become-partner/PartnerRequestForm";
import BecomePartnerFaqAccordion from "@/app/(bn)/become-partner/BecomePartnerFaqAccordion";
import CommunityNetworkCTA from "@/components/common/CommunityNetworkCTA";
import { buildEnBecomePartnerJsonLd } from "@/app/(bn)/become-partner/becomePartnerSeo";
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
export const revalidate = false; // Pure static SSG (zero ISR writes)

const PAGE_URL = `${SITE_URL}/en/become-partner`;
const BN_URL = `${SITE_URL}/become-partner`;
const TITLE = "Become a Healthcare Partner in Feni Sadar | Health Club";
const DESC =
  "Partner your hospital, diagnostic center, or model pharmacy in Feni Sadar with Health Club to reach digital members and grow patient referrals.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: buildCanonicalAlternates(PAGE_URL, { bnUrl: BN_URL, enUrl: PAGE_URL }),
  keywords: [
    "feni hospital partnership",
    "become partner hospital feni",
    "diagnostic center listing feni",
    "feni medical lab partnership",
    "health club partner onboarding",
  ],
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PAGE_URL,
    siteName: "Health Club",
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
  const jsonLdData = buildEnBecomePartnerJsonLd(PAGE_URL);
  const contact = await getCachedContactSettings();
  const hotline = toAsciiDigits(contact.whatsapp || contact.hotline || SITE_NAP.hotlineLocal);
  const normalizedHotline = hotline.replace(/[^0-9]/g, "").replace(/^(880|88|0)/, "");

  return (
    <div className="bg-background min-h-screen">
      <JsonLd data={jsonLdData} />

      {/* Hero Header Section */}
      <header className="relative overflow-hidden border-b border-border/40 bg-linear-to-b from-primary/5 via-background to-background py-10 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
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

          <div className="text-center space-y-4">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-emerald-800 dark:text-emerald-300 text-xs font-bold border border-primary/20 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Healthcare Facility &amp; Clinical Partner Onboarding</span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground font-heading">
              Join the Health Club Partner Network{" "}
              <span className="block text-xl sm:text-2xl md:text-3xl text-primary font-bold mt-1">
                (Become a Partner Hospital &amp; Lab in Feni Sadar)
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mx-auto max-w-2xl text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
              Connect your licensed private hospital, diagnostic center, pathology lab, or model pharmacy in Feni Sadar with thousands of verified Health Club members.
            </p>

            {/* Direct Answer Capsule (BLUF) */}
            <div className="mx-auto max-w-3xl p-4 sm:p-5 rounded-2xl bg-primary/10 border border-primary/25 text-left space-y-2 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <ShieldCheck className="h-4 w-4" />
                <span>Partner Onboarding Policy (BLUF)</span>
              </div>
              <p className="text-xs sm:text-sm text-foreground leading-relaxed">
                Health Club&apos;s institutional partner network promotes licensed healthcare facilities in Feni Sadar directly to thousands of digital cardholders. In exchange for offering a <strong>10% to 30% member discount</strong>, partner facilities gain steady patient referrals and a dedicated digital dashboard with <strong>1-second QR card verification</strong>.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Interactive Grid: Benefits & Application Form */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Institutional Benefits (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-extrabold text-primary tracking-widest uppercase font-mono">
                Institutional Partnership
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-secondary dark:text-white">
                Benefits of Joining as a Partner
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Partnering with Health Club positions your facility as a trusted first-choice healthcare provider in Feni Sadar with zero middlemen.
              </p>
            </div>

            {/* 4 Feature Cards */}
            <div className="space-y-3.5">
              <div className="p-4 rounded-2xl border border-border/80 bg-card shadow-2xs space-y-1.5 transition-all hover:border-primary/40">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                  <h3 className="font-bold text-sm text-foreground">
                    New Patient Volume &amp; Footfall
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed pl-10">
                  Your hospital or lab is promoted directly to registered members and their families across Feni Sadar and surrounding upazilas.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-border/80 bg-card shadow-2xs space-y-1.5 transition-all hover:border-primary/40">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <QrCode className="h-4 w-4" />
                  </div>
                  <h3 className="font-bold text-sm text-foreground">
                    Digital QR Card Verification
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed pl-10">
                  Scan a patient&apos;s digital QR card from any smartphone or webcam in the Partner Dashboard to verify membership validity in 1 second.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-border/80 bg-card shadow-2xs space-y-1.5 transition-all hover:border-primary/40">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <Percent className="h-4 w-4" />
                  </div>
                  <h3 className="font-bold text-sm text-foreground">
                    Mutual Growth via 10-30% Member Discounts
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed pl-10">
                  Higher diagnostic lab, radiology, and indoor bed utilization builds sustainable long-term revenue and community trust.
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-border/80 bg-card shadow-2xs space-y-1.5 transition-all hover:border-primary/40">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <h3 className="font-bold text-sm text-foreground">
                    Free Digital Branding &amp; Directory Listing
                  </h3>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed pl-10">
                  Receive an official partner badge and free visibility across the Health Club directory, search engines, and community outreach.
                </p>
              </div>
            </div>

            {/* Support / Hotline Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-muted/60 border border-border/80 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <HelpCircle className="h-4 w-4 text-primary" />
                <span>Partner Relationship Hotline</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                For direct inquiries regarding onboarding or MoU agreements, call our team:
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={`tel:+880${normalizedHotline}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-white text-xs font-bold shadow-xs hover:bg-primary-dark transition-colors"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>+880 {normalizedHotline}</span>
                </a>
                <Link
                  prefetch={false}
                  href="/en/partner-hospitals"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-card border border-border text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span>Current Partners</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
                <Link
                  prefetch={false}
                  href="/login/partner"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition-colors"
                >
                  <span>Partner Login</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: React Hook Form + Zod (7 cols) */}
          <div className="lg:col-span-7">
            <PartnerRequestForm hotline={hotline} locale="en" />
          </div>
        </div>

        {/* 3-Step Onboarding Process Guide */}
        <section aria-labelledby="onboarding-steps-heading" className="space-y-6 pt-4 border-t border-border/60">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-primary uppercase tracking-widest font-mono">
              3 Simple Steps
            </span>
            <h2
              id="onboarding-steps-heading"
              className="font-heading text-xl sm:text-3xl font-bold text-secondary dark:text-white"
            >
              How to Become an Official Health Club Partner
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              From submitting your online application to activating your partner dashboard, the entire process is fast and transparent.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-2xs space-y-2.5">
              <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                1
              </div>
              <h3 className="font-bold text-sm text-foreground">Submit Online Application</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Enter your facility name, category, Feni Sadar address, and proposed 10-30% member discount terms.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-2xs space-y-2.5">
              <div className="h-8 w-8 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs">
                2
              </div>
              <h3 className="font-bold text-sm text-foreground">
                License Verification &amp; MoU Signing
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Our relationship officer verifies your Trade License and DGHS registration and completes the bilateral MoU.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-2xs space-y-2.5">
              <div className="h-8 w-8 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs">
                3
              </div>
              <h3 className="font-bold text-sm text-foreground">
                Dashboard &amp; QR Scanner Activation
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Receive your digital Partner Portal login and go live in the official Health Club directory with a verified partner badge.
              </p>
            </div>
          </div>
        </section>

        {/* Geographic Scope & Compliance Notice Card */}
        <section className="p-5 sm:p-6 rounded-3xl bg-linear-to-r from-emerald-500/10 via-primary/5 to-transparent border border-primary/20 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wider">
            <MapPin className="h-4 w-4" />
            <span>Geographic Scope &amp; Upazila Policy Notice</span>
          </div>
          <h3 className="font-heading text-base sm:text-lg font-bold text-secondary dark:text-white">
            Partner Hospital &amp; Lab Contracts Currently Apply Within Feni Sadar
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Official Health Club contracts and partner badges apply strictly to licensed private hospitals, diagnostic centers, and model pharmacies located in Feni Sadar. However, patients from Daganbhuiyan, Chhagalnaiya, Sonagazi, Parshuram, and Fulgazi receive guaranteed 10-30% member discounts when visiting our Feni Sadar partner facilities.
          </p>
        </section>

        {/* FAQ Section */}
        <BecomePartnerFaqAccordion locale="en" />

        {/* Collaboration & Emergency Network CTA */}
        <CommunityNetworkCTA hotline={hotline} locale="en" />
      </div>
    </div>
  );
}
