import { NextRequest, NextResponse } from "next/server";
import { decrypt } from "@/lib/session";
import { canAccessAdminRoute } from "@/lib/permissions";
import { logger } from "@/lib/logger";
import {
  resolveCanonicalDoctorSlug,
  resolveCanonicalDepartmentSlug,
} from "@/data/doctorSlugAliases";
import { resolveCanonicalPartnerSlug } from "@/data/partnerSlugAliases";

const protectedRoutes = ["/dashboard", "/admin", "/profile", "/partner"];
const adminRoutes = ["/admin"];
const partnerRoutes = ["/partner"];
const authRoutes = ["/login", "/register"];

const matchRoute = (path: string, route: string) => {
  return path === route || path.startsWith(route + "/");
};

// Fast regex identifying scanner probes, sensitive environment files, and common exploit paths
const SCANNER_PROBE_REGEX =
  /(^\/(\.env|\.git|\.azure|\.aws|\.vscode|wp-admin|wp-includes|wp-content|wp-login\.php|backup|\.?htpasswd|\.htaccess|phpmyadmin|adminer))|(\.(env|git|bak|sql|config|credentials|asp|aspx|jsp|php|cgi)$)|(:9200)/i;

const PROBE_BLOCK_HEADERS = {
  "Content-Type": "text/plain",
  "Cache-Control": "public, max-age=604800, s-maxage=604800, immutable",
  "CDN-Cache-Control": "public, max-age=604800, s-maxage=604800, immutable",
  "Cloudflare-CDN-Cache-Control": "public, max-age=604800, s-maxage=604800, immutable",
};

/**
 * Fast detection of malformed paths, file extensions, or injection characters
 * that would otherwise fall through to Next.js App Router dynamic rendering and cause durable ISR writes on 404.
 */
function isMalformedSlug(slug: string): boolean {
  return (
    slug.includes(".") ||
    slug.includes(";") ||
    slug.includes(":") ||
    slug.includes("<") ||
    slug.includes(">") ||
    slug.includes('"') ||
    slug.includes("'") ||
    slug.includes("\\")
  );
}

