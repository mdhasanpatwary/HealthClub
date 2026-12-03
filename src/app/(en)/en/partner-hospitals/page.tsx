import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  ShieldCheck,
  ArrowRight,
  HelpCircle,
  Sparkles,
  Tag,
  Pill,
  PlusCircle,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import PartnerDirectory from "@/components/ui/PartnerDirectory";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { getPartnersAction } from "@/app/actions/partnerActions";
import { FENI_HOSPITALS_DIRECTORY } from "@/data/feniHospitalsData";
import {
  resolvePartnerEnglishName,
  translateBengaliProfileTextToEn,
  toAsciiDigits,
} from "@/lib/seo/bilingualProfileHelper";
import {
  SITE_URL,
  SITE_NAP,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
  formatBdPhoneE164,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import type { Partner } from "@/services/db";

export const dynamic = "force-static";
export const revalidate = false;

const PAGE_URL = `${SITE_URL}/en/partner-hospitals`;
const BN_URL = `${SITE_URL}/partner-hospitals`;

const EN_PARTNER_FAQS = [
  {
    q: "Where are Health Club contracted partner hospitals located?",
    a: "Health Club currently maintains verified, active contracts with hospitals, clinics, and diagnostic centers strictly inside Feni Sadar. Patients residing in Daganbhuiyan, Chhagalnaiya, Sonagazi, Parshuram, and Fulgazi receive full 10-30% member discounts when visiting or referred to our contracted Feni Sadar facilities.",
  },
  {
    q: "How much discount do Health Club members get at Feni Sadar partner diagnostic centers?",
    a: "Active Health Club digital cardholders receive a verified 10-30% Member Discount on pathological tests, digital X-ray, ultrasonography, ECG, Echocardiogram, MRI, and selected outpatient diagnostic investigations at partner facilities in Feni Sadar.",
  },
  {
    q: "Are government hospitals like Feni General Hospital (250 Bed) part of the discount network?",
    a: "No. Government facilities such as Feni 250 Bed General Hospital operate under state-subsidized public fee schedules (৳10 OPD ticket) and are not private commercial discount partners. Health Club member discounts apply exclusively to our contracted private hospitals and diagnostic labs in Feni Sadar.",
  },
  {
    q: "Do I need a physical card to claim partner discounts in Feni?",
    a: "No physical card is required. Present your instant Health Club Digital QR Membership ID at the partner hospital reception or billing counter in Feni Sadar to apply the 10-30% discount before paying.",
  },
];

function findDirectoryMatch(partner: Partner) {
  const normName = partner.name.toLowerCase();
  const slug = (partner.slug || "").toLowerCase();
  return FENI_HOSPITALS_DIRECTORY.find(
    (entry) =>
      (entry.partnerSlug && slug && entry.partnerSlug.toLowerCase() === slug) ||
      normName.includes(entry.nameBn.toLowerCase()) ||
      normName.includes(entry.nameEn.toLowerCase())
  );
}

function getCategoryLabelEn(category: Partner["category"]): string {
  switch (category) {
    case "hospital":
      return "Private Hospital";
    case "diagnostic":
      return "Diagnostic Center";
    case "pharmacy":
      return "Pharmacy & Care";
    default:
      return "Healthcare Partner";
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const title = "Partner Hospitals & Diagnostic Centers in Feni Sadar | Health Club";
  const description =
    "Verified private partner hospitals, clinics, and diagnostic centers in Feni Sadar offering 10-30% member discounts on blood tests, X-ray, ultrasound, MRI, and checkups.";

  return {
    title,
    description,
    keywords: [
      "partner hospitals in feni",
      "feni sadar diagnostic center",
      "best private hospital feni",
      "health club partner network feni",
      "10-30% medical discount feni",
      "mri xray pathology feni sadar",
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

export default async function EnglishPartnerHospitalsPage() {
  const partners = await getPartnersAction();

  const enPartners = partners.map((partner) => {
    const dirMatch = findDirectoryMatch(partner);
    const nameEn = resolvePartnerEnglishName(partner, dirMatch?.nameEn);
    const addressEn =
      translateBengaliProfileTextToEn(dirMatch?.addressBn || partner.address) ||
      "Feni Sadar, Feni, Bangladesh";
    const phoneDisplay = toAsciiDigits(partner.phone || SITE_NAP.hotlineLocal);
    const emergencyDisplay = partner.emergencyPhone
      ? toAsciiDigits(partner.emergencyPhone)
      : undefined;

    return {
      partner,
      nameEn,
      addressEn,
      phoneDisplay,
      emergencyDisplay,
      categoryLabelEn: getCategoryLabelEn(partner.category),
      bnProfileHref: `/partner-hospitals/${partner.slug || partner.id}`,
    };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Verified Partner Hospitals & Diagnostic Centers in Feni Sadar",
        description:
          "Directory of contracted private hospitals and diagnostic labs in Feni Sadar accepting Health Club digital membership cards for 10-30% diagnostic discounts.",
        inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
        reviewedBy: {
          "@type": "Organization",
          name: "Health Club Editorial Team",
          url: `${SITE_URL}/about-us`,
        },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: enPartners.length,
          itemListElement: enPartners.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": item.partner.category === "diagnostic" ? "DiagnosticLab" : "Hospital",
              name: item.nameEn,
              alternateName: item.partner.name,
              url: `${SITE_URL}${item.bnProfileHref}`,
              telephone: formatBdPhoneE164(item.partner.phone),
              address: {
                "@type": "PostalAddress",
                streetAddress: item.addressEn,
                addressLocality: "Feni Sadar",
                addressRegion: "Chattogram Division",
                postalCode: "3900",
                addressCountry: "BD",
              },
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
          { "@type": "ListItem", position: 2, name: "Partner Hospitals (Feni Sadar)", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
        mainEntity: EN_PARTNER_FAQS.map((item) => ({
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
    <div className="bg-background min-h-screen">
      <JsonLd data={jsonLd} />

      {/* Hero Header Section (1:1 parity with /partner-hospitals) */}
      <header className="relative overflow-hidden border-b border-border/40 bg-linear-to-b from-primary/5 via-background to-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
          {/* Breadcrumbs Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Partner Hospitals & Diagnostics (Feni Sadar)" },
              ]}
            />
            <InlineLanguageLink href="/partner-hospitals" targetLocale="bn" />
          </div>

          <div className="text-center space-y-4">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Feni Sadar Healthcare Network ({enPartners.length} Verified Partners)</span>
            </div>

            {/* Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground font-heading">
              Partner Hospitals &amp; Diagnostic Centers{" "}
              <span className="block text-xl sm:text-2xl md:text-3xl text-primary font-bold mt-1">
                (Feni Sadar Contracted Network)
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mx-auto max-w-2xl text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
              Verified private partner hospitals, diagnostic centers, pathology labs, and model pharmacies strictly in{" "}
              <strong>Feni Sadar</strong>. Show your digital Health Club ID at billing for guaranteed 10-30% member discounts.
            </p>

            {/* Quick Highlight Feature Badges */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <Tag className="h-3.5 w-3.5 text-primary" />
                10% - 30% Member Discount
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Pathology &amp; Digital Scans
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <Pill className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                Model Pharmacy Network
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <MapPin className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                Feni Sadar &amp; Mohipal
              </span>
            </div>
          </div>

          {/* Prominent Partner Onboarding CTA Button */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              prefetch={false}
              href="/become-partner"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-primary hover:bg-primary-dark text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer group"
            >
              <PlusCircle className="h-4 w-4 transition-transform group-hover:scale-110" />
              <span>Become a Hospital or Diagnostic Partner</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-10 sm:space-y-16">
        {/* Shared Interactive Partner Directory with English Locale */}
        <section aria-labelledby="partner-directory-heading" className="bg-muted/30 border border-border/80 rounded-3xl p-3.5 sm:p-8 space-y-4">
          <h2 id="partner-directory-heading" className="sr-only">
            Partner Hospital &amp; Diagnostic Directory
          </h2>
          <PartnerDirectory partners={partners} locale="en" />
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Geographic Scope Transparency Note */}
        <section className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/50 dark:bg-amber-950/20 p-5 flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-950/90 dark:text-amber-200/90 space-y-1">
            <p className="font-bold">Strict Feni Sadar Scope &amp; Non-Partner Transparency</p>
            <p>
              Health Club partner discount contracts operate strictly inside <strong>Feni Sadar</strong>. We do
              not maintain active discount agreements in upazilas outside Feni Sadar (Daganbhuiyan, Chhagalnaiya,
              Sonagazi, Parshuram, Fulgazi) or at public government hospitals. Upazila patients are welcomed with
              full 10-30% member benefits when visiting our contracted Feni Sadar facilities listed above.
            </p>
          </div>
        </section>

        {/* Structured Benefit Overview Table */}
        <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-bold text-foreground">
            What Member Benefits Apply at Feni Sadar Partner Facilities?
          </h2>
          <p className="text-sm text-muted-foreground max-w-3xl">
            Instead of fixed promotional bundles that fluctuate by test, Health Club guarantees percentage-based
            member discounts across verified departments in Feni Sadar:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left">
                  <th className="p-3 font-semibold text-foreground">Service Category</th>
                  <th className="p-3 font-semibold text-foreground">Applicable Locations</th>
                  <th className="p-3 font-semibold text-emerald-700 dark:text-emerald-400">Health Club Benefit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                <tr>
                  <td className="p-3 font-medium">Pathology &amp; Blood Panels (CBC, HbA1c, Lipid, LFT)</td>
                  <td className="p-3 text-muted-foreground">Verified Feni Sadar Partner Labs</td>
                  <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-400">10-30% Member Discount</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Radiology &amp; Imaging (X-Ray, USG, CT, MRI)</td>
                  <td className="p-3 text-muted-foreground">Verified Feni Sadar Partner Centers</td>
                  <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-400">10-30% Member Discount</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Cardiac &amp; Hormone Tests (ECG, Echo, TSH)</td>
                  <td className="p-3 text-muted-foreground">Verified Feni Sadar Partner Centers</td>
                  <td className="p-3 font-semibold text-emerald-700 dark:text-emerald-400">10-30% Member Discount</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq-section" className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-emerald-600" />
            <h2 className="text-2xl font-bold text-foreground">
              Frequently Asked Questions (Feni Partner Network)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EN_PARTNER_FAQS.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-border bg-card p-5 space-y-2">
                <h3 className="font-bold text-base text-foreground">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
