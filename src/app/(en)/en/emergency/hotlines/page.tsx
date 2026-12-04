import type { Metadata } from "next";
import {
  PhoneForwarded,
  PhoneCall,
  ShieldAlert,
  Building2,
  Wind,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { EmergencyTabsNav } from "@/app/(bn)/emergency/components/EmergencyTabsNav";
import { HotlineDirectory } from "@/app/(bn)/emergency/components/HotlineDirectory";
import { EmergencyHubHowItWorks } from "@/app/(bn)/emergency/components/EmergencyHubHowItWorks";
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

const PAGE_URL = `${SITE_URL}/en/emergency/hotlines`;
const BN_URL = `${SITE_URL}/emergency/hotlines`;
const PAGE_TITLE = "Emergency Hotlines in Feni | Hospital, Oxygen & 999";
const PAGE_DESC =
  "Verified 24/7 emergency phone numbers in Feni: 250-Bed Feni Sadar Hospital emergency, medical oxygen cylinder delivery, Red Crescent, Fire Service & 999.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: buildCanonicalAlternates(PAGE_URL, {
    bnUrl: BN_URL,
    enUrl: PAGE_URL,
  }),
  keywords: [
    "feni emergency hotlines",
    "feni hospital emergency number",
    "feni sadar hospital phone number",
    "feni emergency oxygen cylinder",
    "feni fire service phone number",
    "red crescent feni contact",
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

const EN_HOTLINE_FAQS: FAQItem[] = [
  {
    question: "What is Feni 250-Bed General Hospital's 24/7 emergency number?",
    answer:
      "Call 0331-74011 directly for the 24/7 emergency department at Feni 250-Bed General Hospital, where medical officers and emergency staff are on duty around the clock.",
  },
  {
    question: "How can I get emergency medical oxygen cylinders in Feni?",
    answer:
      "Call the Feni Oxygen Cylinder helpline (01815-998877) for fast refilling, flow-meter setup, regulator masks, and rapid home delivery in Feni town and nearby areas.",
  },
  {
    question: "What are the national toll-free emergency 999 and health helpline 16263?",
    answer:
      "Dial 999 toll-free 24/7 for national police, government ambulance, and fire service emergencies. Dial 16263 (Shastho Batayon) for 24/7 government telemedicine doctor advice.",
  },
  {
    question: "What is the emergency number for Red Crescent Blood Center Feni?",
    answer:
      "Call 01819-887766 to reach Bangladesh Red Crescent Society Blood Center (Hospital Road, Feni Sadar) for blood reserves and cross-matching.",
  },
  {
    question: "What is the Feni Fire Service & Civil Defence emergency number?",
    answer:
      "Call 01730-336644 to reach the 24/7 Feni Fire Station control room for fire emergencies or rescue operations.",
  },
];

export default async function EnglishEmergencyHotlinesPage() {
  const [{ hotlines }, contactSettings] = await Promise.all([
    getEmergencyDataAction(),
    getCachedContactSettings(),
  ]);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Emergency", item: `${SITE_URL}/en/emergency` },
        { "@type": "ListItem", position: 3, name: "Emergency Hotlines", item: PAGE_URL },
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
        name: "Emergency Medical Hotlines & Hospital Helplines in Feni",
        serviceType: "Emergency Helpdesk",
        areaServed: "Feni, Bangladesh",
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#hotlines-summary", "#hotlines-bluf", "#emergency-faq-heading"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Emergency Hotlines & Hospital Helplines in Feni",
      itemListElement: hotlines.map((hotline, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: hotline.titleEn || hotline.titleBn,
        description: hotline.descriptionEn || `${hotline.titleEn} - Hotline: ${hotline.phone}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      mainEntity: EN_HOTLINE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={jsonLd} />

      {/* Hero Header Section (matches BN layout) */}
      <header className="relative overflow-hidden border-b border-border/40 bg-linear-to-b from-amber-500/5 via-background to-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Emergency", href: "/en/emergency" },
                { label: "Emergency Hotlines" },
              ]}
            />
            <InlineLanguageLink href="/emergency/hotlines" targetLocale="bn" />
          </div>

          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs font-bold border border-amber-500/20 shadow-2xs">
              <ShieldAlert className="h-3.5 w-3.5 animate-pulse text-amber-600" />
              <span>24/7 Feni Emergency Helplines</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground font-heading">
              Emergency Hotlines &amp; Helplines in <span className="text-amber-600 dark:text-amber-400">Feni</span>
            </h1>

            <p className="mx-auto max-w-2xl text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
              One-tap direct calling to Feni Sadar Hospital ER, medical oxygen cylinder delivery, Fire Service, Police, and national health helplines.
            </p>

            {/* Direct Answer Capsule (BLUF) */}
            <div
              id="hotlines-bluf"
              className="mx-auto max-w-3xl p-4 sm:p-5 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-left space-y-2.5 shadow-xs"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Quick Answer &amp; Verified Hotlines:</span>
              </div>
              <p id="hotlines-summary" className="text-xs sm:text-sm text-foreground leading-relaxed font-medium">
                Looking for verified <strong>emergency hotlines in Feni</strong>? Dial <strong>999</strong> for national police and fire services, <strong>16263</strong> for free government telemedicine advice, <strong>0331-74011</strong> for 250-Bed Feni Sadar Hospital ER, and <strong>01815-998877</strong> for rapid medical oxygen cylinder delivery.
              </p>
            </div>

            {/* Feature Badges */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <Building2 className="h-3.5 w-3.5 text-primary" />
                Hospital Emergency Rooms
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <Wind className="h-3.5 w-3.5 text-cyan-600" />
                Oxygen Cylinder Delivery
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <PhoneForwarded className="h-3.5 w-3.5 text-amber-600" />
                100% Direct Calling
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area (matches BN layout) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
        <EmergencyTabsNav activeTab="hotlines" locale="en" />

        <section aria-labelledby="hotlines-directory-heading" className="space-y-4">
          <div className="space-y-1">
            <h2
              id="hotlines-directory-heading"
              className="text-xl sm:text-2xl font-bold font-heading text-foreground"
            >
              Emergency Hotlines &amp; Public Helplines in Feni
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Filter by category or search hospitals, oxygen suppliers, fire service, and police numbers.
            </p>
          </div>
          <HotlineDirectory initialHotlines={hotlines} locale="en" />
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        <EmergencyHubHowItWorks locale="en" />

        <EmergencyFAQ
          hotline={contactSettings.hotline}
          items={EN_HOTLINE_FAQS}
          title="Feni Emergency Hotlines & Helplines FAQs"
          subtitle="Hospital ER numbers, oxygen cylinder delivery, Red Crescent blood bank, and national toll-free helplines."
          badgeText="Hotline FAQ"
          locale="en"
        />

        <CommunityNetworkCTA hotline={contactSettings.hotline} locale="en" />
      </div>
    </div>
  );
}
