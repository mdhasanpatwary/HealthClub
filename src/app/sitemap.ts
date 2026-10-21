import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

// Cache sitemap statically at build time; on-demand revalidation via revalidatePath("/sitemap.xml")
export const revalidate = false;
import { getDoctorsAction } from "@/app/actions/doctorActions";
import { getPartnersAction } from "@/app/actions/partnerActions";
import { getAllHealthTipsAction } from "@/app/actions/healthTipsAdminActions";
import { HEALTH_TIPS_ARTICLES, HealthTipArticle } from "@/data/healthTipsData";
import { getAllDepartmentSlugs } from "@/data/doctorSeoData";
import { getAllUpazilaSlugs } from "@/data/feniLocations";
import { getAllPartnerCategorySlugs } from "@/data/partnerCategorySeoData";
import { getAllBlogPostCardsAction } from "@/app/actions/blogAdminActions";
import { getAllProductSlugsAction } from "@/app/actions/productActions";
import { logger } from "@/lib/logger";

import { parseArticleDate, STATIC_FALLBACK_DATE as STATIC_LAST_MODIFIED } from "@/lib/dateUtils";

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
    "/partner-hospitals",
    "/shop",
    "/blog",
    "/health-tips",
    "/health-tools",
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
      route === "/symptoms" ||
      route === "/tests" ||
      route === "/tools/test-calculator" ||
      route === "/doctor-registration"
    ) {
      priority = 0.95;
      changeFrequency = "daily";
    } else if (route === "/partner-hospitals" || route === "/membership" || route === "/blog" || route === "/shop") {
      priority = 0.9;
      changeFrequency = "daily";
    } else if (route === "/health-tips" || route === "/health-tools") {
      priority = 0.85;
      changeFrequency = "daily";
    } else if (route === "/about-us" || route === "/contact" || route === "/become-partner") {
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

    return {
      url,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency,
      priority,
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

  // Dynamic doctor profiles
  let doctorEntries: MetadataRoute.Sitemap = [];
  try {
    const doctors = await getDoctorsAction();
    doctorEntries = doctors
      .filter((doc) => doc.isActive !== false)
      .map((doc) => {
        const doctorSlug = doc.slug ? encodeURIComponent(doc.slug) : doc.id;
        const url = `${baseUrl}/consultants/${doctorSlug}`;
        const lastModified =
          doc.createdAt && !isNaN(new Date(doc.createdAt).getTime())
            ? new Date(doc.createdAt)
            : STATIC_LAST_MODIFIED;

        return {
          url,
          lastModified,
          changeFrequency: "daily",
          priority: 0.85,
        };
      });
  } catch (error) {
    logger.error("Error fetching doctors in sitemap:", error);
    doctorEntries = [];
  }

  // Dynamic partner hospital, diagnostic lab & clinic profiles
  let partnerEntries: MetadataRoute.Sitemap = [];
  try {
    const partners = await getPartnersAction();
    partnerEntries = partners.map((partner) => {
      const url = `${baseUrl}/partner-hospitals/${encodeURIComponent(partner.slug || partner.id)}`;
      const lastModified =
        partner.createdAt && !isNaN(new Date(partner.createdAt).getTime())
          ? new Date(partner.createdAt)
          : STATIC_LAST_MODIFIED;

      return {
        url,
        lastModified,
        changeFrequency: "daily",
        priority: 0.85,
      };
    });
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

  // Dynamic blog articles (e.g. Best 10 Hospitals in Feni)
  const blogPosts = await getAllBlogPostCardsAction();
  const blogPostEntries: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const url = `${baseUrl}/blog/${encodeURIComponent(post.slug)}`;
    const lastModified = parseArticleDate(post.publishedDate, STATIC_LAST_MODIFIED);

    return {
      url,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    };
  });

  // Dynamic shop products
  const products = await getAllProductSlugsAction();
  const productEntries: MetadataRoute.Sitemap = products.map((item) => ({
    url: `${baseUrl}/shop/${encodeURIComponent(item.slug)}`,
    lastModified: parseArticleDate(item.updatedAt, STATIC_LAST_MODIFIED),
    changeFrequency: "daily",
    priority: 0.85,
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
  ];
}
