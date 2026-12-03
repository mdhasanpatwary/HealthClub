import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  HelpCircle,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { EnDoctorsDirectory } from "../../components/EnDoctorsDirectory";
import { getDoctors } from "@/dal/doctorQueries";
import {
  detectUpazilaFromText,
  getAllUpazilaSlugs,
  getUpazilaSeoConfig,
} from "@/data/feniLocations";
import { DEPARTMENTS } from "@/components/consultants/consultantData";
import { DOCTOR_DEPARTMENTS_SEO } from "@/data/doctorSeoData";
import { toEnDoctorCardItem } from "@/lib/seo/enConsultantsSeo";
import { translateBengaliProfileTextToEn } from "@/lib/seo/bilingualProfileHelper";
import type { Doctor } from "@/services/db";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const revalidate = false;
export const dynamicParams = false;

interface PageProps {
  params: Promise<{ upazila: string }>;
}

export async function generateStaticParams() {
  return getAllUpazilaSlugs().map((upazila) => ({ upazila }));
}

export async function generateMetadata({ params }: PageProps) {
  const { upazila } = await params;
  const seo = getUpazilaSeoConfig(upazila);
  if (!seo) notFound();

  const isFeniSadar = seo.slug === "feni-sadar";
  const bnUrl = `${SITE_URL}/consultants/location/${seo.slug}`;
  const enUrl = `${SITE_URL}/en/consultants/location/${seo.slug}`;

  const title = isFeniSadar
    ? "Specialist Doctors in Feni Sadar | Chamber Schedules & Serials"
    : `Specialist Doctors for ${seo.nameEn} Patients | Feni Sadar Referral Guide`;
  const description = isFeniSadar
    ? "Browse verified specialist doctors in Feni Sadar (Trunk Road, SSK Road, Hospital Road) with chamber schedules and 10-30% partner lab discounts."
    : `Government Upazila Health Complex info for ${seo.nameEn}, emergency ambulance guidance, and nearest Feni Sadar referral specialist doctors.`;

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    openGraph: {
      title,
      description,
      url: enUrl,
      siteName: "Health Club Feni",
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

function selectMultiSpecialtyReferralDoctors(allDoctors: Doctor[], limit = 15): Doctor[] {
  const priorityDepartments = [
    "medicine",
    "cardiology",
    "gynecology",
    "pediatrics",
    "orthopedics",
    "surgery",
    "ent",
    "ophthalmology",
    "skin",
    "neurology",
    "gastroenterology",
    "urology",
  ];
  const selected: Doctor[] = [];
  const usedIds = new Set<string>();

  for (const dept of priorityDepartments) {
    const match = allDoctors.find((d) => d.department === dept && !usedIds.has(d.id));
    if (match) {
      selected.push(match);
      usedIds.add(match.id);
    }
    if (selected.length >= limit) break;
  }

  for (const doc of allDoctors) {
    if (selected.length >= limit) break;
    if (!usedIds.has(doc.id)) {
      selected.push(doc);
      usedIds.add(doc.id);
    }
  }

  return selected;
}

export default async function EnglishConsultantLocationPage({ params }: PageProps) {
  const { upazila } = await params;
  const seo = getUpazilaSeoConfig(upazila);
  if (!seo) notFound();

  const isFeniSadar = seo.slug === "feni-sadar";
  const allDoctors = await getDoctors();

  const localDoctors = allDoctors.filter((doc) => {
    const resolved =
      doc.upazila || detectUpazilaFromText(`${doc.chamberName} ${doc.chamberAddress}`);
    return resolved === seo.slug;
  });

  const isReferralFallback = !isFeniSadar && localDoctors.length === 0;
  const displayDoctors = (
    localDoctors.length > 0 ? localDoctors : selectMultiSpecialtyReferralDoctors(allDoctors, 15)
  ).map(toEnDoctorCardItem);

  const departments = DEPARTMENTS.filter((d) => d.id !== "all").map((d) => ({
    id: d.id,
    labelEn: DOCTOR_DEPARTMENTS_SEO[d.id]?.nameEn || d.id,
    slug: d.id,
  }));

  const govtFacilityEn =
    translateBengaliProfileTextToEn(seo.localHealthProfile.govtFacilityNameBn) ||
    `${seo.nameEn} Upazila Health Complex`;
  const govtDetailsEn =
    translateBengaliProfileTextToEn(seo.localHealthProfile.govtFacilityDetailsBn) ||
    `Public government healthcare facility serving ${seo.nameEn} with morning OPD and 24/7 emergency triage.`;
  const opdHoursEn =
    translateBengaliProfileTextToEn(seo.localHealthProfile.opdHoursBn) ||
    "Sat–Thu 8:30 AM – 2:30 PM; Emergency 24/7";

  const enFaqs = [
    {
      q: `Where should ${seo.nameEn} patients go for specialist doctor consultations?`,
      a: isFeniSadar
        ? "Feni Sadar hosts all major specialist chambers along Trunk Road, SSK Road, and Hospital Road."
        : `For primary care and emergencies, visit ${govtFacilityEn}. For advanced specialist consultations, MRI/CT, or surgery, patients are referred to nearby Feni Sadar.`,
    },
    {
      q: `Does the 10-30% Health Club member discount apply in ${seo.nameEn}?`,
      a: "10-30% member discount applies only at verified partner facilities in Feni Sadar. Health Club has no contracted partner clinics or labs outside Feni Sadar.",
    },
  ];

  const pageUrl = `${SITE_URL}/en/consultants/location/${seo.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Doctors in Feni", item: `${SITE_URL}/en/consultants` },
        { "@type": "ListItem", position: 3, name: seo.nameEn, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      mainEntity: enFaqs.map((faq) => ({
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
              { label: seo.nameEn },
            ]}
          />
          <InlineLanguageLink href={`/consultants/location/${seo.slug}`} targetLocale="bn" />
        </div>

        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
            <MapPin className="h-3.5 w-3.5" />
            <span>{seo.nameEn}, Feni District</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            {isFeniSadar
              ? "Specialist Doctors in Feni Sadar"
              : `Specialist Doctors for ${seo.nameEn} Patients (Feni Sadar Referral)`}
          </h1>
          <p className="text-xs sm:text-base text-muted-foreground leading-relaxed">
            {isReferralFallback
              ? `There are currently no direct chamber listings in ${seo.nameEn} in our directory. Below are the nearest multi-specialty referral doctors in Feni Sadar alongside local government health complex info.`
              : `Verified specialist doctor chamber schedules and serial hotlines in ${seo.nameEn}.`}
          </p>
        </header>

        {/* Local Government Health Complex Info */}
        <section className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
            <Building2 className="h-4 w-4" />
            <span>Local Government Healthcare Facility ({seo.nameEn})</span>
          </div>
          <h2 className="font-heading text-xl font-bold text-foreground">{govtFacilityEn}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{govtDetailsEn}</p>
          <p className="text-xs font-semibold text-foreground">
            OPD &amp; Emergency Hours: <span className="text-muted-foreground font-normal">{opdHoursEn}</span>
          </p>
        </section>

        {/* Strict Geographic Partner Discount Policy Notice */}
        <section className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-foreground/90 space-y-1">
            <p className="font-bold">Partner Discount Policy (Feni Sadar Scope)</p>
            <p className="text-muted-foreground">
              The <strong>10-30% member discount applies only at verified partner facilities in Feni Sadar</strong>. Health Club has no contracted partner hospitals or diagnostic centers in {isFeniSadar ? "other upazilas" : seo.nameEn}. Residents of {seo.nameEn} receive full 10-30% member savings when visiting contracted partners in Feni Sadar.
            </p>
          </div>
        </section>

        {/* Doctors Directory */}
        <section aria-label="Referral specialist doctors directory" className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-lg sm:text-xl font-bold text-foreground flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-primary" />
              <span>
                {isReferralFallback
                  ? `Nearest Feni Sadar Referral Specialists for ${seo.nameEn}`
                  : `Specialist Doctors in ${seo.nameEn}`}
              </span>
            </h2>
            <Link
              href="/en/partner-hospitals"
              prefetch={false}
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>Feni Sadar Partners</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <Suspense fallback={<div className="h-80 animate-pulse bg-muted/20 rounded-3xl" />}>
            <EnDoctorsDirectory doctors={displayDoctors} departments={departments} />
          </Suspense>
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        <section className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground">Frequently Asked Questions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {enFaqs.map((faq) => (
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
