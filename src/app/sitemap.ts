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
import { EN_HEALTH_TOOLS } from "@/lib/seo/enHealthToolsData";
import { FAMOUS_BLOG_SLUGS_ORDER } from "@/data/blog/famousBlogRanking";
import { BLOG_CATEGORY_HUBS } from "@/data/blog/blogCategories";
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

/**
 * Builds bidirectional xhtml:link hreflang alternates for paired bilingual sitemap entries.
 */
function buildBilingualAlternates(
  bnUrl: string,
  enUrl: string
): NonNullable<MetadataRoute.Sitemap[number]["alternates"]> {
  return {
    languages: {
      "bn-BD": bnUrl,
      "en-BD": enUrl,
      en: enUrl,
      "x-default": bnUrl,
    },
  };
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
    "/en",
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
    "/en/tests",
    "/en/medicines",
    "/en/symptoms",
    "/en/health-tools",
    ...EN_HEALTH_TOOLS.map((t) => `/en/health-tools/${t.slug}`),
    "/en/tools/test-calculator",
    "/en/consultants",
    "/en/consultants/friday",
    "/en/partner-hospitals",
    "/en/membership",
    "/en/probashi",
    "/appointment",
    "/en/appointment",
    "/en/emergency",
    "/en/emergency/hotlines",
    "/en/emergency/ambulances",
    "/en/emergency/blood-donors",
    "/en/emergency/first-aid",
    "/en/blog",
    "/en/health-tips",
    "/en/shop",
    "/en/about-us",
    "/en/become-partner",
    "/en/doctor-registration",
    "/en/contact",
    "/en/privacy-policy",
    "/en/terms-conditions",
    "/en/editorial-policy",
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

  const staticRouteSet = new Set(staticRoutes);

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => {
    let priority = 0.8;
    let changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never" = "weekly";
    let lastModified = globalFreshDate;

    if (route === "" || route === "/en") {
      priority = route === "" ? 1.0 : 0.95;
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
      route === "/en/tests" ||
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
    } else if (
      route === "/health-tips" ||
      route === "/health-tools" ||
      route.startsWith("/en/")
    ) {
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

    let alternates: MetadataRoute.Sitemap[number]["alternates"];
    if (route === "" || route === "/en") {
      alternates = buildBilingualAlternates(`${baseUrl}/`, `${baseUrl}/en`);
    } else if (route.startsWith("/en/")) {
      const bnRoute = route.slice(3);
      if (staticRouteSet.has(bnRoute)) {
        alternates = buildBilingualAlternates(`${baseUrl}${bnRoute}`, `${baseUrl}${route}`);
      }
    } else if (staticRouteSet.has(`/en${route}`)) {
      alternates = buildBilingualAlternates(`${baseUrl}${route}`, `${baseUrl}/en${route}`);
    }

    return {
      url,
      lastModified,
      changeFrequency,
      priority,
      ...(alternates ? { alternates } : {}),
      ...(images.length > 0 ? { images } : {}),
    };
  });

  // Dynamic health tip articles (only pair /en/health-tips/[slug] when full English content exists)
  const articleEntries: MetadataRoute.Sitemap = healthTips.map((article: HealthTipArticle) => {
    const bnUrl = `${baseUrl}/health-tips/${article.slug}`;
    const hasFullEn = Boolean(
      article.titleEn?.trim() && article.contentEn && article.contentEn.length > 0
    );
    const enUrl = hasFullEn ? `${baseUrl}/en/health-tips/${article.slug}` : undefined;
    return {
      url: bnUrl,
      lastModified: parseArticleDate(article.publishedDate, STATIC_LAST_MODIFIED),
      changeFrequency: "weekly",
      priority: 0.85,
      ...(enUrl ? { alternates: buildBilingualAlternates(bnUrl, enUrl) } : {}),
    };
  });

  const enArticleEntries: MetadataRoute.Sitemap = healthTips
    .filter((article: HealthTipArticle) =>
      Boolean(article.titleEn?.trim() && article.contentEn && article.contentEn.length > 0)
    )
    .map((article: HealthTipArticle) => {
      const bnUrl = `${baseUrl}/health-tips/${article.slug}`;
      const enUrl = `${baseUrl}/en/health-tips/${article.slug}`;
      return {
        url: enUrl,
        lastModified: parseArticleDate(article.publishedDate, STATIC_LAST_MODIFIED),
        changeFrequency: "weekly",
        priority: 0.8,
        alternates: buildBilingualAlternates(bnUrl, enUrl),
      };
    });

  // Dynamic doctor profiles (strictly canonical, deduplicated, zero redirects, with Google Image XML sitemap)
  const seenDoctorUrls = new Set<string>();
  const doctorEntries: MetadataRoute.Sitemap = [];
  const enDoctorEntries: MetadataRoute.Sitemap = [];

  for (const doc of doctors) {
    if (doc.isActive === false) continue;
    const rawSlug = (doc.slug || doc.id || "").trim();
    if (!rawSlug) continue;

    const canonicalSlug = resolveCanonicalDoctorSlug(rawSlug) || rawSlug;
    const doctorSlug = encodeURIComponent(canonicalSlug);
    const url = `${baseUrl}/consultants/${doctorSlug}`;
    const enUrl = `${baseUrl}/en/consultants/${doctorSlug}`;
    if (seenDoctorUrls.has(url)) continue;
    seenDoctorUrls.add(url);

    const lastModified = toValidDate(doc.createdAt, latestDoctorDate);
    const doctorImage = toAbsoluteImageUrl(doc.imageUrl, baseUrl);
    const alternates = buildBilingualAlternates(url, enUrl);

    doctorEntries.push({
      url,
      lastModified,
      changeFrequency: "daily",
      priority: 0.85,
      alternates,
      ...(doctorImage ? { images: [doctorImage] } : {}),
    });

    enDoctorEntries.push({
      url: enUrl,
      lastModified,
      changeFrequency: "daily",
      priority: 0.8,
      alternates,
    });
  }

  // Dynamic partner hospital, diagnostic lab & clinic profiles (strictly canonical, deduplicated, with images)
  const seenPartnerUrls = new Set<string>();
  const partnerEntries: MetadataRoute.Sitemap = [];
  const enPartnerEntries: MetadataRoute.Sitemap = [];

  for (const partner of partners) {
    if (partner.isPartner === false) continue;
    const rawSlug = (partner.slug || partner.id || "").trim();
    if (!rawSlug || rawSlug.length <= 2) continue;

    const canonicalSlug = KNOWN_PARTNER_ALIASES[rawSlug] || rawSlug;
    const encodedCanonical = encodeURIComponent(canonicalSlug);
    const url = `${baseUrl}/partner-hospitals/${encodedCanonical}`;
    const enUrl = `${baseUrl}/en/partner-hospitals/${encodedCanonical}`;
    if (seenPartnerUrls.has(url)) continue;
    seenPartnerUrls.add(url);

    const lastModified = toValidDate(partner.createdAt, latestPartnerDate);
    const partnerImage = toAbsoluteImageUrl(partner.imageUrl, baseUrl);
    const alternates = buildBilingualAlternates(url, enUrl);

    partnerEntries.push({
      url,
      lastModified,
      changeFrequency: "daily",
      priority: 0.85,
      alternates,
      ...(partnerImage ? { images: [partnerImage] } : {}),
    });

    enPartnerEntries.push({
      url: enUrl,
      lastModified,
      changeFrequency: "daily",
      priority: 0.8,
      alternates,
    });
  }

  // Dynamic specialized doctor department clean SEO landing routes with real-time lastModified
  const departmentEntries: MetadataRoute.Sitemap = getAllDepartmentSlugs().map((slug) => {
    const bnUrl = `${baseUrl}/consultants/department/${slug}`;
    const enUrl = `${baseUrl}/en/consultants/department/${slug}`;
    return {
      url: bnUrl,
      lastModified: departmentLatestDateMap.get(slug) || latestDoctorDate,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  const enDepartmentEntries: MetadataRoute.Sitemap = getAllDepartmentSlugs().map((slug) => {
    const bnUrl = `${baseUrl}/consultants/department/${slug}`;
    const enUrl = `${baseUrl}/en/consultants/department/${slug}`;
    return {
      url: enUrl,
      lastModified: departmentLatestDateMap.get(slug) || latestDoctorDate,
      changeFrequency: "daily",
      priority: 0.85,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  // Dynamic programmatic upazila doctor landing routes with real-time lastModified
  const upazilaEntries: MetadataRoute.Sitemap = getAllUpazilaSlugs().map((slug) => {
    const bnUrl = `${baseUrl}/consultants/location/${slug}`;
    const enUrl = `${baseUrl}/en/consultants/location/${slug}`;
    return {
      url: bnUrl,
      lastModified: upazilaLatestDateMap.get(slug) || latestDoctorDate,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  const enUpazilaEntries: MetadataRoute.Sitemap = getAllUpazilaSlugs().map((slug) => {
    const bnUrl = `${baseUrl}/consultants/location/${slug}`;
    const enUrl = `${baseUrl}/en/consultants/location/${slug}`;
    return {
      url: enUrl,
      lastModified: upazilaLatestDateMap.get(slug) || latestDoctorDate,
      changeFrequency: "daily",
      priority: 0.85,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  // Dynamic partner category canonical SEO landing routes with real-time lastModified
  const partnerCategoryEntries: MetadataRoute.Sitemap = getAllPartnerCategorySlugs().map((category) => {
    const bnUrl = `${baseUrl}/partner-hospitals/category/${category}`;
    const enUrl = `${baseUrl}/en/partner-hospitals/category/${category}`;
    return {
      url: bnUrl,
      lastModified: partnerCategoryLatestDateMap.get(category) || latestPartnerDate,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  const enPartnerCategoryEntries: MetadataRoute.Sitemap = getAllPartnerCategorySlugs().map((category) => {
    const bnUrl = `${baseUrl}/partner-hospitals/category/${category}`;
    const enUrl = `${baseUrl}/en/partner-hospitals/category/${category}`;
    return {
      url: enUrl,
      lastModified: partnerCategoryLatestDateMap.get(category) || latestPartnerDate,
      changeFrequency: "daily",
      priority: 0.85,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  // Dynamic blog articles (with WebP cover images)
  const blogPostEntries: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const encodedSlug = encodeURIComponent(post.slug);
    const url = `${baseUrl}/blog/${encodedSlug}`;
    const enUrl = post.titleEn?.trim() ? `${baseUrl}/en/blog/${encodedSlug}` : undefined;
    const lastModified = parseArticleDate(post.publishedDate, latestBlogDate);
    const coverImage = toAbsoluteImageUrl(post.coverImage, baseUrl);

    return {
      url,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      ...(enUrl ? { alternates: buildBilingualAlternates(url, enUrl) } : {}),
      ...(coverImage ? { images: [coverImage] } : {}),
    };
  });

  // Dynamic shop products (with product images)
  const productEntries: MetadataRoute.Sitemap = products.map((item) => {
    const encodedSlug = encodeURIComponent(item.slug);
    const bnUrl = `${baseUrl}/shop/${encodedSlug}`;
    const enUrl = `${baseUrl}/en/shop/${encodedSlug}`;
    const productImage = toAbsoluteImageUrl(item.imageUrl, baseUrl);
    return {
      url: bnUrl,
      lastModified: parseArticleDate(item.updatedAt, latestProductDate),
      changeFrequency: "daily",
      priority: 0.85,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
      ...(productImage ? { images: [productImage] } : {}),
    };
  });

  const enProductEntries: MetadataRoute.Sitemap = products.map((item) => {
    const encodedSlug = encodeURIComponent(item.slug);
    const bnUrl = `${baseUrl}/shop/${encodedSlug}`;
    const enUrl = `${baseUrl}/en/shop/${encodedSlug}`;
    return {
      url: enUrl,
      lastModified: parseArticleDate(item.updatedAt, latestProductDate),
      changeFrequency: "daily",
      priority: 0.8,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  // Dynamic common medicine & generic guides from database
  const medicineEntries: MetadataRoute.Sitemap = medicineItems.map((med) => {
    const encodedSlug = encodeURIComponent(med.slug);
    const bnUrl = `${baseUrl}/medicines/${encodedSlug}`;
    const enUrl = `${baseUrl}/en/medicines/${encodedSlug}`;
    return {
      url: bnUrl,
      lastModified: parseArticleDate(med.lastUpdatedDate, latestMedicineDate),
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
      images: [`${baseUrl}/og-image.png`],
    };
  });

  // Dynamic emergency first-aid protocols with real-time protocol review timestamps
  const firstAidEntries: MetadataRoute.Sitemap = getAllProtocolSlugs().map((slug) => {
    const encodedSlug = encodeURIComponent(slug);
    const bnUrl = `${baseUrl}/emergency/first-aid/${encodedSlug}`;
    const enUrl = `${baseUrl}/en/emergency/first-aid/${encodedSlug}`;
    return {
      url: bnUrl,
      lastModified: latestDoctorDate > latestBlogDate ? latestDoctorDate : latestBlogDate,
      changeFrequency: "daily",
      priority: 0.95,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  const enFirstAidEntries: MetadataRoute.Sitemap = getAllProtocolSlugs().map((slug) => {
    const encodedSlug = encodeURIComponent(slug);
    const bnUrl = `${baseUrl}/emergency/first-aid/${encodedSlug}`;
    const enUrl = `${baseUrl}/en/emergency/first-aid/${encodedSlug}`;
    return {
      url: enUrl,
      lastModified: latestDoctorDate > latestBlogDate ? latestDoctorDate : latestBlogDate,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  // Dynamic symptom-to-specialist clinical guides with associated guide lastModified
  const symptomEntries: MetadataRoute.Sitemap = symptoms.map((symptom) => {
    const encodedSlug = encodeURIComponent(symptom.slug);
    const bnUrl = `${baseUrl}/symptoms/${encodedSlug}`;
    const enUrl = `${baseUrl}/en/symptoms/${encodedSlug}`;
    const guideDate = symptom.guideSlug ? blogGuideDateMap.get(symptom.guideSlug) : undefined;
    const guideImage = symptom.guideSlug ? blogGuideImageMap.get(symptom.guideSlug) : undefined;
    const images = guideImage ? [guideImage] : [`${baseUrl}/og-image.png`];
    return {
      url: bnUrl,
      lastModified: guideDate || latestBlogDate,
      changeFrequency: "weekly",
      priority: 0.85,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
      images,
    };
  });

  // Dynamic diagnostic lab test explainer routes (Bengali + Pure-English /en/tests/[slug])
  const testEntries: MetadataRoute.Sitemap = ALL_DIAGNOSTIC_TESTS.map((test) => {
    const encodedSlug = encodeURIComponent(test.slug);
    const bnUrl = `${baseUrl}/tests/${encodedSlug}`;
    const enUrl = `${baseUrl}/en/tests/${encodedSlug}`;
    const guide = DIAGNOSTIC_TEST_GUIDE_MAP[test.id];
    const guideDate = guide?.slug ? blogGuideDateMap.get(guide.slug) : undefined;
    const guideImage = guide?.slug ? blogGuideImageMap.get(guide.slug) : undefined;
    const images = guideImage ? [guideImage] : [`${baseUrl}/og-image.png`];
    return {
      url: bnUrl,
      lastModified: guideDate || latestBlogDate,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
      images,
    };
  });

  const enTestEntries: MetadataRoute.Sitemap = ALL_DIAGNOSTIC_TESTS.map((test) => {
    const encodedSlug = encodeURIComponent(test.slug);
    const bnUrl = `${baseUrl}/tests/${encodedSlug}`;
    const enUrl = `${baseUrl}/en/tests/${encodedSlug}`;
    const guide = DIAGNOSTIC_TEST_GUIDE_MAP[test.id];
    const guideDate = guide?.slug ? blogGuideDateMap.get(guide.slug) : undefined;
    return {
      url: enUrl,
      lastModified: guideDate || latestBlogDate,
      changeFrequency: "daily",
      priority: 0.85,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  // Pure-English medicine, symptom & top-50 flagship blog routes (/en/*)
  const enMedicineEntries: MetadataRoute.Sitemap = medicineItems.map((med) => {
    const encodedSlug = encodeURIComponent(med.slug);
    const bnUrl = `${baseUrl}/medicines/${encodedSlug}`;
    const enUrl = `${baseUrl}/en/medicines/${encodedSlug}`;
    return {
      url: enUrl,
      lastModified: parseArticleDate(med.lastUpdatedDate, latestMedicineDate),
      changeFrequency: "weekly",
      priority: 0.85,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  const enSymptomEntries: MetadataRoute.Sitemap = symptoms.map((symptom) => {
    const encodedSlug = encodeURIComponent(symptom.slug);
    const bnUrl = `${baseUrl}/symptoms/${encodedSlug}`;
    const enUrl = `${baseUrl}/en/symptoms/${encodedSlug}`;
    const guideDate = symptom.guideSlug ? blogGuideDateMap.get(symptom.guideSlug) : undefined;
    return {
      url: enUrl,
      lastModified: guideDate || latestBlogDate,
      changeFrequency: "weekly",
      priority: 0.85,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  const enBlogEntries: MetadataRoute.Sitemap = blogPosts
    .filter((post) => Boolean(post.titleEn?.trim()))
    .map((post) => {
      const encodedSlug = encodeURIComponent(post.slug);
      const bnUrl = `${baseUrl}/blog/${encodedSlug}`;
      const enUrl = `${baseUrl}/en/blog/${encodedSlug}`;
      return {
        url: enUrl,
        lastModified: parseArticleDate(post.publishedDate, latestBlogDate),
        changeFrequency: "weekly",
        priority: FAMOUS_BLOG_SLUGS_ORDER.includes(post.slug) ? 0.85 : 0.8,
        alternates: buildBilingualAlternates(bnUrl, enUrl),
      };
    });

  const blogCategoryEntries: MetadataRoute.Sitemap = BLOG_CATEGORY_HUBS.map((hub) => {
    const encodedSlug = encodeURIComponent(hub.hubSlug);
    const bnUrl = `${baseUrl}/blog/category/${encodedSlug}`;
    const enUrl = `${baseUrl}/en/blog/category/${encodedSlug}`;
    return {
      url: bnUrl,
      lastModified: latestBlogDate,
      changeFrequency: "weekly",
      priority: 0.85,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  const enBlogCategoryEntries: MetadataRoute.Sitemap = BLOG_CATEGORY_HUBS.map((hub) => {
    const encodedSlug = encodeURIComponent(hub.hubSlug);
    const bnUrl = `${baseUrl}/blog/category/${encodedSlug}`;
    const enUrl = `${baseUrl}/en/blog/category/${encodedSlug}`;
    return {
      url: enUrl,
      lastModified: latestBlogDate,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: buildBilingualAlternates(bnUrl, enUrl),
    };
  });

  return [
    ...staticEntries,
    ...departmentEntries,
    ...enDepartmentEntries,
    ...upazilaEntries,
    ...enUpazilaEntries,
    ...partnerCategoryEntries,
    ...enPartnerCategoryEntries,
    ...blogCategoryEntries,
    ...enBlogCategoryEntries,
    ...blogPostEntries,
    ...enBlogEntries,
    ...articleEntries,
    ...enArticleEntries,
    ...doctorEntries,
    ...enDoctorEntries,
    ...partnerEntries,
    ...enPartnerEntries,
    ...productEntries,
    ...enProductEntries,
    ...medicineEntries,
    ...enMedicineEntries,
    ...firstAidEntries,
    ...enFirstAidEntries,
    ...symptomEntries,
    ...enSymptomEntries,
    ...testEntries,
    ...enTestEntries,
  ];
}
