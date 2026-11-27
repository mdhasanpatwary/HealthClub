/**
 * Global Site Configuration & Canonical URLs
 */
const getProductionSiteUrl = () => {
  // 1. Explicitly configured custom domain (guaranteed never to use *.vercel.app)
  if (process.env.NEXT_PUBLIC_APP_URL && !process.env.NEXT_PUBLIC_APP_URL.includes("vercel.app")) {
    return process.env.NEXT_PUBLIC_APP_URL;
  }
  // 2. Vercel production URL only if it's a custom domain, never a *.vercel.app deployment URL
  if (
    process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    !process.env.VERCEL_PROJECT_PRODUCTION_URL.includes("vercel.app")
  ) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  // 3. Canonical production domain
  return "https://www.healthclubfeni.com";
};

export const SITE_URL = getProductionSiteUrl().replace(/\/$/, "");

/**
 * Standardized High-Resolution 1200x630 OpenGraph and Social Card Images
 */
export const DEFAULT_OG_IMAGES = [
  {
    url: `${SITE_URL}/og-image.png`,
    width: 1200,
    height: 630,
    alt: "হেলথ ক্লাব - স্বাস্থ্য সেবা হোক সহজ ও সাশ্রয়ী | Health Club",
    type: "image/png",
  },
  {
    url: `${SITE_URL}/og-image.jpg`,
    width: 1200,
    height: 630,
    alt: "হেলথ ক্লাব - স্বাস্থ্য সেবা হোক সহজ ও সাশ্রয়ী | Health Club",
    type: "image/jpeg",
  },
];

export const DEFAULT_TWITTER_IMAGES = [`${SITE_URL}/og-image.png`];
