import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";
import GlobalNoticeBanner from "@/components/layout/GlobalNoticeBanner";
import DeferredClientComponents from "@/components/layout/DeferredClientComponents";
import { getCachedLayoutSettings } from "@/app/actions/systemSettingsActions";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { CallRoutingProvider } from "@/context/CallRoutingContext";
import { SessionProvider } from "@/components/auth/SessionProvider";
import { MobileMenuProvider } from "@/components/layout/MobileMenuContext";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-noto-sans-bengali",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "হেলথ ক্লাব ফেনী | স্বাস্থ্যসেবা হোক সহজ ও সাশ্রয়ী",
    template: "%s",
  },
  description: "Health Club Feni (হেলথ ক্লাব): ফেনী সদর ও সেরা পার্টনার হাসপাতাল, ডায়াগনস্টিক ল্যাব টেস্ট এবং বিশেষজ্ঞ ডাক্তার সিরিয়ালে পান ১০-৩০% মেম্বার ছাড়।",
  keywords: [
    "Health Club",
    "হেলথ ক্লাব",
    "Health Club Feni",
    "হেলথ ক্লাব ফেনী",
    "feni ambulance service",
    "feni ambulance",
    "feni emergency ambulance",
    "ফেনী এ্যাম্বুলেন্স সার্ভিস",
    "ফেনী অ্যাম্বুলেন্স সেবা",
    "feni doctors info",
    "feni doctor list",
    "feni doctor serial number",
    "feni specialist doctors",
    "ফেনী ডাক্তারদের তথ্য",
    "ফেনী ডাক্তার সিরিয়াল",
    "ফেনীর বিশেষজ্ঞ ডাক্তার",
    "feni diagnostic center",
    "feni diagnostic center list",
    "feni pathology lab",
    "feni blood test discount",
    "ফেনী ডায়াগনস্টিক সেন্টার",
    "ফেনী ডায়াগনস্টিক সেন্টার তালিকা",
    "ফেনী ল্যাব টেস্ট",
    "feni hospital list",
    "feni hospital",
    "feni private hospital",
    "feni clinic list",
    "ফেনী হাসপাতাল তালিকা",
    "ফেনী হাসপাতাল",
    "feni blood donor",
    "feni blood bank",
    "ফেনী রক্তদাতা",
    "ফেনীর রক্তের গ্রুপ ডিরেক্টরি",
    "feni pharmacy",
    "feni medicine discount",
    "feni model pharmacy",
    "ফেনী ফার্মেসি",
    "ফেনী ঔষধ ডিসকাউন্ট",
    "স্বাস্থ্য কার্ড",
    "মেডিকেল ডিসকাউন্ট কার্ড",
    "হাসপাতাল ডিসকাউন্ট",
    "ডায়াগনস্টিক ডিসকাউন্ট ফেনী",
    "স্বাস্থ্য মেম্বারশিপ",
    "সাশ্রয়ী চিকিৎসা",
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
    canonical: SITE_URL,
    languages: {
      "bn-BD": SITE_URL,
      "x-default": SITE_URL,
    },
    types: {
      "application/rss+xml": [
        { url: "/feed.xml", title: "হেলথ ক্লাব ফেনী - স্বাস্থ্য ব্লগ ও গাইড RSS Feed" },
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
    "ICBM": "23.0159, 91.3976",
  },
  openGraph: {
    title: "হেলথ ক্লাব ফেনী | স্বাস্থ্যসেবা হোক সহজ ও সাশ্রয়ী",
    description: "Health Club Feni (হেলথ ক্লাব): ফেনী সদর ও সেরা পার্টনার হাসপাতাল, ডায়াগনস্টিক ল্যাব টেস্ট এবং বিশেষজ্ঞ ডাক্তার সিরিয়ালে পান ১০-৩০% মেম্বার ছাড়।",
    url: SITE_URL,
    siteName: "Health Club Feni (হেলথ ক্লাব)",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "হেলথ ক্লাব ফেনী | স্বাস্থ্যসেবা হোক সহজ ও সাশ্রয়ী",
    description: "Health Club Feni (হেলথ ক্লাব): ফেনী সদর ও সেরা পার্টনার হাসপাতাল, ডায়াগনস্টিক ল্যাব টেস্ট এবং বিশেষজ্ঞ ডাক্তার সিরিয়ালে পান ১০-৩০% মেম্বার ছাড়।",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#16a34a" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const theme = "light";

  const { notice, contact: contactSettings, callRouting } = await getCachedLayoutSettings();

  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const gaMeasurementId =
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-T3YQYKGPY7";

  const rawHotline = contactSettings.hotline.replace(/[^0-9]/g, "");
  const formattedTel = `+880${rawHotline.replace(/^(880|88|0)/, "")}`;
  const rawWhatsapp = contactSettings.whatsapp.replace(/[^0-9]/g, "");
  const formattedWhatsapp = `https://wa.me/880${rawWhatsapp.replace(/^(880|88|0)/, "")}`;

  const globalJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": ["Organization", "LocalBusiness", "MedicalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      "name": "Health Club Feni",
      "alternateName": ["হেলথ ক্লাব", "Health Club", "হেলথ ক্লাব ফেনী", "Health Club Feni Bangladesh"],
      "url": SITE_URL,
      "logo": `${SITE_URL}/images/member-card-logo.webp`,
      "image": `${SITE_URL}/og-image.png`,
      "publishingPrinciples": `${SITE_URL}/editorial-policy`,
      "description": "Health Club Feni (হেলথ ক্লাব) ফেনীর ডিজিটাল স্বাস্থ্যসেবা ও চিকিৎসা ডিসকাউন্ট প্ল্যাটফর্ম। বিশেষজ্ঞ ডাক্তার সিরিয়াল, অ্যাম্বুলেন্স এবং পার্টনার হাসপাতালে ১০-৩০% মেম্বার ছাড়।",
      "disambiguatingDescription": "Health Club Feni (healthclubfeni.com) is a digital healthcare membership platform, doctor directory, and medical discount network based in Feni Sadar, Bangladesh. It is strictly a medical/healthcare services organization and NOT an athletic gym, fitness center, or sports workout club.",
      "knowsAbout": [
        "Specialist Doctor Chambers & Appointments in Feni",
        "Hospital & Diagnostic Lab Discounts (10-30%)",
        "24/7 Emergency Ambulance Service in Feni",
        "Voluntary Blood Donors Network in Feni",
        "Clinical Symptom Navigator & Medical Guides"
      ],
      "telephone": formattedTel,
      "email": contactSettings.email,
      "priceRange": "৳৳",
      "currenciesAccepted": "BDT",
      "paymentAccepted": "Cash, bKash, Nagad, Credit Card",
      "sameAs": [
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
      ...((process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID || process.env.NEXT_PUBLIC_GOOGLE_KGMID)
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
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "SSK Road, Feni Sadar",
        "addressLocality": "Feni Sadar",
        "addressRegion": "Chittagong Division",
        "postalCode": "3900",
        "addressCountry": "BD"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 23.0159,
        "longitude": 91.3976
      },
      "hasMap": process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || "https://maps.google.com/?q=23.0159,91.3976",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "00:00",
          "closes": "23:59"
        }
      ],
      "areaServed": [
        {
          "@type": "City",
          "name": "Feni",
          "sameAs": "https://en.wikipedia.org/wiki/Feni,_Bangladesh"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Feni District"
        }
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": formattedTel,
        "contactType": "customer service",
        "areaServed": "BD",
        "availableLanguage": ["Bengali", "English"]
      }
    },

    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      "name": "হেলথ ক্লাব (Health Club)",
      "url": SITE_URL,
      "inLanguage": "bn-BD",
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${SITE_URL}/consultants?search={search_term_string}`
        },
        "query-input": "required name=search_term_string"
      }
    }
  ];

  return (
    <html lang="bn" suppressHydrationWarning data-scroll-behavior="smooth" className={`${theme} ${notoSansBengali.variable}`}>
      <head suppressHydrationWarning>
        {/* Google AdSense (Standard async script in head to prevent next/script 'data-nscript' attribute rejection) */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-3672381743272178"}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground min-h-screen min-h-dvh flex flex-col">
        {/* Google Consent Mode v2 Default Signals (executed before tags fire) */}
        <Script
          id="google-consent-mode-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}var sc=null;try{sc=localStorage.getItem('hc_cookie_consent');}catch(e){}if(sc==='granted'){gtag('consent','default',{'ad_storage':'granted','analytics_storage':'granted','ad_user_data':'granted','ad_personalization':'granted'});}else if(sc==='denied'){gtag('consent','default',{'ad_storage':'denied','analytics_storage':'granted','ad_user_data':'denied','ad_personalization':'denied'});}else{gtag('consent','default',{'ad_storage':'denied','analytics_storage':'granted','ad_user_data':'denied','ad_personalization':'denied','wait_for_update':500});}`,
          }}
        />
        {gtmId ? (
          <>
            {/* Google Tag Manager (GTM) Container */}
            <Script
              id="google-tag-manager"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
              }}
            />
            {/* gtag compatibility initialization for client-side trackEvent calls */}
            <Script
              id="gtag-datalayer-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`,
              }}
            />
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
              />
            </noscript>
          </>
        ) : (
          <>
            {/* Google Tag (gtag.js) - GA4 (afterInteractive ensures early capture without blocking critical <head> CSS, fonts & LCP) */}
            <Script
              id="google-tag-manager"
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            />
            <Script
              id="google-tag-manager-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaMeasurementId}');`,
              }}
            />
          </>
        )}

        {/* Google News Reader Revenue Manager / Subscribe with Google Basic (Production only — Publisher Center rejects localhost with 403/CORS) */}
        {process.env.NODE_ENV === "production" && (
          <>
            <Script
              src="https://news.google.com/swg/js/v1/swg-basic.js"
              strategy="lazyOnload"
            />
            <Script
              id="swg-basic-init"
              strategy="lazyOnload"
              dangerouslySetInnerHTML={{
                __html: `try{(self.SWG_BASIC=self.SWG_BASIC||[]).push(function(b){try{b.init({type:"NewsArticle",isPartOfType:["Product"],isPartOfProductId:"${process.env.NEXT_PUBLIC_GOOGLE_NEWS_PRODUCT_ID || "CAowyq_IDA:openaccess"}",clientOptions:{theme:"light",lang:"bn"}})}catch(e){}})}catch(e){}`,
              }}
            />
          </>
        )}
        {process.env.NODE_ENV === "development" && (
          <Script
            id="dev-sw-cache-clear"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
                  navigator.serviceWorker.getRegistrations().then(function(regs) {
                    for (var r of regs) { r.unregister(); }
                  });
                }
                if (typeof window !== 'undefined' && 'caches' in window) {
                  caches.keys().then(function(names) {
                    for (var name of names) { caches.delete(name); }
                  });
                }
              `,
            }}
          />
        )}
        {/* In-App Browser Detection (lightweight class toggle) & PWA event capture (loaded from static self) */}
        <Script
          id="in-app-browser-detect"
          strategy="afterInteractive"
          src="/scripts/pwa-browser-detect.js"
        />
        {/* Skip to Main Content Link for Keyboard / Screen Reader users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-xl focus:shadow-2xl focus:font-bold focus:outline-hidden focus:ring-2 focus:ring-ring"
        >
          মূল বিষয়বস্তুতে যান
        </a>
        <JsonLd data={globalJsonLd} />
        <ThemeProvider initialTheme={theme}>
          <CallRoutingProvider initialRouting={callRouting}>
            <SessionProvider>
              <MobileMenuProvider>
                <GlobalNoticeBanner notice={notice} />
                <Header />
                <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-hidden">
                  {children}
                </main>
                <Footer />
                <BottomNav />
                <DeferredClientComponents />
              </MobileMenuProvider>
            </SessionProvider>
          </CallRoutingProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
