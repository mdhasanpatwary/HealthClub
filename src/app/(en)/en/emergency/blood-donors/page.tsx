import type { Metadata } from "next";
import Link from "next/link";
import {
  Heart,
  PhoneCall,
  Droplets,
  PlusCircle,
  UserCheck,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { EmergencyTabsNav } from "@/app/(bn)/emergency/components/EmergencyTabsNav";
import { BloodDonorDirectory } from "@/app/(bn)/emergency/components/BloodDonorDirectory";
import { FeniBloodBanksSection } from "@/app/(bn)/emergency/components/FeniBloodBanksSection";
import { BloodDonorHowItWorks } from "@/app/(bn)/emergency/components/BloodDonorHowItWorks";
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

const PAGE_URL = `${SITE_URL}/en/emergency/blood-donors`;
const BN_URL = `${SITE_URL}/emergency/blood-donors`;
const PAGE_TITLE = "Blood Donors Directory in Feni | Voluntary Blood Banks";
const PAGE_DESC =
  "Verified voluntary blood donors in Feni across A+, B+, O+, AB+ and rare Rh-negative blood groups. Direct phone & WhatsApp numbers for urgent blood needs.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: buildCanonicalAlternates(PAGE_URL, {
    bnUrl: BN_URL,
    enUrl: PAGE_URL,
  }),
  keywords: [
    "blood donors in feni",
    "blood donor in feni",
    "feni blood donors",
    "feni blood donor directory",
    "feni blood bank contact number",
    "voluntary blood donors in feni",
    "emergency blood donors in feni",
    "o negative blood donor feni",
    "red crescent blood center feni",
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

const EN_DONOR_FAQS: FAQItem[] = [
  {
    question: "How do I find an urgent blood donor in Feni?",
    answer:
      "Select your required blood group (A+, B+, O+, AB-, etc.) and upazila in the Health Club directory below to call or WhatsApp verified donors directly. You can also call the Red Crescent Blood Center Feni hotline at 01819-887766.",
  },
  {
    question: "Where can I find rare Rh-negative blood groups in Feni?",
    answer:
      "For rare negative groups (O-, A-, B-, AB-), filter by blood group in the directory below and contact Red Crescent Blood Center Feni (01819-887766) or the Feni Rare Negative Support Cell (01852-919044) immediately.",
  },
  {
    question: "How often can a healthy person donate blood?",
    answer:
      "Healthy adults aged 18 to 60 weighing at least 45 kg with normal blood pressure can safely donate blood every 3 months (men) or every 4 months (women).",
  },
  {
    question: "Is there any fee to contact or register as a voluntary blood donor?",
    answer:
      "No. Health Club's blood donor directory is 100% free and humanitarian. Anyone can register as a voluntary donor at no cost.",
  },
  {
    question: "What details should family members share when calling a donor?",
    answer:
      "Clearly share the patient's name, condition or surgery type, hospital name and bed number, exact blood group, number of bags needed, and required time.",
  },
];

export default async function EnglishEmergencyBloodDonorsPage() {
  const [{ bloodDonors }, contactSettings] = await Promise.all([
    getEmergencyDataAction(),
    getCachedContactSettings(),
  ]);
  const approvedDonors = bloodDonors.filter((d) => d.status !== "pending");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Emergency", item: `${SITE_URL}/en/emergency` },
        { "@type": "ListItem", position: 3, name: "Blood Donors", item: PAGE_URL },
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
        name: "Voluntary Blood Donor Matching Network in Feni",
        serviceType: "Blood Donation Service",
        areaServed: [
          "Feni Sadar",
          "Daganbhuiyan",
          "Chhagalnaiya",
          "Sonagazi",
          "Parshuram",
          "Fulgazi",
        ],
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#donor-summary", "#donor-bluf", "#emergency-faq-heading"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      mainEntity: EN_DONOR_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={jsonLd} />

      <header className="relative overflow-hidden border-b border-border/40 bg-linear-to-b from-rose-500/5 via-background to-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Emergency", href: "/en/emergency" },
                { label: "Blood Donors" },
              ]}
            />
            <InlineLanguageLink href="/emergency/blood-donors" targetLocale="bn" />
          </div>

          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-bold border border-rose-500/20 shadow-2xs">
              <Heart className="h-3.5 w-3.5 fill-rose-600/30 text-rose-600 animate-pulse" />
              <span>Feni Voluntary Blood Donor Network • {approvedDonors.length}+ Verified Donors</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
              Blood Donors Directory in <span className="text-rose-600 dark:text-rose-500">Feni</span>
            </h1>

            <p className="mx-auto max-w-2xl text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
              Connect instantly with verified voluntary blood donors across all 6 upazilas of Feni by blood group with direct phone and WhatsApp calling.
            </p>

            {/* Direct Answer Capsule (BLUF) */}
            <div
              id="donor-bluf"
              className="mx-auto max-w-3xl p-4 sm:p-5 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-left space-y-2.5 shadow-xs"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Quick Answer & Emergency Blood Hotlines:</span>
              </div>
              <p id="donor-summary" className="text-xs sm:text-sm text-foreground leading-relaxed font-medium">
                Looking for urgent <strong>blood donors in Feni</strong>? Filter verified voluntary donors below by blood group (<strong>A+, B+, O+, AB-</strong>, etc.) and upazila for 1-tap phone or WhatsApp contact. For institutional blood bank reserves, call Bangladesh Red Crescent Blood Center Feni at <strong>01819-887766</strong> or 250-Bed Feni General Hospital at <strong>0331-74011</strong>.
              </p>
            </div>

            {/* Feature Badges */}
            <div className="pt-1 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <Droplets className="h-3.5 w-3.5 text-rose-600" />
                8 Blood Groups
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <UserCheck className="h-3.5 w-3.5 text-primary" />
                Verified Volunteers
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <HeartHandshake className="h-3.5 w-3.5 text-amber-600" />
                100% Free Service
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
                Broker-Free Direct Contact
              </span>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/en/emergency/blood-donors/register"
                prefetch={false}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <PlusCircle className="h-4 w-4" />
                <span>Register as Blood Donor (Free)</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12 sm:space-y-16">
        <EmergencyTabsNav activeTab="donors" locale="en" />

        <section aria-labelledby="blood-donors-directory-heading" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border/60 pb-3">
            <div>
              <h2
                id="blood-donors-directory-heading"
                className="text-xl sm:text-2xl font-extrabold text-foreground font-heading"
              >
                Voluntary Blood Donors List in Feni
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                Verified donors across all 8 blood groups and 6 upazilas of Feni district.
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20 w-fit">
              Voluntary & Free
            </span>
          </div>

          <BloodDonorDirectory initialBloodDonors={approvedDonors} locale="en" />
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        <FeniBloodBanksSection locale="en" />

        <BloodDonorHowItWorks locale="en" />

        <EmergencyFAQ
          hotline={contactSettings.hotline}
          items={EN_DONOR_FAQS}
          title="Blood Donation & Donor Directory FAQs"
          subtitle="Eligibility intervals, finding rare Rh-negative blood in Feni, and free volunteer registration."
          badgeText="Blood Donation FAQ"
          locale="en"
        />

        <CommunityNetworkCTA hotline={contactSettings.hotline} locale="en" />
      </div>
    </div>
  );
}
