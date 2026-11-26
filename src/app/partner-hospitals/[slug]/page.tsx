import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { isMalformedSlug } from "@/lib/slugValidation";
import JsonLd from "@/components/seo/JsonLd";
import HospitalProfileView from "@/components/partner-hospitals/HospitalProfileView";
import {
  getPartnerByIdAction,
  getDoctorsByPartnerIdAction,
  getRelatedPartnersAction,
  getPartnersAction,
} from "@/app/actions/partnerActions";
import { getPartnerReviewsAction } from "@/app/actions/reviewActions";
import { SITE_URL } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { generatePartnerJsonLd } from "@/lib/seo/partnerSchema";
import { FENI_HOSPITALS_DIRECTORY } from "@/data/feniHospitalsData";
import { KNOWN_PARTNER_ALIASES, resolveCanonicalPartnerSlug } from "@/data/partnerSlugAliases";
import {
  formatPartnerMetaTitle,
  formatPartnerMetaDescription,
} from "@/lib/seo/serpSnippetsHelper";

// Pure static SSG: busted on-demand via updateTag("partners") or revalidatePath
export const revalidate = false;
export const dynamicParams = false; // Unknown slugs get instant 404; saves ISR reads & writes. New partners render after deploy or revalidate API call.


// Pre-render all active canonical partner hospital pages at build time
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

  if (isMalformedSlug(slug)) {
    notFound();
  }

  let decodedParam = slug;
  try {
    decodedParam = decodeURIComponent(slug);
  } catch {
    // keep as is
  }

  // 1. Direct alias check (e.g. non-canonical spelling or hyphen variants): immediate 308 permanent redirect
  const aliasCanonical = resolveCanonicalPartnerSlug(decodedParam) || resolveCanonicalPartnerSlug(slug);
  if (aliasCanonical && aliasCanonical !== decodedParam && aliasCanonical !== slug) {
    const targetUrl = aliasCanonical.startsWith("/")
      ? aliasCanonical
      : `/partner-hospitals/${encodeURIComponent(aliasCanonical)}`;
    permanentRedirect(targetUrl);
  }

  if (decodedParam === "feni-sadar-hospital" || decodedParam === "feni-sadar-hospital-guide") {
    permanentRedirect("/blog/feni-sadar-hospital-guide");
  }

  if (decodedParam === "city-pharma-mart") {
    permanentRedirect("/partner-hospitals");
  }

  if (
    decodedParam.startsWith("/blog/") ||
    decodedParam.startsWith("blog/") ||
    decodedParam.includes("/blog/")
  ) {
    const cleanPath = decodedParam.startsWith("/") ? decodedParam : `/${decodedParam}`;
    permanentRedirect(cleanPath);
  }

  const partner = await getPartnerByIdAction(slug);

  if (!partner) {
    permanentRedirect("/partner-hospitals");
  }

  const canonicalSlug = KNOWN_PARTNER_ALIASES[partner.slug || ""] || partner.slug || partner.id;

  if (canonicalSlug && decodedParam !== canonicalSlug) {
    permanentRedirect(`/partner-hospitals/${encodeURIComponent(canonicalSlug)}`);
  }

  const categoryLabel =
    partner.category === "hospital"
      ? "হাসপাতাল"
      : partner.category === "diagnostic"
      ? "ডায়াগনস্টিক সেন্টার"
      : "ফার্মেসি";

  const categoryEn =
    partner.category === "hospital"
      ? "Hospital"
      : partner.category === "diagnostic"
      ? "Diagnostic Center"
      : "Pharmacy";

  const matchedDir = FENI_HOSPITALS_DIRECTORY.find(
    (item) => item.partnerSlug === partner.slug || item.id === partner.id
  );
  const cleanNameEn = matchedDir?.nameEn || "";
  const enPart = cleanNameEn
    ? cleanNameEn
    : `${partner.name} ${categoryEn} Feni`;

  // High-converting bracket title (TODO-389)
  const pageTitle = formatPartnerMetaTitle(partner);
  const ogTitle = `${partner.name} (${categoryLabel}, ফেনী) | ${enPart} - হেলথ ক্লাব`;

  // Mobile SERP optimized description strictly 140-155 characters with power phrases
  const pageDesc = formatPartnerMetaDescription(partner);

  const canonicalUrl = `${SITE_URL}/partner-hospitals/${encodeURIComponent(canonicalSlug)}`;
  const rawImage = partner.imageUrl?.trim();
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
    alternates: buildCanonicalAlternates(canonicalUrl),
    keywords: [
      partner.name,
      partner.address,
      enPart,
      `${enPart} doctor list`,
      `${enPart} serial number`,
      `${enPart} location`,
      `${partner.name} feni`,
      `${partner.name} phone number`,
      `${partner.name} doctors list`,
      `${partner.name} serial`,
      `${partner.name} discount`,
      "feni hospital discount",
      "feni diagnostic center",
      "best hospital in feni",
      "Health Club partner hospital",
      "ফেনী হাসপাতাল",
      "ফেনী ডায়াগনস্টিক সেন্টার",
      "মেডিকেল ডিসকাউন্ট ফেনী",
      "ফেনী প্যাথলজি ল্যাব",
    ],
    openGraph: {
      title: ogTitle,
      description: pageDesc,
      url: canonicalUrl,
      type: "website",
      images: [
        {
          url: ogImage,
          width: imageDimensions.width,
          height: imageDimensions.height,
          alt: partner.name,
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

export default async function PartnerHospitalDetailPage({ params }: PageProps) {
  const { slug } = await params;

  if (isMalformedSlug(slug)) {
    notFound();
  }

  let decodedParam = slug;
  try {
    decodedParam = decodeURIComponent(slug);
  } catch {
    // keep as is
  }

  // 1. Direct alias check (e.g. non-canonical spelling or hyphen variants): immediate 308 permanent redirect
  const aliasCanonical = resolveCanonicalPartnerSlug(decodedParam) || resolveCanonicalPartnerSlug(slug);
  if (aliasCanonical && aliasCanonical !== decodedParam && aliasCanonical !== slug) {
    const targetUrl = aliasCanonical.startsWith("/")
      ? aliasCanonical
      : `/partner-hospitals/${encodeURIComponent(aliasCanonical)}`;
    permanentRedirect(targetUrl);
  }

  if (decodedParam === "feni-sadar-hospital" || decodedParam === "feni-sadar-hospital-guide") {
    permanentRedirect("/blog/feni-sadar-hospital-guide");
  }

  if (decodedParam === "city-pharma-mart") {
    permanentRedirect("/partner-hospitals");
  }

  if (
    decodedParam.startsWith("/blog/") ||
    decodedParam.startsWith("blog/") ||
    decodedParam.includes("/blog/")
  ) {
    const cleanPath = decodedParam.startsWith("/") ? decodedParam : `/${decodedParam}`;
    permanentRedirect(cleanPath);
  }

  const partner = await getPartnerByIdAction(slug);

  if (!partner) {
    permanentRedirect("/partner-hospitals");
  }

  const canonicalSlug = KNOWN_PARTNER_ALIASES[partner.slug || ""] || partner.slug || partner.id;

  if (canonicalSlug && decodedParam !== canonicalSlug) {
    permanentRedirect(`/partner-hospitals/${encodeURIComponent(canonicalSlug)}`);
  }

  const [doctors, relatedPartners, reviewData] = await Promise.all([
    getDoctorsByPartnerIdAction(partner.id),
    getRelatedPartnersAction(partner.category, partner.id, 3),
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
      />
    </>
  );
}
