import type { Metadata } from "next";
import Link from "next/link";
import {
  Siren,
  ShieldCheck,
  PhoneCall,
  Heart,
  Truck,
  PhoneForwarded,
  ArrowRight,
  HeartPulse,
  HeartHandshake,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { EmergencyTabsNav } from "@/app/(bn)/emergency/components/EmergencyTabsNav";
import { InstantEmergencyDial } from "@/app/(bn)/emergency/components/InstantEmergencyDial";
import { EmergencyHubHowItWorks } from "@/app/(bn)/emergency/components/EmergencyHubHowItWorks";
import EmergencyGuide from "@/components/emergency/EmergencyGuide";
import EmergencyProtocol from "@/components/emergency/EmergencyProtocol";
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

const PAGE_URL = `${SITE_URL}/en/emergency`;
const BN_URL = `${SITE_URL}/emergency`;
const PAGE_TITLE = "24/7 Emergency Services in Feni | Ambulance, Blood Donors & Hotlines";
const PAGE_DESC =
  "Verified 24/7 emergency healthcare directory in Feni, Bangladesh: ICU & AC ambulances, voluntary blood donors, oxygen cylinders, and hospital emergency hotlines.";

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

const EN_EMERGENCY_FAQS: FAQItem[] = [
  {
    question: "How do I find an urgent blood donor or blood bank in Feni?",
    answer:
      "Go to the Blood Donors directory, select your required blood group (A+, B+, O+, AB-, etc.) and upazila, and tap 'Call Now' or 'WhatsApp' to contact verified donors directly. You can also call Feni Red Crescent Blood Center at 01819-887766.",
  },
  {
    question: "How do I book a 24/7 ICU or AC ambulance in Feni?",
    answer:
      "Open the 24/7 Ambulance Directory to call verified AC, Non-AC, ICU ventilator, and freezer ambulance drivers directly in Feni Sadar and along the Dhaka-Chattogram highway.",
  },
  {
    question: "How can I get 24/7 emergency medical oxygen cylinders in Feni?",
    answer:
      "Call the Feni Emergency Oxygen Cylinder helpline (01815-998877) for instant refilling, flow-meter setup, and rapid home delivery across Feni town and nearby upazilas.",
  },
  {
    question: "What is the Feni Sadar Hospital emergency hotline and national health helpline?",
    answer:
      "The 250-Bed General Hospital Feni emergency department operates 24/7 at 0331-74011. National emergency service 999 and government telemedicine helpline 16263 are also available toll-free 24/7.",
  },
  {
    question: "Does Health Club charge any fee to use the emergency directory?",
    answer:
      "No. Health Club's emergency directory is 100% free and public—connect directly with donors, ambulance drivers, oxygen suppliers, and hospitals with zero brokerage fees.",
  },
];

export default async function EnglishEmergencyHubPage() {
  const [{ bloodDonors, ambulances, hotlines }, contactSettings] = await Promise.all([
    getEmergencyDataAction(),
    getCachedContactSettings(),
  ]);
  const donorCount = bloodDonors.filter((d) => d.status !== "pending").length;
  const ambulanceCount = ambulances.filter((a) => a.status !== "pending").length;
  const hotlineCount = hotlines.length;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Emergency Services", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: PAGE_TITLE,
      url: PAGE_URL,
      description: PAGE_DESC,
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        url: `${SITE_URL}/about-us`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      mainEntity: EN_EMERGENCY_FAQS.map((faq) => ({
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
      <header className="relative overflow-hidden border-b border-border/40 bg-linear-to-b from-primary/5 via-background to-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Emergency Services" },
              ]}
            />
            <InlineLanguageLink href="/emergency" targetLocale="bn" />
          </div>

          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-bold border border-rose-500/20 shadow-2xs">
              <Siren className="h-3.5 w-3.5 animate-pulse text-rose-600" />
              <span>24/7 Feni Emergency Healthcare Support</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground font-heading">
              Feni 24/7 Emergency Services, Ambulances &amp; Blood Donors
            </h1>

            <p className="mx-auto max-w-2xl text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
              Instant direct access to verified voluntary blood donors, 24/7 ICU &amp; AC ambulances, medical oxygen cylinders, and hospital emergency hotlines across Feni.
            </p>

            {/* Quick Highlight Feature Badges */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                Verified Blood Donors
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <PhoneCall className="h-3.5 w-3.5 text-rose-600" />
                24/7 Direct Call
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <HeartHandshake className="h-3.5 w-3.5 text-amber-600" />
                100% Broker-Free
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area (matches BN layout) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-10 sm:space-y-14">
        <EmergencyTabsNav activeTab="overview" locale="en" />

        {/* 4 Quick Action Pathway Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          <Link
            href="/en/emergency/blood-donors"
            prefetch={false}
            className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 hover:border-rose-500/40 transition-all duration-200 shadow-xs flex flex-col justify-between group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
                  <Heart className="h-5 w-5 fill-rose-500/20" />
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600">
                  {donorCount} Donors
                </span>
              </div>
              <h3 className="font-heading font-bold text-base text-foreground group-hover:text-rose-600 transition-colors">
                Voluntary Blood Donors
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Direct phone &amp; WhatsApp contacts across 8 blood groups and all 6 upazilas of Feni.
              </p>
            </div>
            <div className="pt-3 mt-2 border-t border-border/50 flex items-center justify-between text-xs font-bold text-rose-600">
              <span>View Blood Donors</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            href="/en/emergency/ambulances"
            prefetch={false}
            className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 hover:border-primary/40 transition-all duration-200 shadow-xs flex flex-col justify-between group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-primary/10 text-primary">
                  <Truck className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                  {ambulanceCount} Ambulances
                </span>
              </div>
              <h3 className="font-heading font-bold text-base text-foreground group-hover:text-primary transition-colors">
                24/7 Ambulance Fleet
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Direct driver &amp; dispatch numbers for ICU, AC, Non-AC, and freezing ambulances.
              </p>
            </div>
            <div className="pt-3 mt-2 border-t border-border/50 flex items-center justify-between text-xs font-bold text-primary">
              <span>Open Ambulance Directory</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            href="/en/emergency/hotlines"
            prefetch={false}
            className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 hover:border-amber-500/40 transition-all duration-200 shadow-xs flex flex-col justify-between group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <PhoneForwarded className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600">
                  {hotlineCount} Hotlines
                </span>
              </div>
              <h3 className="font-heading font-bold text-base text-foreground group-hover:text-amber-600 transition-colors">
                Hotlines &amp; Oxygen Support
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Sadar Hospital ER, oxygen cylinder home delivery, fire service &amp; 999 helpline.
              </p>
            </div>
            <div className="pt-3 mt-2 border-t border-border/50 flex items-center justify-between text-xs font-bold text-amber-600">
              <span>All Emergency Hotlines</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            href="/en/emergency/first-aid"
            prefetch={false}
            className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 hover:border-emerald-500/40 transition-all duration-200 shadow-xs flex flex-col justify-between group"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <HeartPulse className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
                  10 Protocols
                </span>
              </div>
              <h3 className="font-heading font-bold text-base text-foreground group-hover:text-emerald-600 transition-colors">
                First Aid &amp; Poisoning
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Clinical first-aid guides for snakebite, burns, drowning CPR, and poisoning.
              </p>
            </div>
            <div className="pt-3 mt-2 border-t border-border/50 flex items-center justify-between text-xs font-bold text-emerald-600">
              <span>View First-Aid Guides</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>

        <InstantEmergencyDial locale="en" />

        <EmergencyGuide locale="en" />

        <EmergencyProtocol locale="en" />

        <EmergencyHubHowItWorks locale="en" />

        <AdSenseUnit variant="banner" format="horizontal" />

        <EmergencyFAQ
          hotline={contactSettings.hotline}
          items={EN_EMERGENCY_FAQS}
          title="Feni Emergency Services, Blood Donors & Ambulance FAQs"
          subtitle="Quick answers on finding blood donors, 24/7 ICU ambulances, oxygen cylinders, and hospital emergency numbers."
          badgeText="Emergency FAQ"
          locale="en"
        />

        <CommunityNetworkCTA hotline={contactSettings.hotline} locale="en" />
      </div>
    </div>
  );
}
