import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

// Cache sitemap statically at build time; on-demand revalidation via revalidatePath("/sitemap.xml")
export const revalidate = false;
import { getDoctorSitemapEntriesAction } from "@/app/actions/doctorQueryActions";
import { getPartnersAction } from "@/app/actions/partnerActions";
import { getAllHealthTipsAction } from "@/app/actions/healthTipsAdminActions";
import { HEALTH_TIPS_ARTICLES, HealthTipArticle } from "@/data/healthTipsData";
import { getAllDepartmentSlugs } from "@/data/doctorSeoData";
import { getAllUpazilaSlugs } from "@/data/feniLocations";
import { getAllPartnerCategorySlugs } from "@/data/partnerCategorySeoData";
import { getAllBlogPostCardsAction } from "@/app/actions/blogAdminActions";
import { getAllProductSlugsAction } from "@/app/actions/productActions";
import { getMedicineSitemapEntriesAction } from "@/app/actions/medicineActions";
import { getAllProtocolSlugs } from "@/data/firstAidData";
import { getAllSymptomsAction } from "@/app/actions/symptomActions";
import { ALL_DIAGNOSTIC_TESTS } from "@/data/diagnosticTestsCatalog";
import { resolveCanonicalDoctorSlug } from "@/data/doctorSlugAliases";
import { KNOWN_PARTNER_ALIASES } from "@/data/partnerSlugAliases";
import { logger } from "@/lib/logger";

import { parseArticleDate, STATIC_FALLBACK_DATE as STATIC_LAST_MODIFIED } from "@/lib/dateUtils";

/**
 * Normalizes image paths to absolute HTTP/HTTPS URLs for Google XML Image Sitemap.
 * Filters out base64 data URIs, empty strings, and malformed paths.
 */
