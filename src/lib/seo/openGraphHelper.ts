import type { Metadata } from "next";
import { SITE_URL } from "@/lib/siteConfig";

/**
 * Google Discover & Mobile Feed Image Compliance Constants
 * Reference: Google Search Central - Get on Google Discover
 * - Large images must be at least 1200 px wide.
 * - Enabled by max-image-preview:large setting.
 * - Aspect ratios recommended: 16:9 (1200x675 or 1280x720), 4:3 (1200x900), 1:1 (1200x1200).
 */
export const GOOGLE_DISCOVER_MIN_WIDTH = 1200;
export const GOOGLE_DISCOVER_RECOMMENDED_RATIO = "16:9";
export const GOOGLE_DISCOVER_DEFAULT_WIDTH = 1200;
export const GOOGLE_DISCOVER_DEFAULT_HEIGHT = 675; // 16:9 ratio

/**
 * Standard Robots configuration for Google Discover & AI Engine crawling.
 * Guarantees max-image-preview:large is declared in both standard robots and googleBot tags.
 */
export const DISCOVER_ROBOTS_METADATA: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
  "max-image-preview": "large",
  "max-snippet": -1,
  "max-video-preview": -1,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

/**
 * Resolves an image path into a fully qualified absolute HTTPS URL.
 */
export function formatAbsoluteImageUrl(imageUrl?: string | null): string {
  if (!imageUrl) {
    return `${SITE_URL}/og-image.png`;
  }
  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
    return imageUrl;
  }
  const cleanPath = imageUrl.startsWith("/") ? imageUrl : `/${imageUrl}`;
  return `${SITE_URL}${cleanPath}`;
}

export interface DiscoverImageOptions {
  width?: number;
  height?: number;
  type?: string;
  alt?: string;
}

/**
 * Generates OpenGraph image array formatted for Next.js App Router metadata,
 * compliant with Google Discover 16:9 large image standards.
 */
export function buildDiscoverOpenGraphImages(
  imageUrl?: string | null,
  options?: DiscoverImageOptions
) {
  const absoluteUrl = formatAbsoluteImageUrl(imageUrl);
  const width = options?.width || GOOGLE_DISCOVER_DEFAULT_WIDTH;
  const height = options?.height || GOOGLE_DISCOVER_DEFAULT_HEIGHT;
  const alt = options?.alt || "হেলথ ক্লাব স্বাস্থ্য গাইড ও চিকিৎসা তথ্য";

  // Derive mime type based on extension
  const isWebp = absoluteUrl.endsWith(".webp");
  const isPng = absoluteUrl.endsWith(".png");
  const type = options?.type || (isWebp ? "image/webp" : isPng ? "image/png" : "image/jpeg");

  return [
    {
      url: absoluteUrl,
      width,
      height,
      alt,
      type,
    },
  ];
}

/**
 * Generates Twitter card summary_large_image array.
 */
export function buildDiscoverTwitterImages(imageUrl?: string | null) {
  return [formatAbsoluteImageUrl(imageUrl)];
}

/**
 * Generates a Schema.org ImageObject for Discover eligibility in Article / BlogPosting schemas.
 */
export function buildDiscoverSchemaImage(
  imageUrl?: string | null,
  options?: { width?: number; height?: number; caption?: string }
): Record<string, unknown> {
  const absoluteUrl = formatAbsoluteImageUrl(imageUrl);
  const width = options?.width || GOOGLE_DISCOVER_DEFAULT_WIDTH;
  const height = options?.height || GOOGLE_DISCOVER_DEFAULT_HEIGHT;

  return {
    "@type": "ImageObject",
    url: absoluteUrl,
    width,
    height,
    ...(options?.caption ? { caption: options.caption } : {}),
  };
}

/**
 * Validates whether an image meets Google Discover eligibility criteria.
 */
export function validateDiscoverImageCompliance(image: {
  url: string;
  width?: number;
  height?: number;
}): { isCompliant: boolean; reasons: string[] } {
  const reasons: string[] = [];

  if (!image.url) {
    reasons.push("Image URL is required.");
  }

  if (image.width && image.width < GOOGLE_DISCOVER_MIN_WIDTH) {
    reasons.push(
      `Image width ${image.width}px is below Google Discover minimum threshold of ${GOOGLE_DISCOVER_MIN_WIDTH}px.`
    );
  }

  if (image.width && image.height) {
    const ratio = image.width / image.height;
    // 16:9 is 1.777... allow tolerance between 1.5 and 1.9 for 16:9 or standard crops
    const is16by9 = ratio >= 1.5 && ratio <= 1.9;
    const is4by3 = ratio >= 1.25 && ratio <= 1.45;
    const is1by1 = ratio >= 0.95 && ratio <= 1.05;

    if (!is16by9 && !is4by3 && !is1by1) {
      reasons.push(
        `Aspect ratio (${ratio.toFixed(2)}) deviates from recommended Discover ratios (16:9, 4:3, 1:1).`
      );
    }
  }

  return {
    isCompliant: reasons.length === 0,
    reasons,
  };
}

export interface BuildDiscoverArticleMetadataParams {
  title: string;
  description: string;
  slug: string;
  basePath?: string; // e.g. "/blog" or "/health-tips"
  imageUrl?: string | null;
  imageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
  locale?: string;
}

