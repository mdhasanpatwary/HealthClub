import type { Metadata } from "next";
import Link from "next/link";
import {
  Truck,
  PhoneCall,
  Activity,
  Wind,
  Snowflake,
  ShieldCheck,
  PlusCircle,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { EmergencyTabsNav } from "@/app/(bn)/emergency/components/EmergencyTabsNav";
import { AmbulanceDirectory } from "@/app/(bn)/emergency/components/AmbulanceDirectory";
import { AmbulanceHowItWorks } from "@/app/(bn)/emergency/components/AmbulanceHowItWorks";
import EmergencyFAQ, { FAQItem } from "@/components/emergency/EmergencyFAQ";
import CommunityNetworkCTA from "@/components/common/CommunityNetworkCTA";
import { getEmergencyDataAction } from "@/app/actions/emergencyAdminActions";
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

const PAGE_URL = `${SITE_URL}/en/emergency/ambulances`;
const BN_URL = `${SITE_URL}/emergency/ambulances`;
const PAGE_TITLE = "24/7 Ambulance Service in Feni | ICU, AC & Freezer Ambulances";
const PAGE_DESC =
  "Direct driver phone & WhatsApp numbers for 24/7 AC, Non-AC, ICU ventilator, and freezer ambulances in Feni Sadar and Dhaka-Chattogram highway transfers.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: buildCanonicalAlternates(PAGE_URL, {
    bnUrl: BN_URL,
    enUrl: PAGE_URL,
  }),
  keywords: [
    "ambulance in feni",
    "feni ambulance number",
    "feni ambulance service",
    "icu ambulance feni",
    "feni ac ambulance",
    "feni to dhaka ambulance fare",
    "feni emergency ambulance",
    "mohipal ambulance service",
  ],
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

const EN_AMBULANCE_FAQS: FAQItem[] = [
  {
    question: "How do I book a 24/7 ICU ventilator ambulance in Feni?",
    answer:
      "Call any ICU-equipped ambulance provider listed below (such as Feni Central Ambulance at 01876077777 or Medinova Ambulance) directly and specify the patient's ventilator and oxygen requirements for immediate dispatch.",
  },
  {
    question: "What is the approximate ambulance fare from Feni to Dhaka or Chattogram?",
    answer:
      "Standard AC ambulance transfers typically range around BDT 8,000–12,000 to Dhaka and BDT 4,000–6,000 to Chattogram depending on vehicle type. Critical ICU ventilator ambulances are priced separately based on life-support equipment.",
  },
  {
    question: "Does Health Club charge any booking commission?",
    answer:
      "No. Health Club does not charge any brokerage or middleman fee. Patients and families speak directly with drivers or operators at fair transparent rates.",
  },
  {
    question: "Are freezer or mortuary ambulances available in Feni?",
    answer:
      "Yes. Select the 'Freezing Carrier' filter chip in the directory below to contact specialized refrigerated mortuary ambulance drivers directly.",
  },
  {
    question: "Which ambulance responds fastest for highway accidents near Mohipal?",
    answer:
      "Mohipal Highway Ambulance Service and Feni Central Ambulance stationed near the Dhaka-Chattogram highway in Mohipal provide the fastest emergency response.",
  },
];

export default async function EnglishEmergencyAmbulancesPage() {
  const [{ ambulances }, contactSettings] = await Promise.all([
    getEmergencyDataAction(),
    getCachedContactSettings(),
  ]);
  const approvedAmbulances = ambulances.filter((a) => a.status !== "pending");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Emergency", item: `${SITE_URL}/en/emergency` },
        { "@type": "ListItem", position: 3, name: "24/7 Ambulances", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": ["MedicalWebPage", "CollectionPage"],
      "@id": `${PAGE_URL}#webpage`,
      name: PAGE_TITLE,
      url: PAGE_URL,
      description: PAGE_DESC,
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        url: `${SITE_URL}/about-us`,
      },
      about: {
        "@type": "Service",
        name: "Emergency Ambulance Dispatch and Transport in Feni",
        serviceType: "Ambulance",
        areaServed: "Feni, Bangladesh",
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#ambulance-summary", "#ambulance-bluf", "#emergency-faq-heading"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Emergency Ambulance Fleet & Drivers in Feni",
      itemListElement: approvedAmbulances.map((amb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${amb.name} (${amb.type} Ambulance)`,
        description: `${amb.type} Ambulance Service in ${amb.location} - Hotline: ${amb.phone}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      mainEntity: EN_AMBULANCE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={jsonLd} />

      <header className="relative overflow-hidden border-b border-border/40 bg-linear-to-b from-primary/5 via-background to-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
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

          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20 shadow-2xs">
              <Truck className="h-3.5 w-3.5 animate-pulse" />
              <span>24/7 Feni Emergency Ambulance Fleet • {approvedAmbulances.length}+ Verified</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
              24/7 Ambulance Service in <span className="text-primary">Feni</span>
            </h1>

            <p className="mx-auto max-w-2xl text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
              Direct mobile and WhatsApp numbers for AC, Non-AC, ICU life-support, and freezer ambulances operating across Feni Sadar, Mohipal, and Dhaka-Chattogram routes.
            </p>

            {/* Direct Answer Capsule (BLUF) */}
            <div
              id="ambulance-bluf"
              className="mx-auto max-w-3xl p-4 sm:p-5 rounded-2xl bg-primary/10 border border-primary/25 text-left space-y-2.5 shadow-xs"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Quick Answer & 24/7 Dispatch Hotlines:</span>
              </div>
              <p id="ambulance-summary" className="text-xs sm:text-sm text-foreground leading-relaxed font-medium">
                Looking for an emergency <strong>ambulance service in Feni</strong>? Feni Central Ambulance (<strong>01876077777</strong>), Medinova Ambulance (<strong>01819767891</strong>), and Mohipal Highway Ambulance operate 24/7. Filter by ICU, AC, Non-AC, or Freezing Carrier below for direct driver contact with zero brokerage fees.
              </p>
            </div>

            {/* Feature Badges */}
            <div className="pt-1 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <Activity className="h-3.5 w-3.5 text-rose-600" />
                Life Support ICU Ambulance
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <Wind className="h-3.5 w-3.5 text-emerald-600" />
                AC & Non-AC Carriers
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <Snowflake className="h-3.5 w-3.5 text-cyan-600" />
                Freezing Mortuary Van
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                Broker-Free Direct Numbers
              </span>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/emergency/ambulances/register"
                prefetch={false}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <PlusCircle className="h-4 w-4" />
                <span>Register an Ambulance (Free)</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
        <EmergencyTabsNav activeTab="ambulances" locale="en" />

        <section aria-labelledby="ambulance-directory-heading" className="space-y-4">
          <div className="space-y-1">
            <h2
              id="ambulance-directory-heading"
              className="text-xl sm:text-2xl font-bold font-heading text-foreground"
            >
              Ambulance Fleet & Drivers in Feni
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Filter by ICU, AC, Non-AC, or Freezing Carrier and call drivers directly.
            </p>
          </div>
          <AmbulanceDirectory initialAmbulances={approvedAmbulances} locale="en" />
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        <AmbulanceHowItWorks locale="en" />

        <EmergencyFAQ
          hotline={contactSettings.hotline}
          items={EN_AMBULANCE_FAQS}
          title="Feni Ambulance Service FAQs"
          subtitle="ICU ambulance booking, Dhaka-Chattogram route fares, and freezing carrier details."
          badgeText="Ambulance FAQ"
          locale="en"
        />

        <CommunityNetworkCTA hotline={contactSettings.hotline} locale="en" />
      </div>
    </div>
  );
}
