import type { Metadata } from "next";
import Link from "next/link";
import { Heart, PhoneCall, MapPin, Droplets, HelpCircle, PlusCircle } from "lucide-react";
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

const PAGE_URL = `${SITE_URL}/en/emergency/blood-donors`;
const BN_URL = `${SITE_URL}/emergency/blood-donors`;
const PAGE_TITLE = "Blood Donors Directory in Feni | Voluntary Blood Banks";
const PAGE_DESC =
  "Verified voluntary blood donors in Feni across A+, B+, O+, AB+ and rare Rh-negative blood groups. Direct phone numbers for urgent blood needs.";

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

const EN_DONOR_FAQS = [
  {
    q: "How do I find an urgent blood donor in Feni?",
    a: "Browse the verified donor list below by blood group and upazila and call directly, or contact Feni Red Crescent Blood Center at 01819-887766.",
  },
  {
    q: "Is there any fee to contact voluntary blood donors?",
    a: "No. All donors in the Health Club directory are voluntary and the service is 100% free.",
  },
  {
    q: "How can I register as a voluntary blood donor in Feni?",
    a: "Click 'Register as Blood Donor' above to submit your blood group, upazila, and contact number for verification.",
  },
];

export default async function EnglishEmergencyBloodDonorsPage() {
  const { bloodDonors } = await getEmergencyDataAction();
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
      "@type": "FAQPage",
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      mainEntity: EN_DONOR_FAQS.map((faq) => ({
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
              { label: "Blood Donors" },
            ]}
          />
          <InlineLanguageLink href="/emergency/blood-donors" targetLocale="bn" />
        </div>

        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/20 text-xs font-bold uppercase tracking-wider">
            <Heart className="h-3.5 w-3.5" />
            <span>Voluntary Blood Donors • Feni District</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Blood Donors Directory in Feni ({approvedDonors.length}+ Verified Donors)
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Verified voluntary blood donors across A+, A-, B+, B-, O+, O-, AB+, and AB- blood groups in Feni Sadar and surrounding upazilas.
          </p>
          <div className="pt-1">
            <Link
              href="/emergency/blood-donors/register"
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border bg-card hover:bg-muted text-xs font-bold text-foreground transition-colors"
            >
              <PlusCircle className="h-3.5 w-3.5 text-rose-600" />
              <span>Register as Blood Donor (Free)</span>
            </Link>
          </div>
        </header>

        <EmergencyTabsNav activeTab="donors" locale="en" />

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {approvedDonors.map((donor) => {
            const nameEn = translateBengaliProfileTextToEn(donor.name) || donor.name;
            const upazilaEn = translateBengaliProfileTextToEn(donor.upazila) || donor.upazila;
            const phoneDisplay = toAsciiDigits(donor.phone);

            return (
              <article
                key={donor.id}
                className="rounded-2xl border border-border/80 bg-card p-5 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge className="bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/25 font-extrabold text-sm px-3">
                      <Droplets className="h-3.5 w-3.5 mr-1" />
                      {donor.bloodGroup}
                    </Badge>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        donor.isAvailable
                          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {donor.isAvailable ? "Available" : "Recently Donated"}
                    </span>
                  </div>
                  <h2 className="font-heading text-base font-bold text-foreground">{nameEn}</h2>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-rose-600 shrink-0" />
                    <span>{upazilaEn}, Feni</span>
                  </p>
                </div>

                <a
                  href={`tel:${formatBdPhoneE164(donor.phone)}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>Call Donor: {phoneDisplay}</span>
                </a>
              </article>
            );
          })}
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        <section className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-rose-600" />
            <h2 className="text-xl font-bold text-foreground">Blood Donor FAQs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EN_DONOR_FAQS.map((faq) => (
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
