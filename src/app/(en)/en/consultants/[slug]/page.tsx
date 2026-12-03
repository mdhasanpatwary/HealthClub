import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { isMalformedSlug } from "@/lib/slugValidation";
import JsonLd from "@/components/seo/JsonLd";
import { DoctorProfileViewTracker } from "@/components/analytics/DoctorProfileViewTracker";
import DoctorProfileView from "@/components/consultants/DoctorProfileView";
import { getRelatedBlogPostCardsAction } from "@/app/actions/blogAdminActions";
import { getDoctorById, getDoctors, getRelatedDoctors } from "@/dal/doctorQueries";
import { getDepartmentDoctorCountAction } from "@/app/actions/doctorContentLinkActions";
import { SITE_URL, SITE_LOCALE_CONFIG } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { generateDoctorJsonLd } from "@/lib/seo/doctorSchema";
import { resolveDoctorEnglishName } from "@/lib/seo/doctorTransliteration";
import { toEnDoctorCardItem } from "@/lib/seo/enConsultantsSeo";
import { fetchCachedInitialPartnerReviews } from "@/app/actions/reviewHelpers";
import { fetchCachedDoctorReviewsAction } from "@/app/actions/doctorReviewActions";
import { formatDoctorReviewStats } from "@/lib/seo/doctorRatingUtils";
import { resolveCanonicalDoctorSlug } from "@/data/doctorSlugAliases";

export const revalidate = false;
export const dynamicParams = false;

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
  if (isMalformedSlug(slug)) notFound();

  const canonicalSlug = resolveCanonicalDoctorSlug(slug);
  if (canonicalSlug && canonicalSlug.startsWith("/")) notFound();

  const doctor = await getDoctorById(canonicalSlug || slug);
  if (!doctor) notFound();

  const enDoc = toEnDoctorCardItem(doctor);
  const resolvedNameEn = resolveDoctorEnglishName(doctor.name, doctor.nameEn) || enDoc.nameEn;
  const doctorSegment = doctor.slug ? encodeURIComponent(doctor.slug) : doctor.id;
  const bnUrl = `${SITE_URL}/consultants/${doctorSegment}`;
  const enUrl = `${SITE_URL}/en/consultants/${doctorSegment}`;

  const pageTitle = `${resolvedNameEn} | ${enDoc.departmentNameEn} in Feni`;
  const pageDesc = `${resolvedNameEn} (${enDoc.designationEn}) chamber schedule at ${enDoc.chamberNameEn}, Feni: ${enDoc.visitingDaysEn}, serial phone & 10-30% partner lab discounts.`;

  const rawImage = doctor.imageUrl?.trim();
  const hasValidImage = Boolean(rawImage && rawImage.length > 0);
  const ogImage = hasValidImage
    ? rawImage!.startsWith("http")
      ? rawImage!
      : `${SITE_URL}${rawImage!.startsWith("/") ? "" : "/"}${rawImage!}`
    : `${SITE_URL}/og-image.png`;

  return {
    title: pageTitle,
    description: pageDesc,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    openGraph: {
      title: `${pageTitle} | Health Club Feni`,
      description: pageDesc,
      url: enUrl,
      type: "profile",
      locale: SITE_LOCALE_CONFIG.en.ogLocale,
      alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
      images: [
        {
          url: ogImage,
          width: hasValidImage ? 800 : 1200,
          height: hasValidImage ? 800 : 630,
          alt: resolvedNameEn,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | Health Club Feni`,
      description: pageDesc,
      images: [ogImage],
    },
  };
}

export default async function EnglishDoctorDetailPage({ params }: PageProps) {
  const { slug } = await params;
  if (isMalformedSlug(slug)) notFound();

  const canonicalSlug = resolveCanonicalDoctorSlug(slug);
  if (canonicalSlug) {
    const targetUrl = canonicalSlug.startsWith("/")
      ? canonicalSlug
      : `/en/consultants/${encodeURIComponent(canonicalSlug)}`;
    permanentRedirect(targetUrl);
  }

  const doctor = await getDoctorById(slug);
  if (!doctor) notFound();

  let decodedParam = slug;
  try {
    decodedParam = decodeURIComponent(slug);
  } catch {
    // Keep as is
  }
  if (doctor.slug && decodedParam !== doctor.slug) {
    permanentRedirect(`/en/consultants/${encodeURIComponent(doctor.slug)}`);
  }

  const [relatedDoctors, deptDoctorCount, doctorReviewsResult, partnerReviewsResult, relatedArticles] =
    await Promise.all([
      getRelatedDoctors(doctor.department, doctor.id, 4),
      getDepartmentDoctorCountAction(doctor.department),
      fetchCachedDoctorReviewsAction(doctor.id).catch(() => null),
      doctor.partnerId
        ? fetchCachedInitialPartnerReviews(doctor.partnerId).catch(() => null)
        : Promise.resolve(null),
      getRelatedBlogPostCardsAction("", "doctor-guide", undefined, 3).catch(() => []),
    ]);

  const reviewStats =
    doctorReviewsResult?.reviewStats ||
    (partnerReviewsResult?.stats && partnerReviewsResult.stats.totalReviews > 0
      ? formatDoctorReviewStats(partnerReviewsResult.stats, partnerReviewsResult.reviews)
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
        locale="en"
      />
    </>
  );
}
