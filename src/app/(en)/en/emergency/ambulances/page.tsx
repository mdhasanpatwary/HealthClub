import type { Metadata } from "next";
import Link from "next/link";
import { Truck, PhoneCall, MapPin, Clock, HelpCircle, PlusCircle } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { EmergencyTabsNav } from "@/app/(bn)/emergency/components/EmergencyTabsNav";
import { getEmergencyDataAction } from "@/app/actions/emergencyAdminActions";
import {
  translateBengaliProfileTextToEn,
  toAsciiDigits,
} from "@/lib/seo/bilingualProfileHelper";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
  formatBdPhoneE164,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false;

const PAGE_URL = `${SITE_URL}/en/emergency/ambulances`;
const BN_URL = `${SITE_URL}/emergency/ambulances`;
const PAGE_TITLE = "24/7 Ambulance Service in Feni | ICU, AC & Freezer Ambulances";
const PAGE_DESC =
  "Direct driver phone numbers for 24/7 AC, Non-AC, ICU ventilator, and freezer ambulances in Feni Sadar and Dhaka-Chattogram highway transfers.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: buildCanonicalAlternates(PAGE_URL, {
    bnUrl: BN_URL,
    enUrl: PAGE_URL,
  }),
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_URL,
    siteName: "Health Club Feni",
    type: "website",
    locale: SITE_LOCALE_CONFIG.en.ogLocale,
    alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: DEFAULT_TWITTER_IMAGES,
  },
};

const EN_AMBULANCE_FAQS = [
  {
    q: "How do I book a 24/7 ICU ventilator ambulance in Feni?",
    a: "Call any ICU-equipped ambulance provider listed below directly and specify the patient's oxygen/ventilator requirements for immediate dispatch.",
  },
  {
    q: "What is the approximate ambulance fare from Feni to Dhaka or Chattogram?",
    a: "Standard AC ambulance transfers typically range around BDT 8,000–12,000 to Dhaka and BDT 4,000–6,000 to Chattogram depending on vehicle type and ICU equipment.",
  },
  {
    q: "Does Health Club charge any booking commission?",
    a: "No. Health Club's emergency ambulance directory is 100% free with direct driver and provider phone numbers.",
  },
];

export default async function EnglishEmergencyAmbulancesPage() {
  const { ambulances } = await getEmergencyDataAction();
  const approvedAmbulances = ambulances.filter((a) => a.status !== "pending");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Emergency", item: `${SITE_URL}/en/emergency` },
        { "@type": "ListItem", position: 3, name: "Ambulances", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      mainEntity: EN_AMBULANCE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Emergency", href: "/en/emergency" },
              { label: "24/7 Ambulances" },
            ]}
          />
          <InlineLanguageLink href="/emergency/ambulances" targetLocale="bn" />
        </div>

        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
            <Truck className="h-3.5 w-3.5" />
            <span>24/7 Ambulance Directory • Feni</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            24/7 Ambulance Service in Feni ({approvedAmbulances.length}+ Verified)
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Direct mobile numbers for AC, Non-AC, ICU life-support, and freezer ambulances operating across Feni Sadar, Mohipal, and Dhaka-Chattogram routes.
          </p>
          <div className="pt-1">
            <Link
              href="/emergency/ambulances/register"
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border bg-card hover:bg-muted text-xs font-bold text-foreground transition-colors"
            >
              <PlusCircle className="h-3.5 w-3.5 text-primary" />
              <span>Register an Ambulance (Free)</span>
            </Link>
          </div>
        </header>

        <EmergencyTabsNav activeTab="ambulances" locale="en" />

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {approvedAmbulances.map((amb) => {
            const nameEn = translateBengaliProfileTextToEn(amb.name) || amb.name;
            const locEn = translateBengaliProfileTextToEn(amb.location) || "Feni Sadar, Bangladesh";
            const hoursEn = translateBengaliProfileTextToEn(amb.availableHours) || "24/7 Available";
            const phoneDisplay = toAsciiDigits(amb.phone);

            return (
              <article
                key={amb.id}
                className="rounded-2xl border border-border/80 bg-card p-5 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge className="bg-primary/10 text-primary border border-primary/20">
                      {amb.type} Ambulance
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3 text-primary" />
                      {hoursEn}
                    </span>
                  </div>
                  <h2 className="font-heading text-base font-bold text-foreground">{nameEn}</h2>
                  <p className="text-xs text-muted-foreground flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{locEn}</span>
                  </p>
                </div>

                <a
                  href={`tel:${formatBdPhoneE164(amb.phone)}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-xs transition-colors"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>Call Now: {phoneDisplay}</span>
                </a>
              </article>
            );
          })}
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        <section className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground">Ambulance FAQs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EN_AMBULANCE_FAQS.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-border bg-card p-4 space-y-1.5">
                <h3 className="font-bold text-sm text-foreground">{faq.q}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
