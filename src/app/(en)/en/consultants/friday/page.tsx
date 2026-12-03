import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Stethoscope, HelpCircle, CalendarCheck, ArrowRight } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { EnDoctorsDirectory } from "../components/EnDoctorsDirectory";
import { getDoctors } from "@/dal/doctorQueries";
import { isDoctorFridaySpecialist } from "@/lib/doctorChamberUtils";
import { toEnDoctorCardItem } from "@/lib/seo/enConsultantsSeo";
import { DEPARTMENTS } from "@/components/consultants/consultantData";
import { DOCTOR_DEPARTMENTS_SEO } from "@/data/doctorSeoData";
import {
  SITE_URL,
  SITE_NAP,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";

export const dynamic = "force-static";
export const revalidate = false;

const PAGE_URL = `${SITE_URL}/en/consultants/friday`;
const BN_URL = `${SITE_URL}/consultants/friday`;
const PAGE_TITLE = "Friday Specialist Doctors in Feni | Chamber Schedule & Serials";
const PAGE_DESC =
  "Verified list of Friday visiting specialist doctors from Dhaka & Chattogram in Feni Sadar: chamber schedules, serial numbers & 10-30% partner lab discounts.";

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

const EN_FRIDAY_FAQS = [
  {
    q: "Which specialist doctors sit on Fridays in Feni?",
    a: "Senior professors and consultants from Dhaka Medical, BSMMU, and Chattogram Medical visit Feni Sadar hospitals and diagnostic centers every Friday across Medicine, Cardiology, Gynecology, Orthopedics, Neurology, and Surgery.",
  },
  {
    q: "How do I book a Friday specialist doctor serial?",
    a: "Call the chamber serial phone listed on each doctor card or message Health Club's official WhatsApp concierge for free Friday serial coordination.",
  },
  {
    q: "Do Health Club discounts apply on Friday lab tests?",
    a: "Yes, Health Club members receive 10-30% member discounts on prescribed diagnostic tests at contracted Feni Sadar partner centers on Fridays as well.",
  },
];

export default async function EnglishFridayConsultantsPage() {
  const allDoctors = await getDoctors();
  const fridayDoctors = allDoctors.filter(isDoctorFridaySpecialist);
  const enDoctors = (fridayDoctors.length > 0 ? fridayDoctors : allDoctors).map(
    toEnDoctorCardItem
  );
  const departments = DEPARTMENTS.filter((d) => d.id !== "all").map((d) => ({
    id: d.id,
    labelEn: DOCTOR_DEPARTMENTS_SEO[d.id]?.nameEn || d.id,
    slug: d.id,
  }));

  const waUrl = getWhatsAppUniversalUrl(
    SITE_NAP.whatsappLocal,
    "Hello Health Club, I need help booking a Friday visiting specialist doctor serial in Feni."
  );

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Doctors in Feni", item: `${SITE_URL}/en/consultants` },
        { "@type": "ListItem", position: 3, name: "Friday Specialists", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      mainEntity: EN_FRIDAY_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <div className="bg-background min-h-screen py-6 sm:py-12">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Doctors in Feni", href: "/en/consultants" },
              { label: "Friday Specialists" },
            ]}
          />
          <InlineLanguageLink href="/consultants/friday" targetLocale="bn" />
        </div>

        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Friday Visiting Consultants • {fridayDoctors.length}+ Specialists</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Friday Specialist Doctors in Feni Sadar
          </h1>
          <p className="text-xs sm:text-base text-muted-foreground leading-relaxed">
            Senior professors and specialist consultants visiting Feni every Friday from Dhaka &amp; Chattogram. Book serials early and enjoy 10-30% member discounts on prescribed lab tests at Feni Sadar partners.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition-colors"
            >
              <span>WhatsApp Friday Serial Desk</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/en/appointment"
              prefetch={false}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border bg-card hover:bg-muted text-foreground font-bold text-xs sm:text-sm transition-colors"
            >
              <CalendarCheck className="h-4 w-4 text-primary" />
              <span>3-Step Booking Wizard</span>
            </Link>
          </div>
        </header>

        <section aria-label="Friday specialist doctors directory">
          <Suspense fallback={<div className="h-96 animate-pulse bg-muted/20 rounded-3xl" />}>
            <EnDoctorsDirectory doctors={enDoctors} departments={departments} />
          </Suspense>
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        <section className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground">
              Frequently Asked Questions (Friday Specialists)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EN_FRIDAY_FAQS.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-border bg-card p-4 space-y-1.5">
                <h3 className="font-bold text-sm text-foreground">{faq.q}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="pt-2 flex items-center gap-2 text-xs text-muted-foreground">
            <Stethoscope className="h-4 w-4 text-primary" />
            <Link href="/en/consultants" prefetch={false} className="text-primary font-semibold underline">
              View All Feni Specialist Doctors →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
