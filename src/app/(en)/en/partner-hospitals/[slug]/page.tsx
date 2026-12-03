import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { isMalformedSlug } from "@/lib/slugValidation";
import JsonLd from "@/components/seo/JsonLd";
import HospitalProfileView from "@/components/partner-hospitals/HospitalProfileView";
import {
  getPartnerById,
  getDoctorsByPartnerId,
  getRelatedPartners,
} from "@/dal/partnerQueries";
import { getPartnersAction } from "@/app/actions/partnerActions";
import { getPartnerReviewsAction } from "@/app/actions/reviewActions";
import { SITE_URL, SITE_LOCALE_CONFIG } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { generatePartnerJsonLd } from "@/lib/seo/partnerSchema";
import { FENI_HOSPITALS_DIRECTORY } from "@/data/feniHospitalsData";
import { resolvePartnerEnglishName } from "@/lib/seo/bilingualProfileHelper";
import { KNOWN_PARTNER_ALIASES, resolveCanonicalPartnerSlug } from "@/data/partnerSlugAliases";

export const revalidate = false;
export const dynamicParams = false;

export async function generateStaticParams() {
  const partners = await getPartnersAction();
  const slugSet = new Set<string>();

  for (const p of partners) {
    if (p.isPartner !== false) {
      const canonical = KNOWN_PARTNER_ALIASES[p.slug || ""] || p.slug || p.id;
      if (canonical && canonical.trim().length > 2) {
        slugSet.add(canonical);
      }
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

  let decodedParam = slug;
  try {
    decodedParam = decodeURIComponent(slug);
  } catch {
    // keep as is
  }

  const aliasCanonical =
    resolveCanonicalPartnerSlug(decodedParam) || resolveCanonicalPartnerSlug(slug);
  if (
    (aliasCanonical && aliasCanonical.startsWith("/")) ||
    decodedParam === "feni-sadar-hospital" ||
    decodedParam === "feni-sadar-hospital-guide" ||
    decodedParam === "city-pharma-mart" ||
    decodedParam.startsWith("/blog/") ||
    decodedParam.startsWith("blog/") ||
    decodedParam.includes("/blog/")
  ) {
    notFound();
  }

  const partner = await getPartnerById(aliasCanonical || slug);
  if (!partner) notFound();

  const canonicalSlug = KNOWN_PARTNER_ALIASES[partner.slug || ""] || partner.slug || partner.id;
  const matchedDir = FENI_HOSPITALS_DIRECTORY.find(
    (item) => item.partnerSlug === partner.slug || item.id === partner.id
  );
  const cleanNameEn = resolvePartnerEnglishName(partner, matchedDir?.nameEn);
  const categoryEn =
    partner.category === "hospital"
      ? "Partner Hospital"
      : partner.category === "diagnostic"
        ? "Partner Diagnostic Center"
        : "Partner Pharmacy";

  const bnUrl = `${SITE_URL}/partner-hospitals/${encodeURIComponent(canonicalSlug)}`;
  const enUrl = `${SITE_URL}/en/partner-hospitals/${encodeURIComponent(canonicalSlug)}`;
  const pageTitle = `${cleanNameEn} | ${categoryEn} in Feni Sadar`;
  const pageDesc = `${cleanNameEn} in Feni Sadar: specialist doctor list, serial phone, address & 10-30% Health Club member discounts on diagnostic tests.`;

  const rawImage = partner.imageUrl?.trim();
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
      type: "website",
      locale: SITE_LOCALE_CONFIG.en.ogLocale,
      alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
      images: [
        {
          url: ogImage,
          width: hasValidImage ? 800 : 1200,
          height: hasValidImage ? 800 : 630,
          alt: cleanNameEn,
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

export default async function EnglishPartnerHospitalDetailPage({ params }: PageProps) {
  const { slug } = await params;
  if (isMalformedSlug(slug)) notFound();

  let decodedParam = slug;
  try {
    decodedParam = decodeURIComponent(slug);
  } catch {
    // keep as is
  }

  const aliasCanonical =
    resolveCanonicalPartnerSlug(decodedParam) || resolveCanonicalPartnerSlug(slug);
  if (
    (aliasCanonical && aliasCanonical.startsWith("/")) ||
    decodedParam === "feni-sadar-hospital" ||
    decodedParam === "feni-sadar-hospital-guide" ||
    decodedParam === "city-pharma-mart" ||
    decodedParam.startsWith("/blog/") ||
    decodedParam.startsWith("blog/") ||
    decodedParam.includes("/blog/")
  ) {
    notFound();
  }

  const partner = await getPartnerById(aliasCanonical || slug);
  if (!partner) notFound();

  const canonicalSlug = KNOWN_PARTNER_ALIASES[partner.slug || ""] || partner.slug || partner.id;
  if (canonicalSlug && decodedParam !== canonicalSlug) {
    permanentRedirect(`/en/partner-hospitals/${encodeURIComponent(canonicalSlug)}`);
  }

  const [doctors, relatedPartners, reviewData] = await Promise.all([
    getDoctorsByPartnerId(partner.id),
    getRelatedPartners(partner.category, partner.id, 3),
    getPartnerReviewsAction(partner.id),
  ]);

  const jsonLdData = generatePartnerJsonLd({
    partner,
    doctors,
    reviews: reviewData.reviews,
    stats: reviewData.stats,
  });

  return (
    <>
      <JsonLd data={jsonLdData} />
      <HospitalProfileView
        partner={partner}
        doctors={doctors}
        relatedPartners={relatedPartners}
        initialStats={reviewData.stats}
        initialReviews={reviewData.reviews}
        locale="en"
      />
    </>
  );
}