export interface CanonicalAlternateUrls {
  bnUrl?: string;
  enUrl?: string;
}

/**
 * Standardized Canonical & Hreflang Alternates builder.
 * Supports single-URL Bangladesh geotargeting (bn-BD + x-default) as well as
 * bidirectional Bengali/English hreflang alternates (bn-BD, en-BD, en, x-default).
 */
export function buildCanonicalAlternates(
  canonicalUrl: string,
  alternates?: CanonicalAlternateUrls
): NonNullable<Metadata["alternates"]> {
  const normalizeUrl = (raw: string) =>
    raw.startsWith("http") ? raw : `${SITE_URL}${raw.startsWith("/") ? "" : "/"}${raw}`;

  const cleanUrl = normalizeUrl(canonicalUrl);
  const bnUrl = alternates?.bnUrl ? normalizeUrl(alternates.bnUrl) : cleanUrl;
  const enUrl = alternates?.enUrl ? normalizeUrl(alternates.enUrl) : undefined;

  return {
    canonical: cleanUrl,
    languages: enUrl
      ? {
          "bn-BD": bnUrl,
          "en-BD": enUrl,
          en: enUrl,
          "x-default": bnUrl,
        }
      : {
          "bn-BD": bnUrl,
          "x-default": bnUrl,
        },
  };
}

/**
 * Complete metadata builder for articles, guides and alerts ensuring
 * 100% compliance with Google Discover, OpenGraph, Twitter and SEO indexing.
 */
export function buildDiscoverArticleMetadata(
  params: BuildDiscoverArticleMetadataParams
): Metadata {
  const basePath = params.basePath || "/blog";
  const canonicalUrl = `${SITE_URL}${basePath}/${params.slug}`;
  const fullBrandTitle = `${params.title} | হেলথ ক্লাব`;
  const ogImages = buildDiscoverOpenGraphImages(params.imageUrl, {
    alt: params.imageAlt || fullBrandTitle,
  });
  const twitterImages = buildDiscoverTwitterImages(params.imageUrl);

  return {
    title: params.title,
    description: params.description,
    keywords: params.keywords,
    alternates: buildCanonicalAlternates(canonicalUrl),
    robots: DISCOVER_ROBOTS_METADATA,
    openGraph: {
      title: fullBrandTitle,
      description: params.description,
      url: canonicalUrl,
      type: "article",
      locale: params.locale || "bn_BD",
      alternateLocale: ["en_BD"],
      publishedTime: params.publishedTime,
      modifiedTime: params.modifiedTime,
      siteName: "হেলথ ক্লাব (Health Club)",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: fullBrandTitle,
      description: params.description,
      images: twitterImages,
    },
  };
}

export interface LocaleSwitchPaths {
  bnHref: string;
  enHref: string;
  hasExactCounterpart: boolean;
}

const EXACT_MIRRORED_ROUTES = new Set([
  "/about-us",
  "/appointment",
  "/become-partner",
  "/contact",
  "/doctor-registration",
  "/editorial-policy",
  "/emergency",
  "/emergency/ambulances",
  "/emergency/blood-donors",
  "/emergency/hotlines",
  "/membership",
  "/privacy-policy",
  "/probashi",
  "/terms-conditions",
  "/tools/test-calculator",
]);

const EXACT_MIRRORED_PREFIXES = [
  "/blog",
  "/consultants",
  "/emergency/first-aid",
  "/health-tips",
  "/health-tools",
  "/medicines",
  "/partner-hospitals",
  "/shop",
  "/symptoms",
  "/tests",
];

/**
 * Maps any current public pathname to its exact Bengali and English route counterparts
 * without ever pointing users or crawlers to non-existent /en/* 404 paths.
 */
export function resolveLocaleSwitchPaths(rawPathname?: string | null): LocaleSwitchPaths {
  const cleanPath = (rawPathname || "/").split("?")[0].trim() || "/";
  const normalized = cleanPath !== "/" && cleanPath.endsWith("/") ? cleanPath.slice(0, -1) : cleanPath;

  if (normalized === "/" || normalized === "/en") {
    return { bnHref: "/", enHref: "/en", hasExactCounterpart: true };
  }

  if (normalized.startsWith("/en/")) {
    const bnPath = normalized.slice(3) || "/";
    return { bnHref: bnPath, enHref: normalized, hasExactCounterpart: true };
  }

  if (
    EXACT_MIRRORED_ROUTES.has(normalized) ||
    EXACT_MIRRORED_PREFIXES.some(
      (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`)
    )
  ) {
    return { bnHref: normalized, enHref: `/en${normalized}`, hasExactCounterpart: true };
  }

  if (normalized === "/emergency/ambulances/register") {
    return { bnHref: normalized, enHref: "/en/emergency/ambulances", hasExactCounterpart: false };
  }

  if (normalized === "/emergency/blood-donors/register") {
    return { bnHref: normalized, enHref: "/en/emergency/blood-donors", hasExactCounterpart: false };
  }

  // Fallback for Bengali-only authenticated or utility routes (dashboard, login, register, etc.)
  return { bnHref: normalized, enHref: "/en", hasExactCounterpart: false };
}
