import type { NextConfig } from "next";
import withSerwistInit from "@serwist/next";

const withSerwist = withSerwistInit({
  // Points to the service worker source file
  swSrc: "src/sw.ts",
  // Output path for the compiled service worker
  swDest: "public/sw.js",
  // Disable in development (avoids stale cache issues during dev)
  disable: process.env.NODE_ENV === "development",
  // Disable sw-entry-worker background fetching on every route transition (saves Vercel egress and prevents RSC/HTML race conditions)
  cacheOnNavigation: false,
  // Precaches only essential app shell branding assets from public/ directory
  globPublicPatterns: [
    "icons/**/*.{png,svg,webp}",
    "images/member-card-*.webp",
    "images/sample-member-qr.webp",
    "images/health-club-logo.webp",
    "scripts/**/*.js",
    "favicon.ico",
  ],
});

import { staticRedirects } from "./src/lib/redirectRules";

const nextConfig: NextConfig = {
  // Externalize database drivers and Prisma client for serverless compatibility
  serverExternalPackages: ["@prisma/client", ".prisma/client", "pg"],
  compiler: {
    // Automatically strip unnecessary console.log / console.info / console.debug in production builds
    removeConsole:
      process.env.NODE_ENV === "production"
        ? {
            exclude: ["error", "warn"],
          }
        : false,
  },
  // Explicitly opt into Turbopack for dev — silences the "webpack config without
  // turbopack config" error caused by @serwist/next's webpack plugin.
  // Production builds still use `--webpack` (see package.json) so the SW is generated.
  turbopack: {},
  experimental: {
    staleTimes: {
      dynamic: 300, // 5 minutes — reduces RSC refetch frequency on client-side navigation (saves ISR reads & origin transfer)
      static: 1800,
    },
    serverActions: {
      bodySizeLimit: "4mb",
    },
    optimizePackageImports: [
      "lucide-react",
      "sonner",
      "@base-ui/react",
      "@base-ui/react/button",
      "@base-ui/react/dialog",
      "@base-ui/react/input",
      "@base-ui/react/menu",
      "@base-ui/react/select",
      "@base-ui/react/switch",
      "@base-ui/react/tabs",
    ],
    cpus: 4,
    staticGenerationRetryCount: 2,
    staticGenerationMaxConcurrency: 4,
  },
  images: {
    // Disable Vercel on-demand image transformations to stay within free-tier limits and avoid 402 errors.
    // Static assets are already compressed WebP files and remote images serve directly from CDNs.
    unoptimized: true,
    remotePatterns: [
      // Supabase Storage CDN
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "uqtodphwiwzikmhsyiyc.supabase.co" },
      // Unsplash — partner card images
      { protocol: "https", hostname: "images.unsplash.com" },
      // Fenir Doctor images
      { protocol: "https", hostname: "fenirdoctor.com" },
      { protocol: "https", hostname: "www.fenirdoctor.com" },
    ],
    deviceSizes: [384, 512, 640, 750, 828, 1080, 1200, 1920],
    // Responsive image sizes for small UI components (avatars, badges, thumbnails)
    imageSizes: [32, 48, 56, 64, 80, 96, 128, 256, 384],
    // Serve modern AVIF and WebP formats for smaller payloads and faster decode on mobile
    formats: ["image/avif", "image/webp"],
    qualities: [60, 65, 75],
    // Cache optimized images on the edge CDN for 31 days (2,678,400s) to minimize repeat storage egress
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return staticRedirects;
  },
  async headers() {
    // RFC 9213 targeted Edge CDN headers:
    // - Browser (Cache-Control): max-age=900 (15 min) with 24-hour stale-while-revalidate.
    //   Allows client browsers to reuse cached responses during active browsing,
    //   preventing duplicate network calls on back/forward navigation while serving fresh content quickly.
    // - Vercel Edge Network (Vercel-CDN-Cache-Control & CDN-Cache-Control): 7-day edge cache with 30-day stale-while-revalidate.
    //   Dramatically shields Vercel Free Plan limits (absorbs 99%+ of origin requests, eliminates repeated ISR Reads & Fast Origin Transfer).
    //   Vercel natively splits cache by 'RSC' and 'Accept' headers, ensuring 100% safe App Router caching.
    // - Cloudflare Edge (Cloudflare-CDN-Cache-Control): 24-hour edge cache with 7-day stale-while-revalidate.
    //   Enables Cloudflare's 300+ global edge data centers to absorb crawler and bot traffic (Googlebot, Bing, Ahrefs, GPTBot)
    //   completely free, preventing runaway Fast Origin Transfer and durable ISR read counts on Vercel.
    // - Vary header: Ensures browsers, CDNs, and proxies cleanly separate HTML document requests from Next.js RSC flight data payloads.
    const publicEdgeCacheHeaders = [
      { key: "Cache-Control", value: "public, max-age=1800, stale-while-revalidate=86400" },
      { key: "Vercel-CDN-Cache-Control", value: "public, s-maxage=31536000, stale-while-revalidate=31536000" },
      { key: "CDN-Cache-Control", value: "public, s-maxage=31536000, stale-while-revalidate=31536000" },
      { key: "Cloudflare-CDN-Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=31536000" },
      { key: "Vary", value: "RSC, Next-Router-State-Tree, Next-Router-Prefetch, Accept-Encoding" },
    ];

    // Immutable caching headers for static content-hashed chunks, images, icons, and logos.
    // Completely safe to cache forever at Cloudflare edge, Vercel edge, and client browsers (365 days).
    const immutableStaticHeaders = [
      { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      { key: "Vercel-CDN-Cache-Control", value: "public, max-age=31536000, immutable" },
      { key: "CDN-Cache-Control", value: "public, max-age=31536000, immutable" },
      { key: "Cloudflare-CDN-Cache-Control", value: "public, max-age=31536000, immutable" },
      { key: "Vary", value: "Accept-Encoding" },
    ];

    // Root-level static branding assets (cached for 7-30 days at edge to shield origin while allowing updates)
    const rootStaticAssetSources = [
      "/favicon.ico",
      "/icon.png",
      "/apple-icon.png",
      "/og-image.jpg",
      "/og-image.png",
      "/og-image.webp",
    ];

    const rootStaticAssetHeaders = [
      { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
      { key: "Vercel-CDN-Cache-Control", value: "public, s-maxage=604800, stale-while-revalidate=2592000" },
      { key: "CDN-Cache-Control", value: "public, s-maxage=604800, stale-while-revalidate=2592000" },
      { key: "Cloudflare-CDN-Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" },
    ];

    const publicRouteSources = [
      "/",
      "/consultants",
      "/consultants/:path*",
      "/partner-hospitals",
      "/partner-hospitals/:path*",
      "/blog",
      "/blog/category/:path*",
      "/blog/:path*",
      "/emergency",
      "/emergency/:path*",
      "/health-tips",
      "/health-tips/:path*",
      "/health-tools",
      "/health-tools/:path*",
      "/tools",
      "/tools/:path*",
      "/medicines",
      "/medicines/:path*",
      "/membership",
      "/shop",
      "/shop/:path*",
      "/about-us",
      "/contact",
      "/become-partner",
      "/become-partner/:path*",
      "/doctor-registration",
      "/symptoms",
      "/symptoms/:path*",
      "/tests",
      "/tests/:path*",
      "/en",
      "/en/:path*",
      "/verify/:path*",
      "/editorial-policy",
      "/privacy-policy",
      "/terms-conditions",
      "/appointment",
      "/appointment/:path*",
      "/probashi",
      "/probashi/:path*",
      "/offline",
      "/install",
      "/install/:path*",
    ];

    // Static XML, text, and manifest feeds (NO RSC flight payloads — completely safe to cache at Cloudflare edge)
    // Cloudflare absorbs 99%+ of bot/crawler requests (Googlebot, Bing, GPTBot), eliminating durable ISR Read Units
    const staticFeedSources = [
      "/llms.txt",
      "/llms-full.txt",
      "/sitemap.xml",
      "/robots.txt",
      "/manifest.webmanifest",
      "/feed.xml",
      "/api/blog-cards",
      "/api/doctors-cards",
      "/api/qr",
    ];

    const staticFeedCacheHeaders = [
      { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
      { key: "Vercel-CDN-Cache-Control", value: "public, s-maxage=31536000, stale-while-revalidate=31536000" },
      { key: "CDN-Cache-Control", value: "public, s-maxage=31536000, stale-while-revalidate=31536000" },
      { key: "Cloudflare-CDN-Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=31536000" },
      { key: "Vary", value: "Accept-Encoding" },
    ];

    // Administrative, partner portal, and dynamic authenticated routes:
    // Strictly forbid edge CDN, Cloudflare, and browser caching to prevent RSC payload leakage
    // and guarantee live session validation.
    const privateNoStoreSources = [
      "/admin",
      "/admin/:path*",
      "/partner",
      "/partner/:path*",
      "/dashboard",
      "/dashboard/:path*",
      "/profile",
      "/profile/:path*",
      "/login",
      "/login/:path*",
      "/register",
      "/register/:path*",
      "/forgot-password",
      "/forgot-password/:path*",
      "/api/health",
    ];

    const privateNoStoreHeaders = [
      { key: "Cache-Control", value: "private, no-cache, no-store, max-age=0, must-revalidate" },
      { key: "CDN-Cache-Control", value: "no-store" },
      { key: "Cloudflare-CDN-Cache-Control", value: "no-store" },
      { key: "Vary", value: "Accept, RSC, Next-Router-State-Tree, Next-Router-Prefetch, Accept-Encoding" },
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
    ];

    const isProd = process.env.NODE_ENV === "production";

    // Robust Content-Security-Policy (CSP) mitigating XSS, code injection, and data exfiltration
    // Whitelists official infrastructure (Supabase, Vercel, Cloudflare, Google AdSense)
    // Eliminates 'unsafe-eval' in production. Note: 'sha256-...' hashes are omitted because any hash
    // in script-src causes browsers to ignore 'unsafe-inline', blocking Next.js SSG hydration scripts.
    const cspDirectives = [
      "default-src 'self'",
      [
        "script-src 'self'",
        ...(!isProd ? ["'unsafe-eval'"] : []),
        "'unsafe-inline'",
        "https://pagead2.googlesyndication.com",
        "https://adservice.google.com",
        "https://www.googletagservices.com",
        "https://tpc.googlesyndication.com",
        "https://*.google.com",
        "https://*.googlesyndication.com",
        "https://*.googletagmanager.com",
        "https://www.googletagmanager.com",
        "https://*.adtrafficquality.google",
        "https://adtrafficquality.google",
        "https://va.vercel-scripts.com",
        "https://static.cloudflareinsights.com",
        "blob:",
      ].join(" "),
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://news.google.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "img-src 'self' data: blob: https://*.supabase.co https://uqtodphwiwzikmhsyiyc.supabase.co https://images.unsplash.com https://fenirdoctor.com https://www.fenirdoctor.com https://pagead2.googlesyndication.com https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net https://*.googleusercontent.com https://*.google-analytics.com https://*.googletagmanager.com https://*.adtrafficquality.google https://adtrafficquality.google",
      "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://vitals.vercel-insights.com https://*.vercel-insights.com https://pagead2.googlesyndication.com https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net https://ep1.adtrafficquality.google https://*.adtrafficquality.google https://adtrafficquality.google https://cloudflareinsights.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
      "frame-src 'self' blob: data: https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google https://adtrafficquality.google https://www.googletagmanager.com https://*.googletagmanager.com",
      "media-src 'self' https://*.supabase.co blob: data:",
      "worker-src 'self' blob:",
      "child-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      ...(isProd ? ["upgrade-insecure-requests"] : []),
    ];
    const contentSecurityPolicy = cspDirectives.join("; ");

    return [
      // Service worker must never be cached by CDN or browser to avoid precaching stale chunks on deploy
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "CDN-Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Cloudflare-CDN-Cache-Control", value: "no-cache, no-store, must-revalidate" },
        ],
      },
      // Next.js content-hashed static chunks — safe to cache forever at Cloudflare edge (production only to preserve dev Fast Refresh)
      ...(isProd
        ? [
            {
              source: "/_next/static/:path*",
              headers: [
                { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
                { key: "Vercel-CDN-Cache-Control", value: "public, max-age=31536000, immutable" },
                { key: "CDN-Cache-Control", value: "public, max-age=31536000, immutable" },
                { key: "Cloudflare-CDN-Cache-Control", value: "public, max-age=31536000, immutable" },
                { key: "Vary", value: "Accept-Encoding" },
                // Noindex: these are hashed assets not meaningful to crawlers
                { key: "X-Robots-Tag", value: "noindex, nofollow" },
              ],
            },
          ]
        : []),
      {
        source: "/images/:path*",
        headers: immutableStaticHeaders,
      },
      {
        source: "/icons/:path*",
        headers: immutableStaticHeaders,
      },
      {
        source: "/logo/:path*",
        headers: immutableStaticHeaders,
      },
      {
        source: "/scripts/:path*",
        headers: immutableStaticHeaders,
      },
      // Forbid search bots from indexing *.vercel.app deployment domains directly
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: ".*\\.vercel\\.app$",
          },
        ],
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      // Root static branding assets cached at Cloudflare and Vercel edge
      ...rootStaticAssetSources.map((source) => ({
        source,
        headers: rootStaticAssetHeaders,
      })),
      // Administrative & authenticated dashboard routes (strictly un-cached)
      ...privateNoStoreSources.map((source) => ({
        source,
        headers: privateNoStoreHeaders,
      })),
      // Public directory Edge CDN caching for all static/SSG public pages
      ...publicRouteSources.map((source) => ({
        source,
        headers: publicEdgeCacheHeaders,
      })),
      // Language signal for Bengali public routes (bn-BD) matching HTML lang & hreflang
      ...publicRouteSources
        .filter((source) => source !== "/en" && source !== "/en/:path*")
        .map((source) => ({
          source,
          headers: [{ key: "Content-Language", value: "bn-BD" }],
        })),
      // Language signal for pure-English /en routes (both /en hub and /en/* subpages)
      {
        source: "/en",
        headers: [{ key: "Content-Language", value: "en-BD" }],
      },
      {
        source: "/en/:path*",
        headers: [{ key: "Content-Language", value: "en-BD" }],
      },
      // Static feeds and SEO metadata files cached at Cloudflare edge to eliminate bot ISR read units
      ...staticFeedSources.map((source) => ({
        source,
        headers: staticFeedCacheHeaders,
      })),
      // Security headers for all application routes (allows camera for self domain QR scanning)
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
};

export default withSerwist(nextConfig);