function toAbsoluteImageUrl(rawUrl?: string | null, baseUrl: string = SITE_URL): string | undefined {
  if (!rawUrl || typeof rawUrl !== "string") return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith("data:") || trimmed.length < 5) return undefined;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  const cleanPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${baseUrl}${cleanPath}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL;

  // Public static routes
  const staticRoutes = [
    "",
    "/emergency",
    "/emergency/hotlines",
    "/emergency/first-aid",
    "/emergency/ambulances",
    "/emergency/ambulances/register",
    "/emergency/blood-donors",
    "/emergency/blood-donors/register",
    "/consultants",
    "/symptoms",
    "/tests",
    "/tools/test-calculator",
    "/probashi",
    "/partner-hospitals",
    "/shop",
    "/blog",
    "/health-tips",
    "/medicines",
    "/health-tools",
    "/health-tools/ovulation-calculator",
    "/health-tools/pregnancy-calculator",
    "/health-tools/child-growth-calculator",
    "/health-tools/blood-sugar-converter",
    "/health-tools/bmi-calculator",
    "/health-tools/calorie-calculator",
    "/health-tools/water-intake-calculator",
    "/health-tools/blood-pressure-evaluator",
    "/health-tools/body-age-calculator",
    "/install",
    "/membership",
    "/about-us",
    "/become-partner",
    "/doctor-registration",
    "/contact",
    "/privacy-policy",
    "/terms-conditions",
    "/editorial-policy",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => {
    let priority = 0.8;
    let changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never" = "weekly";

    if (route === "") {
      priority = 1.0;
      changeFrequency = "daily";
    } else if (
      route === "/emergency" ||
      route === "/emergency/hotlines" ||
      route === "/emergency/first-aid" ||
      route === "/emergency/ambulances" ||
      route === "/emergency/ambulances/register" ||
      route === "/emergency/blood-donors" ||
      route === "/emergency/blood-donors/register" ||
      route === "/consultants" ||
      route === "/probashi" ||
      route === "/symptoms" ||
      route === "/tests" ||
      route === "/tools/test-calculator" ||
      route === "/health-tools/ovulation-calculator" ||
      route === "/health-tools/pregnancy-calculator" ||
      route === "/health-tools/child-growth-calculator" ||
      route === "/health-tools/blood-sugar-converter" ||
      route === "/health-tools/bmi-calculator" ||
      route === "/health-tools/calorie-calculator" ||
      route === "/health-tools/water-intake-calculator" ||
      route === "/health-tools/blood-pressure-evaluator" ||
      route === "/health-tools/body-age-calculator" ||
      route === "/doctor-registration"
    ) {
      priority = 0.95;
      changeFrequency = "daily";
    } else if (
      route === "/partner-hospitals" ||
      route === "/membership" ||
      route === "/blog" ||
      route === "/shop" ||
      route === "/medicines"
    ) {
      priority = 0.9;
      changeFrequency = "daily";
    } else if (route === "/health-tips" || route === "/health-tools") {
      priority = 0.85;
      changeFrequency = "daily";
    } else if (
      route === "/about-us" ||
      route === "/contact" ||
      route === "/become-partner" ||
      route === "/install"
    ) {
      priority = 0.8;
      changeFrequency = "weekly";
    } else if (route === "/editorial-policy") {
      priority = 0.6;
      changeFrequency = "monthly";
    } else if (route === "/privacy-policy" || route === "/terms-conditions") {
      priority = 0.3;
      changeFrequency = "monthly";
    }

    const url = route === "" ? `${baseUrl}/` : `${baseUrl}${route}`;
    const images: string[] = [];

    if (route === "") {
      images.push(`${baseUrl}/og-image.png`, `${baseUrl}/images/member-card-logo.webp`);
    } else if (route === "/consultants" || route === "/partner-hospitals" || route === "/blog") {
      images.push(`${baseUrl}/og-image.png`);
    } else if (route === "/membership") {
      images.push(`${baseUrl}/images/member-card-front.webp`, `${baseUrl}/images/member-card-back.webp`);
    }

    return {
      url,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency,
      priority,
      ...(images.length > 0 ? { images } : {}),
    };
  });

  // Dynamic health tip articles
  let articles: HealthTipArticle[] = [];
  try {
    articles = await getAllHealthTipsAction();
  } catch (error) {
    logger.error("Error fetching health tips in sitemap:", error);
    articles = HEALTH_TIPS_ARTICLES;
  }

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => {
    const url = `${baseUrl}/health-tips/${article.slug}`;
    return {
      url,
      lastModified: parseArticleDate(article.publishedDate),
      changeFrequency: "weekly",
      priority: 0.85,
    };
  });

  // Dynamic doctor profiles (strictly canonical, deduplicated, zero redirects, with Google Image XML sitemap)
  let doctorEntries: MetadataRoute.Sitemap = [];
  try {
    const doctors = await getDoctorSitemapEntriesAction();
    const seenDoctorUrls = new Set<string>();

    for (const doc of doctors) {
      if (doc.isActive === false) continue;
      const rawSlug = (doc.slug || doc.id || "").trim();
      if (!rawSlug) continue;

      const canonicalSlug = resolveCanonicalDoctorSlug(rawSlug) || rawSlug;
      const doctorSlug = encodeURIComponent(canonicalSlug);
      const url = `${baseUrl}/consultants/${doctorSlug}`;
      if (seenDoctorUrls.has(url)) continue;
      seenDoctorUrls.add(url);

      const lastModified =
        doc.createdAt && !isNaN(new Date(doc.createdAt).getTime())
          ? new Date(doc.createdAt)
          : STATIC_LAST_MODIFIED;

      const doctorImage = toAbsoluteImageUrl(doc.imageUrl, baseUrl);

      doctorEntries.push({
        url,
        lastModified,
        changeFrequency: "daily",
        priority: 0.85,
        ...(doctorImage ? { images: [doctorImage] } : {}),
      });
    }
  } catch (error) {
    logger.error("Error fetching doctors in sitemap:", error);
    doctorEntries = [];
  }

  // Dynamic partner hospital, diagnostic lab & clinic profiles (strictly canonical, deduplicated, with images)
  let partnerEntries: MetadataRoute.Sitemap = [];
  try {
    const partners = await getPartnersAction();
    const seenPartnerUrls = new Set<string>();

    for (const partner of partners) {
      if (partner.isPartner === false) continue;
      const rawSlug = (partner.slug || partner.id || "").trim();
      // Filter out invalid single-character anomalies or empty slugs
      if (!rawSlug || rawSlug.length <= 2) continue;

      const canonicalSlug = KNOWN_PARTNER_ALIASES[rawSlug] || rawSlug;
      const url = `${baseUrl}/partner-hospitals/${encodeURIComponent(canonicalSlug)}`;
      if (seenPartnerUrls.has(url)) continue;
      seenPartnerUrls.add(url);

      const lastModified =
        partner.createdAt && !isNaN(new Date(partner.createdAt).getTime())
          ? new Date(partner.createdAt)
          : STATIC_LAST_MODIFIED;

      const partnerImage = toAbsoluteImageUrl(partner.imageUrl, baseUrl);

      partnerEntries.push({
        url,
        lastModified,
        changeFrequency: "daily",
        priority: 0.85,
        ...(partnerImage ? { images: [partnerImage] } : {}),
      });
    }
  } catch (error) {
    logger.error("Error fetching partners in sitemap:", error);
    partnerEntries = [];
  }

  // Dynamic specialized doctor department clean SEO landing routes
  const departmentEntries: MetadataRoute.Sitemap = getAllDepartmentSlugs().map((slug) => {
    const url = `${baseUrl}/consultants/department/${slug}`;
    return {
      url,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 0.9,
    };
  });

  // Dynamic programmatic upazila doctor landing routes (e.g. /consultants/location/feni-sadar)
  const upazilaEntries: MetadataRoute.Sitemap = getAllUpazilaSlugs().map((slug) => {
    const url = `${baseUrl}/consultants/location/${slug}`;
    return {
      url,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 0.9,
    };
  });

  // Dynamic partner category canonical SEO landing routes (hospital, diagnostic, pharmacy)
  const partnerCategoryEntries: MetadataRoute.Sitemap = getAllPartnerCategorySlugs().map((category) => {
    const url = `${baseUrl}/partner-hospitals/category/${category}`;
    return {
      url,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "daily",
      priority: 0.9,
    };
  });

  // Dynamic blog articles (e.g. Best 10 Hospitals in Feni, with WebP cover images)
  const blogPosts = await getAllBlogPostCardsAction();
  const blogPostEntries: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const url = `${baseUrl}/blog/${encodeURIComponent(post.slug)}`;
    const lastModified = parseArticleDate(post.publishedDate, STATIC_LAST_MODIFIED);
    const coverImage = toAbsoluteImageUrl(post.coverImage, baseUrl);

    return {
      url,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      ...(coverImage ? { images: [coverImage] } : {}),
    };
  });

  // Dynamic shop products (with product images)
  const products = await getAllProductSlugsAction();
  const productEntries: MetadataRoute.Sitemap = products.map((item) => {
    const productImage = toAbsoluteImageUrl(item.imageUrl, baseUrl);
    return {
      url: `${baseUrl}/shop/${encodeURIComponent(item.slug)}`,
      lastModified: parseArticleDate(item.updatedAt, STATIC_LAST_MODIFIED),
      changeFrequency: "daily",
      priority: 0.85,
      ...(productImage ? { images: [productImage] } : {}),
    };
  });

  // Dynamic common medicine & generic guides from database
  const medicineItems = await getMedicineSitemapEntriesAction();
  const medicineEntries: MetadataRoute.Sitemap = medicineItems.map((med) => ({
    url: `${baseUrl}/medicines/${encodeURIComponent(med.slug)}`,
    lastModified: parseArticleDate(med.lastUpdatedDate, STATIC_LAST_MODIFIED),
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  // Dynamic emergency first-aid protocols (e.g. /emergency/first-aid/snakebite-antivenom-protocol)
  const firstAidEntries: MetadataRoute.Sitemap = getAllProtocolSlugs().map((slug) => ({
    url: `${baseUrl}/emergency/first-aid/${encodeURIComponent(slug)}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 0.95,
  }));

  // Dynamic symptom-to-specialist clinical guides (e.g. /symptoms/chest-pain-cardiology)
  const symptoms = await getAllSymptomsAction();
  const symptomEntries: MetadataRoute.Sitemap = symptoms.map((symptom) => ({
    url: `${baseUrl}/symptoms/${encodeURIComponent(symptom.slug)}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // Dynamic diagnostic lab test & normal range explainer routes (e.g. /tests/cbc-blood-test)
  const testEntries: MetadataRoute.Sitemap = ALL_DIAGNOSTIC_TESTS.map((test) => ({
    url: `${baseUrl}/tests/${encodeURIComponent(test.slug)}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  return [
    ...staticEntries,
    ...departmentEntries,
    ...upazilaEntries,
    ...partnerCategoryEntries,
    ...blogPostEntries,
    ...articleEntries,
    ...doctorEntries,
    ...partnerEntries,
    ...productEntries,
    ...medicineEntries,
    ...firstAidEntries,
    ...symptomEntries,
    ...testEntries,
  ];
}
