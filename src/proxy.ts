import { NextRequest, NextResponse } from "next/server";
import { decrypt } from "@/lib/session";
import { canAccessAdminRoute } from "@/lib/permissions";
import { logger } from "@/lib/logger";

const protectedRoutes = ["/dashboard", "/admin", "/profile", "/partner"];
const adminRoutes = ["/admin"];
const partnerRoutes = ["/partner"];
const authRoutes = ["/login", "/register"];

const matchRoute = (path: string, route: string) => {
  return path === route || path.startsWith(route + "/");
};

// Fast regex identifying scanner probes, sensitive environment files, and common exploit paths
const SCANNER_PROBE_REGEX =
  /(^\/(\.env|\.git|\.azure|\.aws|\.vscode|wp-admin|wp-includes|wp-content|wp-login\.php|wp-json|xmlrpc|cgi-bin|vendor|actuator|telescope|swagger|api-docs|backup|\.?htpasswd|\.htaccess|phpmyadmin|adminer))|(\.(env|git|bak|sql|config|credentials|asp|aspx|jsp|php|cgi)$)|(:9200)/i;

const PROBE_BLOCK_HEADERS = {
  "Content-Type": "text/plain",
  "Cache-Control": "public, max-age=604800, s-maxage=604800, immutable",
  "CDN-Cache-Control": "public, max-age=604800, s-maxage=604800, immutable",
  "Cloudflare-CDN-Cache-Control": "public, max-age=604800, s-maxage=604800, immutable",
};

