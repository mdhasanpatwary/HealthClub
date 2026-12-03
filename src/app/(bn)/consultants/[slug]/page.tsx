import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { isMalformedSlug } from "@/lib/slugValidation";
import JsonLd from "@/components/seo/JsonLd";
import { DoctorProfileViewTracker } from "@/components/analytics/DoctorProfileViewTracker";
import DoctorProfileView from "@/components/consultants/DoctorProfileView";
import { getDoctorById, getDoctors, getRelatedDoctors } from "@/dal/doctorQueries";
import {
  getRelatedArticlesForDoctorAction,
  getDepartmentDoctorCountAction,
} from "@/app/actions/doctorContentLinkActions";
import { SITE_URL } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { generateDoctorJsonLd } from "@/lib/seo/doctorSchema";
import { resolveDoctorEnglishName } from "@/lib/seo/doctorTransliteration";
import { fetchCachedInitialPartnerReviews } from "@/app/actions/reviewHelpers";
import { fetchCachedDoctorReviewsAction } from "@/app/actions/doctorReviewActions";
import { formatDoctorReviewStats } from "@/lib/seo/doctorRatingUtils";
import {
  formatDoctorMetaTitle,
  formatDoctorMetaDescription,
  generateDoctorKeywords,
} from "@/data/doctorSeoData";
import { resolveCanonicalDoctorSlug } from "@/data/doctorSlugAliases";

// Pre-rendered static pages; busted on-demand via updateTag("doctors") or revalidatePath
export const revalidate = false;
export const dynamicParams = false; // Unknown slugs get instant 404; saves ISR reads & writes. Known aliases redirect at edge via redirectRules.ts.

// Pre-render canonical active doctor pages at build time so zero duplicate alias HTML is generated
export async function generateStaticParams() {
  const doctors = await getDoctors();
  const slugSet = new Set<string>();

  for (const doc of doctors) {
    const canonicalSlug = doc.slug && doc.slug.trim().length > 2 ? doc.slug.trim() : doc.id?.trim();
    if (canonicalSlug && canonicalSlug.length > 2) {
      slugSet.add(canonicalSlug);
    }
  }

  return Array.from(slugSet).map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (isMalformedSlug(slug)) {
    notFound();
  }

  const canonicalSlug = resolveCanonicalDoctorSlug(slug);
  if (canonicalSlug && canonicalSlug.startsWith("/")) {
    notFound();
  }

  const doctor = await getDoctorById(canonicalSlug || slug);
  if (!doctor) {
    notFound();
  }

  const resolvedNameEn = resolveDoctorEnglishName(doctor.name, doctor.nameEn);
  const doctorWithEn = resolvedNameEn ? { ...doctor, nameEn: resolvedNameEn } : doctor;

  const pageTitle = formatDoctorMetaTitle(
    doctor.name,
    doctor.specialty,
    resolvedNameEn,
    doctor.consultationFee
  );
  const ogTitle = `${pageTitle} | হেলথ ক্লাব`;
  const pageDesc = formatDoctorMetaDescription(doctorWithEn);
  const keywords = generateDoctorKeywords(doctorWithEn);

  const doctorCanonicalSegment = doctor.slug ? encodeURIComponent(doctor.slug) : doctor.id;
  const canonicalUrl = `${SITE_URL}/consultants/${doctorCanonicalSegment}`;
  const enUrl = `${SITE_URL}/en/consultants/${doctorCanonicalSegment}`;
  const rawImage = doctor.imageUrl?.trim();
  const hasValidImage = Boolean(rawImage && rawImage.length > 0);
  const ogImage = hasValidImage
    ? (rawImage!.startsWith("http") ? rawImage! : `${SITE_URL}${rawImage!.startsWith("/") ? "" : "/"}${rawImage!}`)
    : `${SITE_URL}/og-image.png`;

  const imageDimensions = hasValidImage
    ? { width: 800, height: 800 }
    : { width: 1200, height: 630 };

  return {
    title: pageTitle,
    description: pageDesc,
    alternates: buildCanonicalAlternates(canonicalUrl, {
      bnUrl: canonicalUrl,
      enUrl,
    }),
    keywords,
    openGraph: {
      title: ogTitle,
      description: pageDesc,
      url: canonicalUrl,
      type: "profile",
      images: [
        {
          url: ogImage,
          width: imageDimensions.width,
          height: imageDimensions.height,
          alt: doctor.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: pageDesc,
      images: [ogImage],
    },
  };
}

export default async function DoctorDetailPage({ params }: PageProps) {
  const { slug } = await params;

  if (isMalformedSlug(slug)) {
    notFound();
  }

  // 1. Check for Bengali-encoded slugs or aliases requiring 301 permanent redirect
  const canonicalSlug = resolveCanonicalDoctorSlug(slug);
  if (canonicalSlug) {
    const targetUrl = canonicalSlug.startsWith("/")
      ? canonicalSlug
      : `/consultants/${encodeURIComponent(canonicalSlug)}`;
    permanentRedirect(targetUrl);
  }

  const doctor = await getDoctorById(slug);

  if (!doctor) {
    notFound();
  }

  // If accessed via ID (e.g. doc_03529e97) or mismatched slug,
  // permanently redirect to the canonical name slug URL
  let decodedParam = slug;
  try {
    decodedParam = decodeURIComponent(slug);
  } catch {
    // Keep as is
  }

  if (doctor.slug && decodedParam !== doctor.slug) {
    permanentRedirect(`/consultants/${encodeURIComponent(doctor.slug)}`);
  }

  const [
    relatedDoctors,
    relatedArticles,
    deptDoctorCount,
    doctorReviewsResult,
    partnerReviewsResult,
  ] = await Promise.all([
    getRelatedDoctors(doctor.department, doctor.id, 4),
    getRelatedArticlesForDoctorAction(doctor.department, doctor.specialty, 3),
    getDepartmentDoctorCountAction(doctor.department),
    fetchCachedDoctorReviewsAction(doctor.id).catch(() => null),
    doctor.partnerId
      ? fetchCachedInitialPartnerReviews(doctor.partnerId).catch(() => null)
      : Promise.resolve(null),
  ]);

  const reviewStats =
    doctorReviewsResult?.reviewStats ||
    (partnerReviewsResult?.stats && partnerReviewsResult.stats.totalReviews > 0
      ? formatDoctorReviewStats(
          partnerReviewsResult.stats,
          partnerReviewsResult.reviews
        )
      : null);

  const jsonLdData = generateDoctorJsonLd(doctor, reviewStats);

  return (
    <>
      <JsonLd data={jsonLdData} />
      <DoctorProfileViewTracker
        doctorId={doctor.id}
        doctorName={doctor.name}
        specialty={doctor.specialty}
        hospital={doctor.chamberName}
        upazila={doctor.upazila || "feni_sadar"}
        isPartnerChamber={Boolean(doctor.partnerId)}
      />
      <DoctorProfileView
        doctor={doctor}
        relatedDoctors={relatedDoctors}
        relatedArticles={relatedArticles}
        deptDoctorCount={deptDoctorCount}
        reviewStats={reviewStats}
      />
    </>
  );
}
