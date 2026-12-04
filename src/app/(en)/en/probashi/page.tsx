import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle, Users } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import JsonLd from "@/components/seo/JsonLd";
import {
  SITE_URL,
  SITE_NAP,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";

import { ProbashiHero } from "@/app/(bn)/probashi/components/ProbashiHero";
import { ProbashiWorkflow } from "@/app/(bn)/probashi/components/ProbashiWorkflow";
import { ProbashiConciergeForm } from "@/app/(bn)/probashi/components/ProbashiConciergeForm";
import { ProbashiBenefits } from "@/app/(bn)/probashi/components/ProbashiBenefits";
import {
  ProbashiFaqSection,
  EN_PROBASHI_FAQS,
} from "@/app/(bn)/probashi/components/ProbashiFaqSection";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG

const PAGE_URL = `${SITE_URL}/en/probashi`;
const BN_URL = `${SITE_URL}/probashi`;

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
  const contactSettings = await getCachedContactSettings();
  const hotline = contactSettings?.whatsapp || contactSettings?.hotline || "01886763849";

  const defaultMsg =
    "Hello Health Club Probashi Desk, I am living abroad and want to coordinate specialist doctor serials and partner discounts for my family in Feni.";
  const directWhatsAppUrl = getWhatsAppUniversalUrl(hotline, defaultMsg);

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
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <JsonLd data={jsonLd} />

      {/* 1. Hero Section */}
      <ProbashiHero hotline={hotline} locale="en" />

      {/* 2. 4-Step Process Section */}
      <ProbashiWorkflow locale="en" />

      {/* 3. Form & Direct WhatsApp Section */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-block text-xs font-bold text-primary tracking-widest uppercase bg-primary/10 px-3.5 py-1 rounded-full border border-primary/20 mb-2.5">
              Direct Contact
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-secondary dark:text-white">
              Enter Required Patient Details
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              If you prefer, you can also chat directly with our coordinator on WhatsApp without filling out the form.
            </p>
          </div>

          <ProbashiConciergeForm hotline={hotline} locale="en" />
        </div>
      </section>

      {/* 4. Core Benefits & Safeguards */}
      <ProbashiBenefits locale="en" />

      {/* 5. FAQs */}
      <ProbashiFaqSection locale="en" />

      {/* 6. High-Converting Bottom CTA Banner */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-emerald-600 via-primary to-teal-700 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 text-white text-xs font-bold border border-white/30 backdrop-blur-xs mb-3 shadow-xs">
            <span>🌍</span>
            <span>First Choice for Expatriates</span>
          </div>

          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold leading-tight">
            Ensure Your Family&apos;s Healthcare in Feni Today
          </h2>

          <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto leading-relaxed">
            Claim a free Health Club card for your parents or family members now, or send a direct serial request on WhatsApp.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-white text-emerald-900 hover:bg-white/95 px-7 py-6 rounded-2xl shadow-xl font-bold gap-2 text-sm sm:text-base cursor-pointer"
              )}
            >
              <MessageCircle className="h-5 w-5 text-emerald-600 fill-current" />
              <span>Message on WhatsApp</span>
            </a>

            <Link
              href="/register?plan=free&source=probashi_en_bottom"
              prefetch={false}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4.5 rounded-2xl bg-slate-950 hover:bg-slate-900 text-white border-2 border-white/80 font-bold text-sm sm:text-base shadow-2xl hover:shadow-emerald-950/50 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Users className="h-5 w-5 text-emerald-400 shrink-0" />
              <span>Claim Free Family Card (BDT 0)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
