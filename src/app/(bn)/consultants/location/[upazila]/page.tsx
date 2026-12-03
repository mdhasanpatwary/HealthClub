import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  HeartHandshake,
  HelpCircle,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import DoctorDirectory from "@/components/ui/DoctorDirectory";
import CommunityNetworkCTA from "@/components/common/CommunityNetworkCTA";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getDoctors } from "@/dal/doctorQueries";
import { toDoctorCardItem } from "@/lib/doctorFormat";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import {
  detectUpazilaFromText,
  getAllUpazilaSlugs,
  getUpazilaSeoConfig,
} from "@/data/feniLocations";
import type { Doctor } from "@/services/db";
import { generateConsultantLocationJsonLd, getHighDensityLocationFaqs } from "../../utils/consultantJsonLd";
import { UpazilaLocalHealthGuide } from "./components/UpazilaLocalHealthGuide";

export const revalidate = false; // Pure static SSG (zero ISR writes)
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

  if (!seo) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/consultants/location/${seo.slug}`;

  return {
    title: seo.metaTitleBn,
    description: seo.metaDescriptionBn,
    keywords: seo.keywords,
    alternates: buildCanonicalAlternates(canonicalUrl, {
      bnUrl: canonicalUrl,
      enUrl: `${SITE_URL}/en/consultants/location/${seo.slug}`,
    }),
    openGraph: {
      title: seo.metaTitleBn,
      description: seo.metaDescriptionBn,
      url: canonicalUrl,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.metaTitleBn,
      description: seo.metaDescriptionBn,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

/**
 * Selects a balanced multi-specialty subset of Feni Sadar referral doctors when an upazila
 * has no direct local chamber entries in the directory, ensuring broad department coverage.
 */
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
    if (selected.length >= limit) break;
    const match = allDoctors.find(
      (doc) => doc.department === dept && !usedIds.has(doc.id)
    );
    if (match) {
      selected.push(match);
      usedIds.add(match.id);
    }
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

export default async function UpazilaDoctorLandingPage({ params }: PageProps) {
  const { upazila } = await params;
  const seo = getUpazilaSeoConfig(upazila);

  if (!seo) {
    notFound();
  }

  const allDoctors = await getDoctors();
  const filteredDoctors = allDoctors.filter((doctor) => {
    const resolvedUpazila = doctor.upazila || detectUpazilaFromText(doctor.chamberAddress);
    return resolvedUpazila === seo.id;
  });

  const isReferralFallback = filteredDoctors.length === 0;
  const pageUrl = `${SITE_URL}/consultants/location/${seo.slug}`;

  const locationFaqs = getHighDensityLocationFaqs(seo, { isReferralFallback });
  const locationDoctors = isReferralFallback
    ? selectMultiSpecialtyReferralDoctors(allDoctors, 15)
    : filteredDoctors;
  const jsonLdData = generateConsultantLocationJsonLd({
    pageUrl,
    upzSeo: seo,
    doctors: locationDoctors,
    isReferralFallback,
  });

  const isSubDistrict = seo.id !== "feni-sadar";

  return (
    <div className="bg-background min-h-screen py-4 sm:py-10">
      <JsonLd data={jsonLdData} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">
        <Breadcrumbs
          items={[
            { label: "হোম", labelEn: "Home", href: "/" },
            { label: "বিশেষজ্ঞ ডাক্তার", labelEn: "Specialist Doctors", href: "/consultants" },
            { label: seo.nameBn, labelEn: seo.nameEn },
          ]}
        />

        <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-emerald-800 dark:text-emerald-300 border border-primary/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
            <Stethoscope className="h-3.5 w-3.5" />
            <span>{seo.nameBn} স্বাস্থ্য ডিরেক্টরি</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold text-secondary dark:text-white tracking-tight">
            {seo.heroHeadlineBn}
          </h1>
          <p className="text-xs sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {seo.metaDescriptionBn}
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-3 gap-1.5 sm:gap-4 max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1 sm:gap-3 p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-card border border-border/80 shadow-xs">
            <div className="h-6 w-6 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <ShieldCheck className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            </div>
            <div>
              <h2 className="text-[10px] sm:text-sm font-bold text-foreground">যাচাইকৃত বিশেষজ্ঞ</h2>
              <p className="text-[11px] sm:text-xs text-muted-foreground hidden sm:block">বিএমডিসি নিবন্ধিত ডাক্তার তালিকা</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1 sm:gap-3 p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-card border border-border/80 shadow-xs">
            <div className="h-6 w-6 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <PhoneCall className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            </div>
            <div>
              <h2 className="text-[10px] sm:text-sm font-bold text-foreground">সরাসরি সিরিয়াল</h2>
              <p className="text-[11px] sm:text-xs text-muted-foreground hidden sm:block">চেম্বার ও হাসপাতাল হটলাইন</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1 sm:gap-3 p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-card border border-border/80 shadow-xs">
            <div className="h-6 w-6 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <HeartHandshake className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            </div>
            <div>
              <h2 className="text-[10px] sm:text-sm font-bold text-foreground">
                {isSubDistrict ? "ফেনী সদর ছাড়" : "সদর পার্টনার ছাড়"}
              </h2>
              <p className="text-[11px] sm:text-xs text-muted-foreground hidden sm:block">
                কেবল ফেনী সদর পার্টনারে ১০-৩০% ছাড়
              </p>
            </div>
          </div>
        </div>

        <UpazilaLocalHealthGuide seo={seo} isReferralFallback={isReferralFallback} />

        <div className="sm:bg-muted/30 sm:border sm:border-border/80 sm:rounded-3xl sm:p-8 space-y-5">
          {isReferralFallback && (
            <div
              role="region"
              aria-labelledby="referral-directory-heading"
              className="rounded-2xl border border-primary/25 bg-primary/5 p-3.5 sm:p-4 text-xs sm:text-sm text-foreground flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-bold text-primary">
                  <MapPin className="h-4 w-4 shrink-0" />
                  <h2 id="referral-directory-heading">
                    উপজেলার সরাসরি চেম্বারের পরিবর্তে নিকটস্থ ফেনী সদর রেফারেল বিশেষজ্ঞ ({seo.nameBn})
                  </h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  বর্তমানে {seo.nameBn} উপজেলায় সরাসরি তালিকাভুক্ত চেম্বার (০টি) না থাকায়, {seo.nameBn}-এর
                  রোগীদের সুবিধার্থে নিকটস্থ ফেনী সদরের ({seo.localHealthProfile.travelTimeBn}) প্রধান
                  রেফারেল বিশেষজ্ঞ ডাক্তারদের তালিকা দেখানো হচ্ছে। সকল ৩০৮+ ডাক্তার দেখতে মূল
                  ডিরেক্টরি ব্যবহার করুন।
                </p>
              </div>
              <Link
                prefetch={false}
                href="/consultants"
                className="inline-flex items-center gap-1.5 shrink-0 px-3.5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition-opacity self-start sm:self-center"
              >
                <span>সকল ফেনী সদর ডাক্তার</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          <Suspense fallback={<div className="h-96 animate-pulse bg-muted/20 rounded-3xl" />}>
            <DoctorDirectory
              doctors={locationDoctors.map(toDoctorCardItem)}
              initialDept="all"
              initialUpazila={isReferralFallback ? "all" : seo.id}
              isLocationPage={true}
            />
          </Suspense>
        </div>

        {/* Location-Specific High-Density FAQ Section (AEO & Speakable Specification) */}
        {locationFaqs && locationFaqs.length > 0 && (
          <div className="max-w-4xl mx-auto space-y-4 pt-4">
            <div className="flex items-center gap-2 text-foreground font-bold text-lg sm:text-xl">
              <HelpCircle className="h-5 w-5 text-primary" />
              <h2 id="location-heading">{seo.nameBn} স্বাস্থ্যসেবা ও ডাক্তার সিরিয়াল সম্পর্কিত প্রশ্নোত্তর</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {locationFaqs.map((faq, i) => (
                <div key={i} className="p-4 rounded-2xl bg-card border border-border/80 shadow-xs space-y-2">
                  <h3 className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                    {faq.question}
                  </h3>
                  <p className="faq-answer text-[11px] sm:text-xs text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <CommunityNetworkCTA />
      </div>
    </div>
  );
}
