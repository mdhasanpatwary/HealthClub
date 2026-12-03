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
  HelpCircle,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { EmergencyTabsNav } from "@/app/(bn)/emergency/components/EmergencyTabsNav";
import { getEmergencyDataAction } from "@/app/actions/emergencyAdminActions";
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

const EN_EMERGENCY_FAQS = [
  {
    q: "How do I find an ICU or AC ambulance in Feni at night?",
    a: "Open our 24/7 Ambulance Directory to call verified AC, Non-AC, ICU, and freezer ambulance drivers directly in Feni Sadar and along the Dhaka-Chattogram highway.",
  },
  {
    q: "How can I contact voluntary blood donors in Feni?",
    a: "Use our Blood Donors Directory to find verified donors by blood group (A+, B+, O+, AB+, and Rh-negative) and upazila with one-tap calling.",
  },
  {
    q: "What is the Feni General Hospital emergency hotline?",
    a: "The 250-Bed General Hospital Feni emergency department operates 24/7 at 0331-74011. National emergency service 999 and health helpline 16263 are also available toll-free.",
  },
];

export default async function EnglishEmergencyHubPage() {
  const { bloodDonors, ambulances, hotlines } = await getEmergencyDataAction();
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
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  const hubs = [
    {
      title: "Voluntary Blood Donors",
      count: `${donorCount}+ Verified Donors`,
      desc: "Direct phone & WhatsApp contacts for A+, B+, O+, AB+ and rare negative blood groups across Feni.",
      href: "/en/emergency/blood-donors",
      icon: Heart,
      color: "text-rose-600 bg-rose-500/10 border-rose-500/20",
    },
    {
      title: "24/7 Ambulance Service",
      count: `${ambulanceCount}+ Ambulances`,
      desc: "AC, Non-AC, ICU ventilator & freezer ambulances for Feni Sadar and Dhaka-Chattogram transfers.",
      href: "/en/emergency/ambulances",
      icon: Truck,
      color: "text-primary bg-primary/10 border-primary/20",
    },
    {
      title: "Emergency Hotlines & Oxygen",
      count: `${hotlineCount}+ Verified Numbers`,
      desc: "Feni Sadar Hospital 24/7 emergency, medical oxygen cylinders, Red Crescent & 999.",
      href: "/en/emergency/hotlines",
      icon: PhoneForwarded,
      color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
    },
    {
      title: "First Aid & Triage Guides",
      count: "Clinical Protocols",
      desc: "Step-by-step emergency response for chest pain, stroke, snakebite, burns, and choking.",
      href: "/en/emergency/first-aid",
      icon: HeartPulse,
      color: "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
    },
  ];

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Emergency Services" },
            ]}
          />
          <InlineLanguageLink href="/emergency" targetLocale="bn" />
        </div>

        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20 text-xs font-bold uppercase tracking-wider">
            <Siren className="h-3.5 w-3.5 animate-pulse" />
            <span>24/7 Emergency Healthcare Directory • Feni</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Feni 24/7 Emergency Services, Ambulances &amp; Blood Donors
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Instant access to verified Feni ambulances, voluntary blood donors, oxygen cylinder home delivery, and hospital emergency hotlines — completely free public directory.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href="tel:999"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm shadow-sm transition-colors"
            >
              <PhoneCall className="h-4 w-4" />
              <span>National Emergency: 999</span>
            </a>
            <a
              href="tel:033174011"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card hover:bg-muted text-foreground font-bold text-sm transition-colors"
            >
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span>Feni Sadar Hospital: 0331-74011</span>
            </a>
          </div>
        </header>

        <EmergencyTabsNav activeTab="overview" locale="en" />

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {hubs.map((hub) => {
            const Icon = hub.icon;
            return (
              <Link
                key={hub.href}
                href={hub.href}
                prefetch={false}
                className="group rounded-3xl border border-border/80 bg-card hover:border-primary/40 p-6 flex flex-col justify-between gap-4 transition-all shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`h-11 w-11 rounded-2xl border flex items-center justify-center ${hub.color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                      {hub.count}
                    </span>
                  </div>
                  <h2 className="font-heading text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {hub.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">{hub.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                  <span>Open Directory</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        <section className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground">Emergency FAQs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EN_EMERGENCY_FAQS.map((faq) => (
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
