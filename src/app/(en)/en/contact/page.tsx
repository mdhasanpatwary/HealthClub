import type { Metadata } from "next";
import { PhoneCall, Mail, MapPin, MessageCircle } from "lucide-react";
import ContactForm from "@/components/landing/ContactForm";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";
import { toAsciiDigits } from "@/lib/seo/bilingualProfileHelper";
import {
  SITE_URL,
  SITE_NAP,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
  formatBdPhoneE164,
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
  const contact = await getCachedContactSettings();
  const hotline = toAsciiDigits(contact.hotline || SITE_NAP.hotlineLocal);
  const whatsapp = contact.whatsapp || contact.hotline || SITE_NAP.whatsappLocal;
  const waUrl = getWhatsAppUniversalUrl(
    whatsapp,
    "Hello Health Club Feni, I would like to get support regarding membership or partner services."
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: TITLE,
    url: PAGE_URL,
    description: DESC,
    inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
  };

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Contact Support" },
            ]}
          />
          <InlineLanguageLink href="/contact" targetLocale="bn" />
        </div>

        <header className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Contact Health Club Feni
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Reach our Feni Sadar support team for digital membership cards, doctor serial coordination, or partner hospital inquiries.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
              <PhoneCall className="h-5 w-5 text-primary" />
              <h2 className="font-bold text-sm text-foreground">Support Hotline</h2>
              <a
                href={`tel:${formatBdPhoneE164(contact.hotline || SITE_NAP.hotlineLocal)}`}
                className="text-sm font-bold text-primary hover:underline block"
              >
                {hotline}
              </a>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
              <MessageCircle className="h-5 w-5 text-emerald-600" />
              <h2 className="font-bold text-sm text-foreground">WhatsApp Concierge</h2>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:underline block"
              >
                Chat on WhatsApp →
              </a>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
              <Mail className="h-5 w-5 text-primary" />
              <h2 className="font-bold text-sm text-foreground">Email</h2>
              <a
                href={`mailto:${contact.email || SITE_NAP.email}`}
                className="text-sm font-medium text-foreground hover:text-primary block"
              >
                {contact.email || SITE_NAP.email}
              </a>
            </div>
            <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-2">
              <MapPin className="h-5 w-5 text-primary" />
              <h2 className="font-bold text-sm text-foreground">Service Area</h2>
              <p className="text-xs text-muted-foreground">Feni Sadar, Feni-3900, Bangladesh</p>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs">
            <ContactForm />
          </div>
        </div>

        <AdSenseUnit variant="banner" format="horizontal" />
      </div>
    </div>
  );
}