export async function proxy(req: NextRequest) {
  try {
    const path = req.nextUrl.pathname;

    // Fast-drop scanner, exploit probing & vulnerability scans with edge-cached 403 response
    if (SCANNER_PROBE_REGEX.test(path)) {
      return new NextResponse("Access Denied", {
        status: 403,
        headers: PROBE_BLOCK_HEADERS,
      });
    }

    // Fast-path 301 permanent redirect for partner hospital URL deduplication & aliases (shields App Router & ISR)
    if (path.startsWith("/partner-hospitals/")) {
      // Pure SSG category pages bypass slug resolver directly with 0 CPU
      if (path.startsWith("/partner-hospitals/category/")) {
        return NextResponse.next();
      }

      const subPath = path.slice("/partner-hospitals/".length);

      // Fast-drop malformed file extensions, traversal or probe patterns
      if (isMalformedSlug(subPath)) {
        return new NextResponse("Not Found", { status: 404, headers: PROBE_BLOCK_HEADERS });
      }

      if (subPath === "city-pharma-mart") {
        const redirectUrl = new URL("/partner-hospitals", req.nextUrl);
        redirectUrl.search = req.nextUrl.search;
        return NextResponse.redirect(redirectUrl, 301);
      }

      if (subPath === "feni-sadar-hospital" || subPath === "feni-sadar-hospital-guide") {
        const redirectUrl = new URL("/blog/feni-sadar-hospital-guide", req.nextUrl);
        redirectUrl.search = req.nextUrl.search;
        return NextResponse.redirect(redirectUrl, 301);
      }

      if (subPath.startsWith("blog/")) {
        const redirectUrl = new URL(`/${subPath}`, req.nextUrl);
        redirectUrl.search = req.nextUrl.search;
        return NextResponse.redirect(redirectUrl, 301);
      }

      if (subPath && !subPath.includes("/")) {
        const canonicalPartner = resolveCanonicalPartnerSlug(subPath);
        if (canonicalPartner) {
          const redirectUrl = new URL(
            `/partner-hospitals/${encodeURIComponent(canonicalPartner)}`,
            req.nextUrl
          );
          redirectUrl.search = req.nextUrl.search;
          return NextResponse.redirect(redirectUrl, 301);
        }
      }

      return NextResponse.next();
    }

    // Fast-path 301 permanent redirect for doctor profile & department URL deduplication (TODO-348)
    if (path.startsWith("/consultants/")) {
      // Pure SSG landing pages bypass slug resolver directly with 0 CPU
      if (path.startsWith("/consultants/location/")) {
        return NextResponse.next();
      }

      const subPath = path.slice("/consultants/".length);

      // Fast-drop malformed file extensions, traversal or probe patterns
      if (isMalformedSlug(subPath)) {
        return new NextResponse("Not Found", { status: 404, headers: PROBE_BLOCK_HEADERS });
      }

      // Handle department aliases & Bengali-encoded department slugs
      if (subPath.startsWith("department/") || subPath === "department") {
        if (subPath === "department" || subPath === "department/") {
          const redirectUrl = new URL("/consultants", req.nextUrl);
          redirectUrl.search = req.nextUrl.search;
          return NextResponse.redirect(redirectUrl, 301);
        }
        const deptSegment = subPath.replace(/^department\//, "").replace(/\/.*$/, "");
        const canonicalDept = resolveCanonicalDepartmentSlug(deptSegment);
        if (canonicalDept) {
          const redirectUrl = new URL(
            `/consultants/department/${encodeURIComponent(canonicalDept)}`,
            req.nextUrl
          );
          redirectUrl.search = req.nextUrl.search;
          return NextResponse.redirect(redirectUrl, 301);
        }
        return NextResponse.next();
      }

      // Handle doctor slug aliases & Bengali-encoded doctor slugs
      if (subPath && !subPath.includes("/")) {
        const canonicalDoctor = resolveCanonicalDoctorSlug(subPath);
        if (canonicalDoctor) {
          const redirectUrl = new URL(
            `/consultants/${encodeURIComponent(canonicalDoctor)}`,
            req.nextUrl
          );
          redirectUrl.search = req.nextUrl.search;
          return NextResponse.redirect(redirectUrl, 301);
        }
      }

      // Clean canonical consultant URL: serve directly with 0 auth/JWT CPU overhead
      return NextResponse.next();
    }

    // Fast-drop malformed blog slugs to prevent 404 ISR writes & 301 alias redirect (TODO-378)
    if (path.startsWith("/blog/")) {
      const subPath = path.slice("/blog/".length);
      if (isMalformedSlug(subPath)) {
        return new NextResponse("Not Found", { status: 404, headers: PROBE_BLOCK_HEADERS });
      }

      const BLOG_ALIASES: Record<string, string> = {
        "diabetes-diet-chart": "diabetes-diet-chart-bangladesh-guide",
        "fatty-liver-diet-chart": "fatty-liver-grade-1-2-diet-guide",
        "uric-acid-diet-chart": "uric-acid-symptoms-diet-chart-guide",
        "dengue-prevention-platelet": "dengue-and-typhoid-test-cost-management-guide-feni",
        "dengue-care-guide": "dengue-and-typhoid-test-cost-management-guide-feni",
        "dengue-platelet-guide": "dengue-and-typhoid-test-cost-management-guide-feni",
        "cbc-report-guide": "feni-blood-test-cbc-cost-guide",
        "creatinine-kidney-report-guide": "feni-kidney-creatinine-urea-test-guide",
        "lipid-profile-cholesterol-guide": "feni-lipid-profile-cholesterol-test-guide",
        "sgpt-liver-report-guide": "feni-liver-function-sgpt-test-guide",
        "urine-report-guide": "feni-urine-re-culture-test-guide",
        "chauddagram-patient-referral-guide": "chauddagram-patient-guide",
        "senbag-patient-referral-guide": "senbag-patient-guide",
        "companiganj-basurhat-patient-guide": "companiganj-patient-guide",
        "basurhat-patient-guide": "companiganj-patient-guide",
      };

      if (BLOG_ALIASES[subPath]) {
        const redirectUrl = new URL(`/blog/${BLOG_ALIASES[subPath]}`, req.nextUrl);
        redirectUrl.search = req.nextUrl.search;
        return NextResponse.redirect(redirectUrl, 301);
      }

      return NextResponse.next();
    }

    // Fast-drop malformed medicine slugs & 301 brand aliases (TODO-380)
    if (path.startsWith("/medicines/")) {
      const subPath = path.slice("/medicines/".length);
      if (isMalformedSlug(subPath)) {
        return new NextResponse("Not Found", { status: 404, headers: PROBE_BLOCK_HEADERS });
      }

      const MEDICINE_ALIASES: Record<string, string> = {
        napa: "paracetamol",
        ace: "paracetamol",
        fast: "paracetamol",
        seclo: "omeprazole-esomeprazole",
        sergel: "omeprazole-esomeprazole",
        pantonix: "omeprazole-esomeprazole",
        maxpro: "omeprazole-esomeprazole",
        monas: "montelukast",
        montene: "montelukast",
        ors: "ors-saline",
        saline: "ors-saline",
        fexo: "fexofenadine-bilastine",
        bilastin: "fexofenadine-bilastine",
        zimax: "azithromycin",
        filmet: "metronidazole",
        amodis: "metronidazole",
        flamyd: "metronidazole",
        ciprocin: "ciprofloxacin",
        neofloxin: "ciprofloxacin",
        cipro: "ciprofloxacin",
        "cef-3": "cefixime",
        denvar: "cefixime",
        triocim: "cefixime",
        comet: "metformin",
        gluconor: "metformin",
        amlocal: "amlodipine-losartan",
        camlodin: "amlodipine-losartan",
        osartil: "amlodipine-losartan",
        ventolin: "salbutamol-inhaler",
        sultolin: "salbutamol-inhaler",
        bexitrol: "salbutamol-inhaler",
        inhaler: "salbutamol-inhaler",
        entacyd: "antacid-plus",
        marlox: "antacid-plus",
        antacid: "antacid-plus",
        coralcal: "calcium-vitamin-d3",
        calbo: "calcium-vitamin-d3",
        "d-rise": "calcium-vitamin-d3",
      };

      if (MEDICINE_ALIASES[subPath]) {
        const redirectUrl = new URL(`/medicines/${MEDICINE_ALIASES[subPath]}`, req.nextUrl);
        redirectUrl.search = req.nextUrl.search;
        return NextResponse.redirect(redirectUrl, 301);
      }

      return NextResponse.next();
    }

    // Reject aggressive, non-search scraping bots to preserve Vercel Active CPU quota
    const userAgent = req.headers.get("user-agent") || "";
    if (/(Bytespider|MJ12bot|DotBot|SemrushBot|AhrefsBot)/i.test(userAgent)) {
      return new NextResponse("Access restricted for automated scrapers", { status: 403 });
    }

    // Read session cookie directly (no DB call — optimistic JWT decrypt)
    const sessionCookie = req.cookies.get("session")?.value;
    const session = await decrypt(sessionCookie);

    // If user is NOT authenticated and trying to access protected routes
    const isProtectedRoute = protectedRoutes.some((r) => matchRoute(path, r));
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

      // 2. Only partners and partner staff can access partner routes
      const isPartnerRoute = partnerRoutes.some((r) => matchRoute(path, r));
      if (isPartnerRoute && session.role !== "partner" && session.role !== "partner_staff") {
        if (session.role === "admin") {
          return NextResponse.redirect(new URL("/admin", req.nextUrl));
        }
        return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
      }

      // 3. Only admins can access admin routes
      const isAdminRoute = adminRoutes.some((r) => matchRoute(path, r));
      if (isAdminRoute) {
        if (session.role !== "admin") {
          if (session.role === "partner" || session.role === "partner_staff") {
            return NextResponse.redirect(new URL("/partner/dashboard", req.nextUrl));
          }
          return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
        }

        // Check granular RBAC permissions for admin sub-routes
        const adminRole = session.adminRole || "super_admin";
        if (!canAccessAdminRoute(adminRole, path)) {
          const fallbackPath = adminRole === "shop_owner" ? "/admin/products" : "/admin";
          return NextResponse.redirect(new URL(fallbackPath, req.nextUrl));
        }
      }

      // 4. Authenticated users trying to access login/register routes → redirect to dashboards
      const isAuthRoute = authRoutes.some((r) => matchRoute(path, r));
      if (isAuthRoute) {
        if (
          path === "/login/admin" ||
          path === "/login/partner" ||
          path === "/register/payment" ||
          path.startsWith("/register/payment/") ||
          path === "/register/verify-email" ||
          path.startsWith("/register/verify-email/")
        ) {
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
    return NextResponse.next();
  }
}

// Scope proxy strictly to protected panels and auth routes.
// Public visitors (browsing /, /consultants, /partner-hospitals, /blog, /emergency, /membership)
// bypass proxy entirely, serving 100% from Vercel Edge CDN with 0 Active CPU.
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/partner/:path*",
    "/profile/:path*",
    "/login/:path*",
    "/register/:path*",
    "/consultants/:path*",
    "/partner-hospitals/:path*",
    "/blog/:path*",
    "/medicines/:path*",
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
    "/backup/:path*",
    "/(.*:9200.*)",
    "/(.*\\.php$)",
    "/(.*\\.sql$)",
    "/(.*\\.bak$)",
  ],
};
