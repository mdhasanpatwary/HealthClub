import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/landing/ContactForm";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false;

const PAGE_URL = `${SITE_URL}/en/contact`;
const BN_URL = `${SITE_URL}/contact`;
const TITLE = "Contact Health Club Feni | Support Hotline & WhatsApp";
const DESC =
  "Contact Health Club Feni for membership card help, Feni Sadar partner hospital inquiries, doctor serials, or partnership requests.";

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

export default async function EnglishContactPage() {
  const contactSettings = await getCachedContactSettings();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/en`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact Us",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: TITLE,
      url: PAGE_URL,
      description: DESC,
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
    },
  ];

  return (
    <div className="bg-background min-h-screen py-12">
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Contact Us" },
            ]}
          />
          <InlineLanguageLink href="/contact" targetLocale="bn" />
        </div>

        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-extrabold text-primary tracking-widest uppercase">
            Contact Us
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-secondary dark:text-white">
            Get in Touch with Us{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-primary font-bold mt-1">
              (Health Club Feni)
            </span>
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Message us with any questions about membership, partner hospital applications, doctor serials, or feedback.
          </p>
        </div>

        {/* Contact Form Wrapper */}
        <div className="bg-muted/30 border border-border/80 rounded-3xl p-6 sm:p-8">
          <ContactForm initialSettings={contactSettings} locale="en" />
        </div>

        {/* High-Viewability Sponsored Banner Unit */}
        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Help Center CTA */}
        <div className="max-w-2xl mx-auto text-center space-y-4 pt-6">
          <h3 className="font-heading text-lg font-bold text-secondary dark:text-white">
            Looking for answers to common questions?
          </h3>
          <p className="text-sm text-muted-foreground">
            Visit our FAQ section for quick answers on registration, card verification, and partner hospital discounts.
          </p>
          <div>
            <Link
              prefetch={false}
              href="/en#faq"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "border-primary text-primary hover:bg-primary-light"
              )}
            >
              View Frequently Asked Questions (FAQ)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
