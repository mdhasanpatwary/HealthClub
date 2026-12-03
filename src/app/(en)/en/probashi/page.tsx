import type { Metadata } from "next";
import Link from "next/link";
import {
  Globe2,
  HeartHandshake,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  FileCheck2,
  ArrowRight,
  HelpCircle,
  Users,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";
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

const PAGE_URL = `${SITE_URL}/en/probashi`;
const BN_URL = `${SITE_URL}/probashi`;

const EN_PROBASHI_FAQS = [
  {
    q: "How does Health Club Probashi Care help NRBs living abroad?",
    a: "Expatriates in UAE, Saudi Arabia, Qatar, UK, USA, Singapore, or Malaysia can book verified specialist doctor serials, coordinate diagnostic lab tests at 10-30% member discount in Feni Sadar, and receive digital updates for their parents living anywhere in Feni district.",
  },
  {
    q: "Which areas of Feni are supported for parent healthcare coordination?",
    a: "Coordination is available for parents across all six Feni upazilas — Feni Sadar, Chhagalnaiya, Daganbhuiyan, Sonagazi, Fulgazi, and Parshuram — while contracted 10-30% diagnostic and hospital discounts apply when parents visit our partner hospitals and diagnostic labs in Feni Sadar.",
  },
  {
    q: "How can I contact the Health Club Probashi desk from outside Bangladesh?",
    a: "Use our dedicated WhatsApp Care Concierge link from anywhere globally for English or Bengali support with specialist scheduling, chronic care test follow-ups (diabetes, hypertension, kidney screening), and partner hospital billing verification.",
  },
  {
    q: "Can I pay for a family membership for my parents from abroad?",
    a: "Yes. You can start with a Free Basic Digital Card (BDT 0) or activate a Premium Family Membership (BDT 500/year) covering up to 6 relatives in Feni with transparent member discount support.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const title = "Probashi Healthcare for Parents in Feni | NRB Family Care — Health Club";
  const description =
    "Care for your parents in Feni from abroad. Remote specialist doctor booking, chronic checkup coordination, and 10-30% Feni Sadar partner lab discounts via WhatsApp.";

  return {
    title,
    description,
    keywords: [
      "probashi healthcare feni",
      "nrb parent care bangladesh",
      "book doctor for parents in feni from abroad",
      "feni family medical concierge",
      "health club probashi desk",
    ],
    alternates: buildCanonicalAlternates(PAGE_URL, {
      bnUrl: BN_URL,
      enUrl: PAGE_URL,
    }),
    openGraph: {
      title,
      description,
      url: PAGE_URL,
      siteName: SITE_NAP.nameEn,
      type: "website",
      locale: SITE_LOCALE_CONFIG.en.ogLocale,
      alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export default async function EnglishProbashiCarePage() {
  const contact = await getCachedContactSettings();
  const hotlineE164 = formatBdPhoneE164(contact.hotline || SITE_NAP.hotlineE164);
  const waUrl = getWhatsAppUniversalUrl(
    contact.whatsapp || contact.hotline || SITE_NAP.hotlineLocal,
    "Hello Health Club Probashi Desk, I am living abroad and want to coordinate medical care for my parents in Feni."
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Probashi & NRB Parent Healthcare Coordination in Feni",
        description:
          "Remote medical coordination service allowing Bangladeshi expatriates worldwide to arrange doctor appointments and Feni Sadar partner diagnostic discounts for their parents.",
        inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
        reviewedBy: {
          "@type": "Organization",
          name: "Health Club Editorial Team",
          url: `${SITE_URL}/about-us`,
        },
        about: {
          "@type": "Service",
          name: "Health Club Probashi Parent Care",
          serviceType: "Remote Healthcare Coordination & Medical Concierge",
          provider: {
            "@type": "Organization",
            name: "Health Club",
            url: SITE_URL,
          },
          areaServed: {
            "@type": "AdministrativeArea",
            name: "Feni District, Bangladesh",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
          { "@type": "ListItem", position: 2, name: "Probashi Parent Care", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
        mainEntity: EN_PROBASHI_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Probashi Parent Care" },
              ]}
            />
            <InlineLanguageLink href="/probashi" targetLocale="bn" />
          </div>

          {/* Hero */}
          <section className="rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50/80 via-background to-sky-50/50 p-6 sm:p-10 space-y-5">
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 border-emerald-200">
              <Globe2 className="h-3.5 w-3.5 mr-1.5" />
              Dedicated NRB / Expatriate Care Desk
            </Badge>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground">
              Take Care of Your Parents in Feni — From Anywhere in the World
            </h1>

            <p className="max-w-3xl text-base sm:text-lg text-muted-foreground leading-relaxed">
              <strong>Probashi Concierge Summary:</strong> Living in the Middle East, Europe, North America, or
              Asia? Coordinate verified specialist doctor serials, quarterly diabetes or cardiac screenings, and
              <strong> 10-30% Member Discounts</strong> at contracted partner hospitals in <strong>Feni Sadar</strong>{" "}
              for your parents — managed directly over WhatsApp with transparent digital billing.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on Probashi WhatsApp Desk
              </a>
              <Link
                href="/en/membership"
                prefetch={false}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground hover:border-emerald-300 transition-colors"
              >
                View Family Membership Plans
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* 3-Step Remote Process */}
          <section aria-labelledby="probashi-steps" className="space-y-5">
            <h2 id="probashi-steps" className="text-2xl font-bold text-foreground">
              How Expatriate Parent Care Works in 3 Steps
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                <HeartHandshake className="h-6 w-6 text-emerald-600" />
                <h3 className="text-lg font-bold text-foreground">1. Register Parents & Share Symptoms</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Message our Probashi desk on WhatsApp with your parent&apos;s age, location in Feni (Sadar or
                  upazilas), and existing prescriptions or chronic conditions.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                <ShieldCheck className="h-6 w-6 text-emerald-600" />
                <h3 className="text-lg font-bold text-foreground">2. Verified Doctor & Lab Booking</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We help match the right{" "}
                  <Link href="/en/consultants" prefetch={false} className="text-emerald-700 underline">
                    Feni specialist doctor
                  </Link>{" "}
                  and arrange diagnostic tests at contracted Feni Sadar partner labs with 10-30% member savings.
                </p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
                <FileCheck2 className="h-6 w-6 text-emerald-600" />
                <h3 className="text-lg font-bold text-foreground">3. Transparent Updates & Follow-Up</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Understand lab reports clearly with our{" "}
                  <Link href="/en/tests" prefetch={false} className="text-emerald-700 underline">
                    English Test Guides
                  </Link>{" "}
                  and estimate upcoming diagnostic costs anytime via our{" "}
                  <Link href="/en/tools/test-calculator" prefetch={false} className="text-emerald-700 underline">
                    Test Calculator
                  </Link>
                  .
                </p>
              </div>
            </div>
          </section>

          {/* Direct Support Card */}
          <section className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-foreground">Need Urgent Help Coordinating a Parent Visit?</h2>
              <p className="text-sm text-muted-foreground">
                Our Feni Sadar local team responds quickly to overseas WhatsApp messages and direct hotline calls.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`tel:${hotlineE164}`}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-background px-4 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
              >
                <PhoneCall className="h-4 w-4" />
                Call Bangladesh Desk
              </a>
              <Link
                href="/en/emergency/first-aid"
                prefetch={false}
                className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
              >
                First-Aid Protocols
              </Link>
            </div>
          </section>

          <AdSenseUnit variant="banner" format="horizontal" />

          {/* FAQs */}
          <section id="faq-section" className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-emerald-600" />
              <h2 className="text-2xl font-bold text-foreground">
                Frequently Asked Questions (Probashi Care)
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EN_PROBASHI_FAQS.map((faq) => (
                <div key={faq.q} className="rounded-2xl border border-border bg-card p-5 space-y-2">
                  <h3 className="font-bold text-base text-foreground">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* High-Converting Bottom CTA Banner (matching /probashi) */}
          <section className="rounded-3xl py-10 px-6 sm:py-14 sm:px-10 bg-gradient-to-r from-emerald-600 via-primary to-teal-700 text-white relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
            <div className="relative mx-auto max-w-4xl text-center space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 text-white text-xs font-bold border border-white/30 backdrop-blur-xs shadow-xs">
                <span>🌍</span>
                <span>Trusted by NRB Families</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold leading-tight">
                Ensure Your Family&apos;s Healthcare in Feni Today
              </h2>
              <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto leading-relaxed">
                Claim a free digital Health Club card for your parents or message our Probashi WhatsApp desk for direct doctor serials and partner test discounts.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white text-emerald-900 hover:bg-white/95 px-7 py-3.5 rounded-2xl shadow-xl font-bold text-sm sm:text-base cursor-pointer"
                >
                  <MessageCircle className="h-5 w-5 text-emerald-600 fill-current" />
                  <span>Message on WhatsApp</span>
                </a>
                <Link
                  href="/register?plan=free&source=probashi_en_bottom"
                  prefetch={false}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-slate-950 hover:bg-slate-900 text-white border-2 border-white/80 font-bold text-sm sm:text-base shadow-2xl transition-all cursor-pointer"
                >
                  <Users className="h-5 w-5 text-emerald-400 shrink-0" />
                  <span>Claim Free Family Card (৳0)</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