export async function proxy(req: NextRequest) {
  let path = "";
  try {
    path = req.nextUrl.pathname;

    // Fast-drop scanner, exploit probing & vulnerability scans with edge-cached 403 response
    if (SCANNER_PROBE_REGEX.test(path)) {
      return new NextResponse("Access Denied", {
        status: 403,
        headers: PROBE_BLOCK_HEADERS,
      });
    }

    // Reject aggressive, non-search scraping bots to preserve Vercel Active CPU & bandwidth quotas.
    // Cloudflare WAF Alignment Directive:
    // 1. Cloudflare Custom Firewall Rules mirror this regex to drop these scrapers at the outer CDN edge.
    // 2. Verified AI search crawlers (GPTBot, PerplexityBot, ClaudeBot, Google-Extended, OAI-SearchBot)
    //    and primary search engines (Googlebot, Bingbot) are explicitly preserved for SEO, AEO, and GEO.
    // 3. The 403 response is edge-cached for 7 days via Cloudflare-CDN-Cache-Control so repeat requests
    //    terminate instantly at the Cloudflare POP with 0 origin serverless invocation.
    const userAgent = req.headers.get("user-agent") || "";
    if (/(Bytespider|MJ12bot|DotBot|PetalBot|DataForSeoBot|Barkrowler|Seekport|BLEXBot|SEOkicks|ZoominfoBot)/i.test(userAgent)) {
      return new NextResponse("Access restricted for automated scrapers", {
        status: 403,
        headers: PROBE_BLOCK_HEADERS,
      });
    }

    const isProtectedRoute = protectedRoutes.some((r) => matchRoute(path, r));
    const isAuthRoute = authRoutes.some((r) => matchRoute(path, r));

    // Lazy JWT session decrypt: only run cryptographic verification for protected or auth flows,
    // avoiding unnecessary CPU overhead on public paths
    let session = null;
    if (isProtectedRoute || isAuthRoute) {
      const sessionCookie = req.cookies.get("session")?.value;
      session = await decrypt(sessionCookie);
    }

    // If user is NOT authenticated and trying to access protected routes
    if (isProtectedRoute && !session?.userId) {
      if (matchRoute(path, "/admin")) {
        return NextResponse.redirect(new URL("/login/admin", req.nextUrl));
      }
      if (matchRoute(path, "/partner")) {
        return NextResponse.redirect(new URL("/login/partner", req.nextUrl));
      }
      return NextResponse.redirect(new URL("/login", req.nextUrl));
    }

    // If user IS authenticated, check role-based route permissions
    if (session?.userId) {
      // 1. Partners cannot access standard user routes (/dashboard or /profile)
      const isUserRoute = ["/dashboard", "/profile"].some((r) => matchRoute(path, r));
      if (isUserRoute && (session.role === "partner" || session.role === "partner_staff")) {
        return NextResponse.redirect(new URL("/partner/dashboard", req.nextUrl));
      }

      // Direct profile access to dashboard profile tab
      if (matchRoute(path, "/profile")) {
        return NextResponse.redirect(new URL("/dashboard?tab=profile", req.nextUrl));
      }

      // 2. Only partners and partner staff can access partner routes
      const isPartnerRoute = partnerRoutes.some((r) => matchRoute(path, r));
      if (isPartnerRoute && session.role !== "partner" && session.role !== "partner_staff") {
        if (session.role === "admin") {
          return NextResponse.redirect(new URL("/admin", req.nextUrl));
        }
        return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
      }

      // 3. Admin portal access check
      const isAdminRoute = adminRoutes.some((r) => matchRoute(path, r));
      if (isAdminRoute) {
        if (session.role !== "admin") {
          return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
        }

        // Granular sub-role access checks
        if (!canAccessAdminRoute(session.adminRole, path)) {
          // If shop_owner tries to access non-shop admin route, send to /admin/products
          if (session.adminRole === "shop_owner") {
            return NextResponse.redirect(new URL("/admin/products", req.nextUrl));
          }
          return NextResponse.redirect(new URL("/admin", req.nextUrl));
        }
      }

      // 4. Authenticated users should not see login/register pages
      if (isAuthRoute) {
        // Allow unauthenticated admins to see admin login
        if (matchRoute(path, "/login/admin")) {
          if (session.role === "admin") {
            const defaultAdminPath = session.adminRole === "shop_owner" ? "/admin/products" : "/admin";
            return NextResponse.redirect(new URL(defaultAdminPath, req.nextUrl));
          }
          return NextResponse.next();
        }
        if (matchRoute(path, "/login/partner")) {
          if (session.role === "partner" || session.role === "partner_staff") {
            return NextResponse.redirect(new URL("/partner/dashboard", req.nextUrl));
          }
          return NextResponse.next();
        }
        if (session.role === "admin") {
          const defaultAdminPath = session.adminRole === "shop_owner" ? "/admin/products" : "/admin";
          return NextResponse.redirect(new URL(defaultAdminPath, req.nextUrl));
        } else if (session.role === "partner" || session.role === "partner_staff") {
          return NextResponse.redirect(new URL("/partner/dashboard", req.nextUrl));
        } else {
          return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
        }
      }
    }

    return NextResponse.next();
  } catch (error) {
    logger.error("[PROXY_ERROR] Unhandled exception in proxy middleware:", error);
    // Fail-Closed: Never permit unauthenticated pass-through on protected routes or exploit probes
    try {
      const currentPath = path || req.nextUrl.pathname;
      if (matchRoute(currentPath, "/admin")) {
        return NextResponse.redirect(new URL("/login/admin", req.nextUrl));
      }
      if (matchRoute(currentPath, "/partner")) {
        return NextResponse.redirect(new URL("/login/partner", req.nextUrl));
      }
      if (protectedRoutes.some((r) => matchRoute(currentPath, r))) {
        return NextResponse.redirect(new URL("/login", req.nextUrl));
      }
      if (SCANNER_PROBE_REGEX.test(currentPath)) {
        return new NextResponse("Access Denied", {
          status: 403,
          headers: PROBE_BLOCK_HEADERS,
        });
      }
    } catch {
      return new NextResponse("Access Denied", { status: 403 });
    }
    return NextResponse.next();
  }
}

// Scope proxy strictly to protected panels, auth routes, and malicious scanner patterns.
// All public visitors (browsing /, /consultants, /partner-hospitals, /blog, /medicines, /emergency, /membership)
// bypass proxy entirely, serving 100% from Vercel Edge CDN with 0 Active CPU.
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/partner/:path*",
    "/profile/:path*",
    "/login/:path*",
    "/register/:path*",
    // Scanner, secret probing & common vulnerability exploit patterns
    "/(.*\\.env.*)",
    "/(.*\\.git.*)",
    "/(.*\\.azure.*)",
    "/(.*\\.aws.*)",
    "/(.*\\.vscode.*)",
    "/(.*htpasswd.*)",
    "/wp-admin/:path*",
    "/wp-includes/:path*",
    "/wp-content/:path*",
    "/wp-login.php",
    "/wp-json/:path*",
    "/xmlrpc/:path*",
    "/xmlrpc.php",
    "/cgi-bin/:path*",
    "/vendor/:path*",
    "/actuator/:path*",
    "/telescope/:path*",
    "/swagger/:path*",
    "/backup/:path*",
    "/(.*:9200.*)",
    "/(.*\\.php$)",
    "/(.*\\.sql$)",
    "/(.*\\.bak$)",
  ],
};
