import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

// Cache sitemap statically at build time; on-demand revalidation via revalidatePath("/sitemap.xml")
export const revalidate = false;
import { getDoctorSitemapEntries } from "@/dal/doctorQueries";
import { getPartnersAction } from "@/app/actions/partnerActions";
import { getAllHealthTipsAction } from "@/app/actions/healthTipsAdminActions";
import { HEALTH_TIPS_ARTICLES, HealthTipArticle } from "@/data/healthTipsData";
import { getAllDepartmentSlugs } from "@/data/doctorSeoData";
import { getAllUpazilaSlugs } from "@/data/feniLocations";
import { getAllPartnerCategorySlugs } from "@/data/partnerCategorySeoData";
import { getAllBlogPostCardsAction } from "@/app/actions/blogAdminActions";
import { getAllProductSlugsAction } from "@/app/actions/productActions";
import { getMedicineSitemapEntries } from "@/dal/medicineQueries";
import { getAllProtocolSlugs } from "@/data/firstAidData";
import { getAllSymptomsAction } from "@/app/actions/symptomActions";
import { ALL_DIAGNOSTIC_TESTS } from "@/data/diagnosticTestsCatalog";
import { DIAGNOSTIC_TEST_GUIDE_MAP } from "@/data/diagnosticTests/diagnosticGuideMapping";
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

  const toValidDate = (dateVal: string | Date | null | undefined, fallback: Date = STATIC_LAST_MODIFIED): Date => {
    if (!dateVal) return fallback;
    const d = typeof dateVal === "string" ? new Date(dateVal) : dateVal;
    return isNaN(d.getTime()) ? fallback : d;
  };

  // 1. Fetch all data sources concurrently for maximum build & request performance
  const [
    doctors,
    partners,
    blogPosts,
    products,
    medicineItems,
    healthTips,
    symptoms,
  ] = await Promise.all([
    getDoctorSitemapEntries().catch((err) => {
      logger.error("Error fetching doctors in sitemap:", err);
      return [];
    }),
    getPartnersAction().catch((err) => {
      logger.error("Error fetching partners in sitemap:", err);
      return [];
    }),
    getAllBlogPostCardsAction().catch((err) => {
      logger.error("Error fetching blog posts in sitemap:", err);
      return [];
    }),
    getAllProductSlugsAction().catch((err) => {
      logger.error("Error fetching products in sitemap:", err);
      return [];
    }),
    getMedicineSitemapEntries().catch((err) => {
      logger.error("Error fetching medicines in sitemap:", err);
      return [];
    }),
    getAllHealthTipsAction().catch((err) => {
      logger.error("Error fetching health tips in sitemap:", err);
      return HEALTH_TIPS_ARTICLES;
    }),
    getAllSymptomsAction().catch((err) => {
      logger.error("Error fetching symptoms in sitemap:", err);
      return [];
    }),
  ]);

  // 2. Doctor dynamic timestamps per department and upazila
  const departmentLatestDateMap = new Map<string, Date>();
  const upazilaLatestDateMap = new Map<string, Date>();
  let latestDoctorDate = STATIC_LAST_MODIFIED;

  for (const doc of doctors) {
    if (!doc.isActive) continue;
    const docDate = toValidDate(doc.createdAt);
    if (docDate > latestDoctorDate) latestDoctorDate = docDate;

    if (doc.department) {
      const existing = departmentLatestDateMap.get(doc.department);
      if (!existing || docDate > existing) {
        departmentLatestDateMap.set(doc.department, docDate);
      }
    }
    const upz = doc.upazila || "feni-sadar";
    const existingUpz = upazilaLatestDateMap.get(upz);
    if (!existingUpz || docDate > existingUpz) {
      upazilaLatestDateMap.set(upz, docDate);
    }
  }

  // 3. Partner dynamic timestamps per category and upazila
  const partnerCategoryLatestDateMap = new Map<string, Date>();
  let latestPartnerDate = STATIC_LAST_MODIFIED;

  for (const p of partners) {
    if (p.isPartner === false) continue;
    const pDate = toValidDate(p.createdAt);
    if (pDate > latestPartnerDate) latestPartnerDate = pDate;

    if (p.category) {
      const existing = partnerCategoryLatestDateMap.get(p.category);
      if (!existing || pDate > existing) {
        partnerCategoryLatestDateMap.set(p.category, pDate);
      }
    }
    const upz = p.upazila || "feni-sadar";
    const existingUpz = upazilaLatestDateMap.get(upz);
    if (!existingUpz || pDate > existingUpz) {
      upazilaLatestDateMap.set(upz, pDate);
    }
  }

  // 4. Blog article timestamps & guide slug date map
  const blogGuideDateMap = new Map<string, Date>();
  const blogGuideImageMap = new Map<string, string>();
  let latestBlogDate = STATIC_LAST_MODIFIED;

  for (const post of blogPosts) {
    const postDate = parseArticleDate(post.publishedDate, STATIC_LAST_MODIFIED);
    blogGuideDateMap.set(post.slug, postDate);
    if (post.coverImage) {
      const cover = toAbsoluteImageUrl(post.coverImage, baseUrl);
      if (cover) blogGuideImageMap.set(post.slug, cover);
    }
    if (postDate > latestBlogDate) latestBlogDate = postDate;
  }

  // 5. Medicine and Product latest timestamps
  let latestMedicineDate = STATIC_LAST_MODIFIED;
  for (const med of medicineItems) {
    const medDate = parseArticleDate(med.lastUpdatedDate, STATIC_LAST_MODIFIED);
    if (medDate > latestMedicineDate) latestMedicineDate = medDate;
  }

  let latestProductDate = STATIC_LAST_MODIFIED;
  for (const prod of products) {
    const prodDate = parseArticleDate(prod.updatedAt, STATIC_LAST_MODIFIED);
    if (prodDate > latestProductDate) latestProductDate = prodDate;
  }

  // 6. Global freshness timestamp for platform root routes
  const globalFreshDate = [latestBlogDate, latestDoctorDate, latestPartnerDate].reduce(
    (max, cur) => (cur > max ? cur : max),
    STATIC_LAST_MODIFIED
  );

  // 7. Public static routes with real-time dynamic lastModified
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
    "/consultants/friday",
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
    let lastModified = globalFreshDate;

    if (route === "") {
      priority = 1.0;
      changeFrequency = "daily";
      lastModified = globalFreshDate;
    } else if (
      route === "/emergency" ||
      route === "/emergency/hotlines" ||
      route === "/emergency/first-aid" ||
      route === "/emergency/ambulances" ||
      route === "/emergency/blood-donors" ||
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
      if (route === "/consultants" || route.startsWith("/emergency")) {
        lastModified = latestDoctorDate;
      } else {
        lastModified = latestBlogDate;
      }
    } else if (
      route === "/emergency/ambulances/register" ||
      route === "/emergency/blood-donors/register"
    ) {
      priority = 0.6;
      changeFrequency = "monthly";
      lastModified = globalFreshDate;
    } else if (
      route === "/partner-hospitals" ||
      route === "/membership" ||
      route === "/blog" ||
      route === "/shop" ||
      route === "/medicines"
    ) {
      priority = 0.9;
      changeFrequency = "daily";
      if (route === "/partner-hospitals") lastModified = latestPartnerDate;
      else if (route === "/blog") lastModified = latestBlogDate;
      else if (route === "/medicines") lastModified = latestMedicineDate;
      else if (route === "/shop") lastModified = latestProductDate;
      else lastModified = globalFreshDate;
    } else if (route === "/health-tips" || route === "/health-tools") {
      priority = 0.85;
      changeFrequency = "daily";
      lastModified = latestBlogDate;
    } else if (
      route === "/about-us" ||
      route === "/contact" ||
      route === "/become-partner" ||
      route === "/install"
    ) {
      priority = 0.8;
      changeFrequency = "weekly";
      lastModified = globalFreshDate;
    } else if (route === "/editorial-policy") {
      priority = 0.6;
      changeFrequency = "monthly";
      lastModified = latestBlogDate;
    } else if (route === "/privacy-policy" || route === "/terms-conditions") {
      priority = 0.3;
      changeFrequency = "monthly";
      lastModified = STATIC_LAST_MODIFIED;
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
      lastModified,
      changeFrequency,
      priority,
      ...(images.length > 0 ? { images } : {}),
    };
  });

  // Dynamic health tip articles
  const articleEntries: MetadataRoute.Sitemap = healthTips.map((article: HealthTipArticle) => ({
    url: `${baseUrl}/health-tips/${article.slug}`,
    lastModified: parseArticleDate(article.publishedDate, STATIC_LAST_MODIFIED),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // Dynamic doctor profiles (strictly canonical, deduplicated, zero redirects, with Google Image XML sitemap)
  const seenDoctorUrls = new Set<string>();
  const doctorEntries: MetadataRoute.Sitemap = [];

  for (const doc of doctors) {
    if (doc.isActive === false) continue;
    const rawSlug = (doc.slug || doc.id || "").trim();
    if (!rawSlug) continue;

    const canonicalSlug = resolveCanonicalDoctorSlug(rawSlug) || rawSlug;
    const doctorSlug = encodeURIComponent(canonicalSlug);
    const url = `${baseUrl}/consultants/${doctorSlug}`;
    if (seenDoctorUrls.has(url)) continue;
    seenDoctorUrls.add(url);

    const lastModified = toValidDate(doc.createdAt, latestDoctorDate);
    const doctorImage = toAbsoluteImageUrl(doc.imageUrl, baseUrl);

    doctorEntries.push({
      url,
      lastModified,
      changeFrequency: "daily",
      priority: 0.85,
      ...(doctorImage ? { images: [doctorImage] } : {}),
    });
  }

  // Dynamic partner hospital, diagnostic lab & clinic profiles (strictly canonical, deduplicated, with images)
  const seenPartnerUrls = new Set<string>();
  const partnerEntries: MetadataRoute.Sitemap = [];

  for (const partner of partners) {
    if (partner.isPartner === false) continue;
    const rawSlug = (partner.slug || partner.id || "").trim();
    if (!rawSlug || rawSlug.length <= 2) continue;

    const canonicalSlug = KNOWN_PARTNER_ALIASES[rawSlug] || rawSlug;
    const url = `${baseUrl}/partner-hospitals/${encodeURIComponent(canonicalSlug)}`;
    if (seenPartnerUrls.has(url)) continue;
    seenPartnerUrls.add(url);

    const lastModified = toValidDate(partner.createdAt, latestPartnerDate);
    const partnerImage = toAbsoluteImageUrl(partner.imageUrl, baseUrl);

    partnerEntries.push({
      url,
      lastModified,
      changeFrequency: "daily",
      priority: 0.85,
      ...(partnerImage ? { images: [partnerImage] } : {}),
    });
  }

  // Dynamic specialized doctor department clean SEO landing routes with real-time lastModified
  const departmentEntries: MetadataRoute.Sitemap = getAllDepartmentSlugs().map((slug) => ({
    url: `${baseUrl}/consultants/department/${slug}`,
    lastModified: departmentLatestDateMap.get(slug) || latestDoctorDate,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  // Dynamic programmatic upazila doctor landing routes with real-time lastModified
  const upazilaEntries: MetadataRoute.Sitemap = getAllUpazilaSlugs().map((slug) => ({
    url: `${baseUrl}/consultants/location/${slug}`,
    lastModified: upazilaLatestDateMap.get(slug) || latestDoctorDate,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  // Dynamic partner category canonical SEO landing routes with real-time lastModified
  const partnerCategoryEntries: MetadataRoute.Sitemap = getAllPartnerCategorySlugs().map((category) => ({
    url: `${baseUrl}/partner-hospitals/category/${category}`,
    lastModified: partnerCategoryLatestDateMap.get(category) || latestPartnerDate,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  // Dynamic blog articles (with WebP cover images)
  const blogPostEntries: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const url = `${baseUrl}/blog/${encodeURIComponent(post.slug)}`;
    const lastModified = parseArticleDate(post.publishedDate, latestBlogDate);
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
  const productEntries: MetadataRoute.Sitemap = products.map((item) => {
    const productImage = toAbsoluteImageUrl(item.imageUrl, baseUrl);
    return {
      url: `${baseUrl}/shop/${encodeURIComponent(item.slug)}`,
      lastModified: parseArticleDate(item.updatedAt, latestProductDate),
      changeFrequency: "daily",
      priority: 0.85,
      ...(productImage ? { images: [productImage] } : {}),
    };
  });

  // Dynamic common medicine & generic guides from database
  const medicineEntries: MetadataRoute.Sitemap = medicineItems.map((med) => ({
    url: `${baseUrl}/medicines/${encodeURIComponent(med.slug)}`,
    lastModified: parseArticleDate(med.lastUpdatedDate, latestMedicineDate),
    changeFrequency: "weekly",
    priority: 0.9,
    images: [`${baseUrl}/og-image.png`],
  }));

  // Dynamic emergency first-aid protocols with real-time protocol review timestamps
  const firstAidEntries: MetadataRoute.Sitemap = getAllProtocolSlugs().map((slug) => ({
    url: `${baseUrl}/emergency/first-aid/${encodeURIComponent(slug)}`,
    lastModified: latestDoctorDate > latestBlogDate ? latestDoctorDate : latestBlogDate,
    changeFrequency: "daily",
    priority: 0.95,
  }));

  // Dynamic symptom-to-specialist clinical guides with associated guide lastModified
  const symptomEntries: MetadataRoute.Sitemap = symptoms.map((symptom) => {
    const guideDate = symptom.guideSlug ? blogGuideDateMap.get(symptom.guideSlug) : undefined;
    const guideImage = symptom.guideSlug ? blogGuideImageMap.get(symptom.guideSlug) : undefined;
    const images = guideImage ? [guideImage] : [`${baseUrl}/og-image.png`];
    return {
      url: `${baseUrl}/symptoms/${encodeURIComponent(symptom.slug)}`,
      lastModified: guideDate || latestBlogDate,
      changeFrequency: "weekly",
      priority: 0.85,
      images,
    };
  });

  // Dynamic diagnostic lab test explainer routes with associated guide lastModified
  const testEntries: MetadataRoute.Sitemap = ALL_DIAGNOSTIC_TESTS.map((test) => {
    const guide = DIAGNOSTIC_TEST_GUIDE_MAP[test.id];
    const guideDate = guide?.slug ? blogGuideDateMap.get(guide.slug) : undefined;
    const guideImage = guide?.slug ? blogGuideImageMap.get(guide.slug) : undefined;
    const images = guideImage ? [guideImage] : [`${baseUrl}/og-image.png`];
    return {
      url: `${baseUrl}/tests/${encodeURIComponent(test.slug)}`,
      lastModified: guideDate || latestBlogDate,
      changeFrequency: "daily",
      priority: 0.9,
      images,
    };
  });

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
