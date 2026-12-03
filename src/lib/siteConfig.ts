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
 * Canonical Bilingual Locale & Region Configuration (Bangladesh).
 * Unifies HTTP `Content-Language`, `<html lang>`, `hreflang`, OpenGraph `og:locale`,
 * and Schema.org `inLanguage` across `(bn)` and `(en)` routes.
 */
export const SITE_LOCALE_CONFIG = {
  bn: {
    htmlLang: "bn-BD",
    hrefLang: "bn-BD",
    contentLanguage: "bn-BD",
    ogLocale: "bn_BD",
    schemaInLanguage: "bn-BD",
  },
  en: {
    htmlLang: "en-BD",
    hrefLang: "en-BD",
    contentLanguage: "en-BD",
    ogLocale: "en_BD",
    schemaInLanguage: "en-BD",
  },
} as const;

export const BILINGUAL_SCHEMA_LANGUAGES = ["bn-BD", "en-BD"] as const;

/**
 * Canonical Organization NAP (Name, Address, Phone) — Single Source of Truth.
 * Consumed by Organization/Emergency JSON-LD schemas, Footer, Contact, and Hotline fallbacks.
 */
export const SITE_NAP = {
  nameEn: "Health Club Feni",
  nameBn: "হেলথ ক্লাব ফেনী",
  streetAddressEn: "Mizan Road, Feni Sadar",
  streetAddressBn: "মিজান রোড, ফেনী সদর",
  fullAddressEn: "Mizan Road, Feni Sadar, Feni - 3900",
  fullAddressBn: "মিজান রোড, ফেনী সদর, ফেনী - ৩৯০০",
  addressLocality: "Feni Sadar",
  addressRegion: "Chittagong Division",
  postalCode: "3900",
  addressCountry: "BD",
  hotlineLocal: "01886763849",
  hotlineE164: "+8801886763849",
  whatsappLocal: "01886763849",
  email: "healthclubfeni@gmail.com",
  facebookUrl: "https://www.facebook.com/profile.php?id=61591616953090",
} as const;

/**
 * Normalizes any Bangladesh phone number into canonical E.164 format (+880XXXXXXXXXX).
 */
export function formatBdPhoneE164(raw?: string | null, fallback: string = SITE_NAP.hotlineLocal): string {
  const digits = (raw || "").replace(/[^0-9]/g, "");
  const target = digits || fallback.replace(/[^0-9]/g, "");
  return `+880${target.replace(/^(880|88|0)/, "")}`;
}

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
