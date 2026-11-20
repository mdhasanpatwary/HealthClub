import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

// Pre-render robots.txt statically at build time (0 ISR reads & 0 Fluid CPU compute)
export const dynamic = "force-static";
export const revalidate = false;

/**
 * Disallowed API endpoints and private/dynamic SSR routes.
 * Blocks automated crawlers and search bots from crawling private, authentication,
 * and authenticated dynamic routes (/admin, /dashboard, /partner, /verify, /profile, /login/admin, /login/partner).
 * This eliminates unnecessary Vercel Serverless Function compute invocations and prevents Fast Origin Transfer exhaustion.
 */
const DISALLOWED_PATHS = [
  "/api",
  "/api/*",
  "/cdn-cgi",
  "/cdn-cgi/*",
  "/admin",
  "/admin/*",
  "/dashboard",
  "/dashboard/*",
  "/partner",
  "/partner/*",
  "/verify",
  "/verify/*",
  "/profile",
  "/profile/*",
  "/login/admin",
  "/login/partner",
  "/forgot-password",
  "/forgot-password/*",
];

const ALLOWED_PATHS = [
  "/",
  "/consultants",
  "/partner-hospitals",
  "/blog",
  "/tests",
  "/medicines",
  "/symptoms",
  "/emergency",
  "/health-tips",
  "/health-tools",
  "/llms.txt",
  "/llms-full.txt",
  "/feed.xml",
  "/rss.xml",
  "/_next/*",
  "/images/*",
  "/favicon.ico",
  "/manifest.webmanifest",
  "/sw.js",
];

const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "GPTBot",
  "ClaudeBot",
  "PerplexityBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Google-Extended",
  "Applebot-Extended",
  "anthropic-ai",
  "DuckAssistBot",
  "GrokBot",
  "xAI-bot",
  "cohere-ai",
  "facebookexternalhit",
  "Meta-ExternalAgent",
  "AhrefsBot",
  "AhrefsSiteAudit",
  "SemrushBot",
  "SiteAuditBot",
];

const AGGRESSIVE_SCRAPERS = [
  "Bytespider",
  "CCBot",
  "Amazonbot",
  "MJ12bot",
  "DotBot",
  "PetalBot",
  "DataForSeoBot",
  "Barkrowler",
  "Seekport",
  "BLEXBot",
  "SEOkicks",
  "ZoominfoBot",
];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = SITE_URL;

  return {
    rules: [
      {
        userAgent: "*",
        allow: ALLOWED_PATHS,
        disallow: DISALLOWED_PATHS,
        crawlDelay: 10,
      },
      ...AGGRESSIVE_SCRAPERS.map((bot) => ({
        userAgent: bot,
        disallow: ["/"],
      })),
      ...AI_AND_SEARCH_BOTS.map((bot) => ({
        userAgent: bot,
        allow: ALLOWED_PATHS,
        disallow: DISALLOWED_PATHS,
      })),
    ],
    sitemap: [
      `${baseUrl}/sitemap.xml`,
      `${baseUrl}/feed.xml`,
    ],
  };
}


