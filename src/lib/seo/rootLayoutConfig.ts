import type { Metadata, Viewport } from "next";
import {
  SITE_URL,
  SITE_NAP,
  SITE_LOCALE_CONFIG,
  BILINGUAL_SCHEMA_LANGUAGES,
  formatBdPhoneE164,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildGbpMedicalBusinessExtensions } from "@/lib/seo/gbpConfig";

export type SiteLocale = "bn" | "en";

export const ROOT_VIEWPORT: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#16a34a" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export function buildRootMetadata(locale: SiteLocale): Metadata {
  const isEn = locale === "en";
  const defaultTitle = isEn
    ? "Health Club Feni | Specialist Doctors, Diagnostics & 10-30% Discounts"
    : "হেলথ ক্লাব ফেনী | Health Club Feni — ডাক্তার ও টেস্টে ছাড়";
  const description = isEn
    ? "Health Club Feni is a verified digital healthcare membership & clinical directory in Bangladesh. Find BMDC specialist doctors, diagnostic test prices, 24/7 emergency care, and 10-30% member discounts in Feni Sadar."
    : "Health Club Feni (হেলথ ক্লাব): ফেনী সদর ও সেরা পার্টনার হাসপাতাল, ডায়াগনস্টিক ল্যাব টেস্ট এবং বিশেষজ্ঞ ডাক্তার সিরিয়ালে পান ১০-৩০% মেম্বার ছাড়।";

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: defaultTitle,
      template: "%s",
    },
    description,
    keywords: [
      "Health Club",
      "হেলথ ক্লাব",
      "Health Club Feni",
      "হেলথ ক্লাব ফেনী",
      "feni ambulance service",
      "feni emergency ambulance",
      "ফেনী অ্যাম্বুলেন্স সেবা",
      "feni doctors info",
      "feni doctor list",
      "feni doctor serial number",
      "feni specialist doctors",
      "ফেনী ডাক্তারদের তথ্য",
      "ফেনী ডাক্তার সিরিয়াল",
      "feni diagnostic center",
      "feni diagnostic center list",
      "feni pathology lab",
      "feni blood test discount",
      "ফেনী ডায়াগনস্টিক সেন্টার",
      "feni hospital list",
      "feni private hospital",
      "ফেনী হাসপাতাল তালিকা",
      "feni blood donor",
      "feni blood bank",
      "ফেনী রক্তদাতা",
      "feni pharmacy",
      "feni medicine discount",
      "স্বাস্থ্য কার্ড",
      "মেডিকেল ডিসকাউন্ট কার্ড",
      "ডায়াগনস্টিক ডিসকাউন্ট ফেনী",
    ],
    authors: [{ name: "Health Club Team", url: SITE_URL }],
    creator: "Health Club",
    publisher: "Health Club",
    formatDetection: {
      email: true,
      address: true,
      telephone: true,
    },
    icons: {
      icon: "/icon.png",
      shortcut: "/icon.png",
      apple: "/icons/apple-touch-icon.png",
    },
    alternates: {
      // Do NOT set root-level `canonical` or `languages` here: every indexable route
      // declares exact self-canonical & paired hreflang via `buildCanonicalAlternates()`.
      // Keeping them off root prevents leaking `/` or `/en/tests` onto 404/noindex/child routes.
      types: {
        "application/rss+xml": [
          {
            url: "/feed.xml",
            title: isEn
              ? "Health Club Feni - Healthcare Blog & Medical Guides RSS"
              : "হেলথ ক্লাব ফেনী - স্বাস্থ্য ব্লগ ও গাইড RSS Feed",
          },
        ],
        "text/markdown": [
          { url: "/llms.txt", title: "LLM Knowledge Base" },
          { url: "/llms-full.txt", title: "Full LLM Knowledge Base" },
        ],
      },
    },
    verification: {
      google:
        process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
        process.env.GOOGLE_SITE_VERIFICATION ||
        "google526cd03c34c4b84b",
      other: {
        "msvalidate.01":
          process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ||
          process.env.BING_SITE_VERIFICATION ||
          "7A4E4E6AEBE4066FD928BC76ACCF43A3",
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    other: {
      "geo.region": "BD-16",
      "geo.placename": "Feni, Chittagong, Bangladesh",
      "geo.position": "23.0159;91.3976",
      ICBM: "23.0159, 91.3976",
    },
    openGraph: {
      title: defaultTitle,
      description,
      url: isEn ? `${SITE_URL}/en` : SITE_URL,
      siteName: isEn ? "Health Club Feni" : "Health Club Feni (হেলথ ক্লাব)",
      locale: isEn ? SITE_LOCALE_CONFIG.en.ogLocale : SITE_LOCALE_CONFIG.bn.ogLocale,
      alternateLocale: isEn
        ? [SITE_LOCALE_CONFIG.bn.ogLocale]
        : [SITE_LOCALE_CONFIG.en.ogLocale],
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export function buildGlobalJsonLd(
  locale: SiteLocale,
  contactSettings: {
    hotline: string;
    whatsapp: string;
    email: string;
    facebookUrl?: string;
    youtubeUrl?: string;
    instagramUrl?: string;
    xUrl?: string;
    linkedinUrl?: string;
  }
) {
  const isEn = locale === "en";
  const formattedTel = formatBdPhoneE164(contactSettings.hotline);
  const rawWhatsapp = contactSettings.whatsapp.replace(/[^0-9]/g, "");
  const formattedWhatsapp = `https://wa.me/880${rawWhatsapp.replace(/^(880|88|0)/, "")}`;

  return [
    {
      "@context": "https://schema.org",
      "@type": ["Organization", "LocalBusiness", "MedicalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: "Health Club Feni",
      alternateName: [
        "হেলথ ক্লাব",
        "Health Club",
        "হেলথ ক্লাব ফেনী",
        "Health Club Feni Bangladesh",
      ],
      url: SITE_URL,
      logo: `${SITE_URL}/images/member-card-logo.webp`,
      image: `${SITE_URL}/og-image.png`,
      publishingPrinciples: `${SITE_URL}/editorial-policy`,
      description: isEn
        ? "Health Club Feni is a digital healthcare membership platform, specialist doctor directory, diagnostic test reference, and medical discount network based in Feni Sadar, Bangladesh offering 10-30% verified member discounts."
        : "Health Club Feni (হেলথ ক্লাব) ফেনীর ডিজিটাল স্বাস্থ্যসেবা ও চিকিৎসা ডিসকাউন্ট প্ল্যাটফর্ম। বিশেষজ্ঞ ডাক্তার সিরিয়াল, অ্যাম্বুলেন্স এবং পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড়।",
      disambiguatingDescription:
        "Health Club Feni (healthclubfeni.com) is a digital healthcare membership platform, doctor directory, and medical discount network based in Feni Sadar, Bangladesh. It is strictly a medical/healthcare services organization and NOT an athletic gym, fitness center, or sports workout club.",
      knowsAbout: [
        "Specialist Doctor Chambers & Appointments in Feni",
        "Diagnostic Center & Hospital Lab Discounts (10-30%)",
        "Medicine Specialist & Internal Medicine Directory in Feni",
        "24/7 Emergency Ambulance Service in Feni",
        "Voluntary Blood Donors Network in Feni",
        "Clinical Symptom Navigator & Medical Guides",
      ],
      ...buildGbpMedicalBusinessExtensions(SITE_URL),
      telephone: formattedTel,
      email: contactSettings.email,
      priceRange: "৳৳",
      currenciesAccepted: "BDT",
      paymentAccepted: "Cash, bKash, Nagad, Credit Card",
      sameAs: [
        contactSettings.facebookUrl,
        formattedWhatsapp,
        contactSettings.youtubeUrl,
        contactSettings.instagramUrl,
        contactSettings.xUrl,
        contactSettings.linkedinUrl,
        process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL,
        process.env.NEXT_PUBLIC_GOOGLE_KGMID
          ? `https://www.google.com/search?kgmid=${process.env.NEXT_PUBLIC_GOOGLE_KGMID}`
          : undefined,
      ].filter(Boolean),
      ...(process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID || process.env.NEXT_PUBLIC_GOOGLE_KGMID
        ? {
            identifier: [
              ...(process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID
                ? [
                    {
                      "@type": "PropertyValue" as const,
                      name: "Google Place ID",
                      value: process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID,
                    },
                  ]
                : []),
              ...(process.env.NEXT_PUBLIC_GOOGLE_KGMID
                ? [
                    {
                      "@type": "PropertyValue" as const,
                      name: "Google Knowledge Graph ID",
                      value: process.env.NEXT_PUBLIC_GOOGLE_KGMID,
                    },
                  ]
                : []),
            ],
          }
        : {}),
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_NAP.streetAddressEn,
        addressLocality: SITE_NAP.addressLocality,
        addressRegion: SITE_NAP.addressRegion,
        postalCode: SITE_NAP.postalCode,
        addressCountry: SITE_NAP.addressCountry,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 23.0159,
        longitude: 91.3976,
      },
      hasMap:
        process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
        "https://maps.google.com/?q=23.0159,91.3976",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      areaServed: [
        {
          "@type": "City",
          name: "Feni",
          sameAs: "https://en.wikipedia.org/wiki/Feni,_Bangladesh",
        },
        {
          "@type": "AdministrativeArea",
          name: "Feni District",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: formattedTel,
        contactType: "customer service",
        areaServed: "BD",
        availableLanguage: ["Bengali", "English"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": isEn ? `${SITE_URL}/en#website` : `${SITE_URL}/#website`,
      name: isEn ? "Health Club Feni" : "হেলথ ক্লাব (Health Club)",
      alternateName: ["Health Club Feni", "হেলথ ক্লাব ফেনী", "Health Club Bangladesh"],
      url: isEn ? `${SITE_URL}/en` : SITE_URL,
      inLanguage: isEn ? SITE_LOCALE_CONFIG.en.schemaInLanguage : [...BILINGUAL_SCHEMA_LANGUAGES],
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: isEn
            ? `${SITE_URL}/en/tests?search={search_term_string}`
            : `${SITE_URL}/consultants?search={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ];
}
