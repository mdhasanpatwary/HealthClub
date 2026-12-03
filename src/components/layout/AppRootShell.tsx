import React from "react";
import Script from "next/script";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";
import GlobalNoticeBanner from "@/components/layout/GlobalNoticeBanner";
import DeferredClientComponents from "@/components/layout/DeferredClientComponents";
import { LanguageSuggestionBanner } from "@/components/layout/LanguageSuggestionBanner";
import { getCachedLayoutSettings } from "@/app/actions/systemSettingsActions";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { CallRoutingProvider } from "@/context/CallRoutingContext";
import { SessionProvider } from "@/components/auth/SessionProvider";
import { MobileMenuProvider } from "@/components/layout/MobileMenuContext";
import JsonLd from "@/components/seo/JsonLd";
import { buildGlobalJsonLd, type SiteLocale } from "@/lib/seo/rootLayoutConfig";
import { SITE_LOCALE_CONFIG } from "@/lib/siteConfig";

interface AppRootShellProps {
  locale: SiteLocale;
  fontClassName: string;
  children: React.ReactNode;
}

export async function AppRootShell({
  locale,
  fontClassName,
  children,
}: AppRootShellProps) {
  const theme = "light";
  const isEn = locale === "en";

  const { notice, contact: contactSettings, callRouting } =
    await getCachedLayoutSettings();

  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const gaMeasurementId =
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-T3YQYKGPY7";

  const globalJsonLd = buildGlobalJsonLd(locale, contactSettings);

  return (
    <html
      lang={SITE_LOCALE_CONFIG[locale].htmlLang}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${theme} ${fontClassName}`}
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- Rendered directly inside App Router root layouts src/app/(bn)/layout.tsx and src/app/(en)/layout.tsx */}
      <head suppressHydrationWarning>
        {/* Google AdSense (Standard async script in head to prevent next/script 'data-nscript' attribute rejection) */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-3672381743272178"}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground min-h-screen min-h-dvh flex flex-col">
        {/* Google Consent Mode v2 Default Signals */}
        <Script
          id="google-consent-mode-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}var sc=null;try{sc=localStorage.getItem('hc_cookie_consent');}catch(e){}if(sc==='granted'){gtag('consent','default',{'ad_storage':'granted','analytics_storage':'granted','ad_user_data':'granted','ad_personalization':'granted'});}else if(sc==='denied'){gtag('consent','default',{'ad_storage':'denied','analytics_storage':'granted','ad_user_data':'denied','ad_personalization':'denied'});}else{gtag('consent','default',{'ad_storage':'denied','analytics_storage':'granted','ad_user_data':'denied','ad_personalization':'denied','wait_for_update':500});}`,
          }}
        />
        {gtmId ? (
          <>
            <Script
              id="google-tag-manager"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
              }}
            />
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
                __html: `try{(self.SWG_BASIC=self.SWG_BASIC||[]).push(function(b){try{b.init({type:"NewsArticle",isPartOfType:["Product"],isPartOfProductId:"${process.env.NEXT_PUBLIC_GOOGLE_NEWS_PRODUCT_ID || "CAowyq_IDA:openaccess"}",clientOptions:{theme:"light",lang:"${locale}"}})}catch(e){}})}catch(e){}`,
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

        <Script
          id="in-app-browser-detect"
          strategy="afterInteractive"
          src="/scripts/pwa-browser-detect.js"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-xl focus:shadow-2xl focus:font-bold focus:outline-hidden focus:ring-2 focus:ring-ring"
        >
          {isEn ? "Skip to main content" : "মূল বিষয়বস্তুতে যান"}
        </a>

        <JsonLd data={globalJsonLd} />
        <ThemeProvider initialTheme={theme}>
          <CallRoutingProvider initialRouting={callRouting}>
            <SessionProvider>
              <MobileMenuProvider>
                <GlobalNoticeBanner notice={notice} />
                <Header locale={locale} />
                <main
                  id="main-content"
                  tabIndex={-1}
                  className="flex-grow focus:outline-hidden"
                >
                  {children}
                </main>
                <Footer locale={locale} />
                <BottomNav locale={locale} />
                {!isEn && <LanguageSuggestionBanner />}
                <DeferredClientComponents />
              </MobileMenuProvider>
            </SessionProvider>
          </CallRoutingProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
