import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Sparkles,
  PhoneCall,
  Stethoscope,
  ChevronRight,
  HelpCircle,
  CheckCircle2,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { getAppointmentDoctors } from "@/dal/doctorQueries";
import { DEPARTMENT_OPTIONS } from "@/data/departments";
import { DoctorAppointmentWizard } from "@/app/(bn)/appointment/components/DoctorAppointmentWizard";

export const dynamic = "force-static";
export const revalidate = false;

const PAGE_URL = `${SITE_URL}/en/appointment`;
const BN_URL = `${SITE_URL}/appointment`;
const PAGE_TITLE = "Doctor Appointment & Serial Booking in Feni | Health Club";
const PAGE_DESC =
  "Book specialist doctor serials in Feni Sadar in 3 simple steps via Health Club's free WhatsApp concierge. Verified BMDC doctors & 10-30% partner lab discounts.";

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

const EN_APPOINTMENT_FAQS = [
  {
    question: "How do I book a specialist doctor serial in Feni?",
    answer:
      "Select your medical department in Step 1, choose your preferred specialist doctor and chamber in Step 2, and send a pre-filled serial request to Health Club's official WhatsApp concierge in 1 click.",
  },
  {
    question: "Is there any extra fee for serial booking assistance?",
    answer:
      "No. Health Club's appointment coordination is 100% free for both general patients and members. Only the doctor's official chamber consultation fee applies at the hospital.",
  },
  {
    question: "What discounts do Health Club members get?",
    answer:
      "Health Club members receive 10-30% verified discounts on prescribed pathology, X-ray, ultrasound, CT, and MRI tests at contracted partner centers strictly in Feni Sadar.",
  },
  {
    question: "Are Friday visiting specialists from Dhaka & Chattogram included?",
    answer:
      "Yes. Senior professors and consultants from Dhaka and Chattogram visiting Feni Sadar on Fridays are included in our directory and booking wizard.",
  },
];

export default async function EnglishDoctorAppointmentPage() {
  const doctors = await getAppointmentDoctors();

  const jsonLdData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Doctor Appointment", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: PAGE_TITLE,
      url: PAGE_URL,
      description: PAGE_DESC,
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#appointment-quick-summary", "#faq-section"],
      },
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
      mainEntity: EN_APPOINTMENT_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <JsonLd data={jsonLdData} />

      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background pt-8 sm:pt-12 pb-6 sm:pb-8 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-center">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Link href="/en" prefetch={false} className="hover:text-foreground transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/en/consultants" prefetch={false} className="hover:text-foreground transition-colors">
                Doctors in Feni
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-foreground font-semibold">Appointment Desk</span>
            </nav>
            <InlineLanguageLink href="/appointment" targetLocale="bn" />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold shadow-2xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Feni District Specialist Serial Concierge</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight max-w-4xl mx-auto">
            Specialist Doctor Serial &amp; Appointment Desk in Feni
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Verified chamber schedules, consultation fees, and serial booking in 3 simple steps via Health Club&apos;s official WhatsApp desk.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pt-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-card border border-border shadow-2xs font-semibold text-foreground">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              <span>100% Free Serial Support</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-card border border-border shadow-2xs font-semibold text-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span>BMDC Verified Consultants</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-card border border-border shadow-2xs font-semibold text-foreground">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>10-30% Off Partner Lab Tests</span>
            </span>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
        <section
          id="appointment-quick-summary"
          aria-labelledby="quick-summary-title"
          className="rounded-3xl border-2 border-primary/20 bg-primary/5 p-5 sm:p-6 shadow-xs space-y-2.5 max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
            <Stethoscope className="h-4 w-4" />
            <h2 id="quick-summary-title" className="text-xs font-bold text-primary">
              Quick Summary: Appointment &amp; Member Savings
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
            Use our 3-step appointment wizard below to select your specialty, pick a verified Feni Sadar specialist, and confirm your serial over WhatsApp. Health Club members also unlock 10-30% discounts on prescribed lab tests at contracted Feni Sadar partner centers.
          </p>
        </section>

        <section aria-label="3-Step Serial Booking Wizard">
          <DoctorAppointmentWizard
            doctors={doctors}
            departments={DEPARTMENT_OPTIONS}
            locale="en"
          />
        </section>

        <section id="faq-section" className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">
              Frequently Asked Questions (Appointments)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EN_APPOINTMENT_FAQS.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-border bg-card p-5 space-y-2">
                <h3 className="font-bold text-base text-foreground">{faq.question}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
          <div className="pt-2 flex items-center gap-2 text-xs text-muted-foreground">
            <PhoneCall className="h-4 w-4 text-primary" />
            <span>
              Prefer browsing all specialists first? Visit{" "}
              <Link href="/en/consultants" prefetch={false} className="text-primary font-semibold underline">
                Feni Specialist Doctors Directory
              </Link>
              .
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}
