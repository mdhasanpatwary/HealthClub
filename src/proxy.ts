import { NextRequest, NextResponse } from "next/server";
import { decrypt } from "@/lib/session";
import { canAccessAdminRoute } from "@/lib/permissions";
import { logger } from "@/lib/logger";
import {
  resolveCanonicalDoctorSlug,
  resolveCanonicalDepartmentSlug,
} from "@/data/doctorSlugAliases";
import { resolveCanonicalPartnerSlug } from "@/data/partnerSlugAliases";
import { resolveCanonicalMedicineSlug } from "@/data/medicineSlugAliases";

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

    // Fast-path 301 permanent redirect for diagnostic directory aliases to /tests hub (TODO-393)
    if (
      path === "/diagnostics" ||
      path.startsWith("/diagnostics/") ||
      path === "/diagnostic-tests" ||
      path === "/diagnostic-test"
    ) {
      const redirectUrl = new URL("/tests", req.nextUrl);
      redirectUrl.search = req.nextUrl.search;
      return NextResponse.redirect(redirectUrl, 301);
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
        "ct-scan-mri-price-feni": "feni-ct-scan-and-mri-test-price-guide",
        "ultrasonography-cost-feni": "pregnancy-ultrasonography-4d-anomaly-scan-in-feni",
        "thyroid-test-cost-feni": "feni-thyroid-tsh-test-cost-guide",
        "xray-cost-feni": "feni-x-ray-digital-dr-cost-guide",
        "full-body-checkup-feni": "full-body-health-checkup-packages-in-feni",
        "chauddagram-patient-referral-guide": "chauddagram-patient-guide",
        "senbag-patient-referral-guide": "senbag-patient-guide",
        "companiganj-basurhat-patient-guide": "companiganj-patient-guide",
        "basurhat-patient-guide": "companiganj-patient-guide",
        "chest-pain-heart-attack-or-gastric": "chest-pain-palpitation-cardiologist-or-medicine-guide",
        "chest-pain-specialist-doctor-in-feni": "chest-pain-palpitation-cardiologist-or-medicine-guide",
        "buke-batha-doctor-feni": "chest-pain-palpitation-cardiologist-or-medicine-guide",
        "back-pain-orthopedic-or-neurosurgeon": "back-pain-sciatica-orthopedic-or-neurosurgeon-guide",
        "komor-batha-doctor-feni": "back-pain-sciatica-orthopedic-or-neurosurgeon-guide",
        "disc-prolapse-sciatica-treatment-feni": "back-pain-sciatica-orthopedic-or-neurosurgeon-guide",
        "stomach-pain-gastro-or-surgeon": "stomach-pain-acidity-gastroenterologist-or-surgeon-guide",
        "pet-batha-doctor-feni": "stomach-pain-acidity-gastroenterologist-or-surgeon-guide",
        "gallstone-appendix-gastric-pain-guide": "stomach-pain-acidity-gastroenterologist-or-surgeon-guide",
        "piles-bleeding-colorectal-surgeon-guide": "piles-fissure-bleeding-colorectal-surgeon-laser-guide",
        "piles-fissure-doctor-feni": "piles-fissure-bleeding-colorectal-surgeon-laser-guide",
        "payupothe-rokto-doctor-feni": "piles-fissure-bleeding-colorectal-surgeon-laser-guide",
        "hair-fall-skin-doctor-feni": "hair-fall-dandruff-skin-dermatologist-guide",
        "chul-pora-chormorog-doctor-feni": "hair-fall-dandruff-skin-dermatologist-guide",
        "dermatologist-in-feni-guide": "hair-fall-dandruff-skin-dermatologist-guide",
        "child-cough-cold-pediatrician-guide": "child-frequent-cough-breathing-pediatrician-guide",
        "bachar-shashkoshto-shishu-doctor-feni": "child-frequent-cough-breathing-pediatrician-guide",
        "pediatric-pulmonologist-feni": "child-frequent-cough-breathing-pediatrician-guide",
        "feni-friday-doctors": "feni-friday-weekend-doctor-chamber-serial-guide",
        "friday-doctor-in-feni": "feni-friday-weekend-doctor-chamber-serial-guide",
        "friday-chamber-feni": "feni-friday-weekend-doctor-chamber-serial-guide",
        "feni-friday-doctor-list": "feni-friday-weekend-doctor-chamber-serial-guide",
        "feni-weekend-doctor-chambers": "feni-friday-weekend-doctor-chamber-serial-guide",
        "shukrobar-feni-doctor": "feni-friday-weekend-doctor-chamber-serial-guide",
        "shukrobar-doctor-feni": "feni-friday-weekend-doctor-chamber-serial-guide",
        "feni-emergency-guide": "feni-emergency-services-guide",
        "feni-emergency-hotline": "feni-emergency-services-guide",
        "feni-emergency-diagnostic": "feni-emergency-services-guide",
        "feni-24-hour-pharmacy": "24-hour-pharmacy-in-feni",
        "24-hours-pharmacy-in-feni": "24-hour-pharmacy-in-feni",
        "pregnancy-trimester-care": "pregnancy-trimester-care-guide",
        "gorvokalin-trimester-care": "pregnancy-trimester-care-guide",
        "trimester-care-in-feni": "pregnancy-trimester-care-guide",
        "pregnancy-week-by-week": "pregnancy-week-by-week-development-guide",
        "gorvokalin-shoptaho-britto": "pregnancy-week-by-week-development-guide",
        "fetal-development-week-by-week": "pregnancy-week-by-week-development-guide",
        "feni-surgery-guide": "feni-surgery-operation-cost-and-preparation-guide",
        "feni-operation-cost": "feni-surgery-operation-cost-and-preparation-guide",
        "operation-cost-in-feni": "feni-surgery-operation-cost-and-preparation-guide",
        "surgery-cost-feni": "feni-surgery-operation-cost-and-preparation-guide",
        "feni-surgery-packages": "feni-surgery-operation-cost-and-preparation-guide",
        "feni-surgery-preparation-guide": "feni-surgery-operation-cost-and-preparation-guide",
        "feni-te-kotai-normal-delivery-hoi": "where-to-do-normal-delivery-in-feni-hospitals-guide",
        "feni-normal-delivery-hospitals": "where-to-do-normal-delivery-in-feni-hospitals-guide",
        "where-normal-delivery-in-feni": "where-to-do-normal-delivery-in-feni-hospitals-guide",
        "feni-normal-delivery-centers": "where-to-do-normal-delivery-in-feni-hospitals-guide",
        "feni-maternity-hospitals": "where-to-do-normal-delivery-in-feni-hospitals-guide",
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

      const canonicalMedicine = resolveCanonicalMedicineSlug(subPath);
      if (canonicalMedicine) {
        const redirectUrl = new URL(`/medicines/${canonicalMedicine}`, req.nextUrl);
        redirectUrl.search = req.nextUrl.search;
        return NextResponse.redirect(redirectUrl, 301);
      }

      return NextResponse.next();
    }

    // Fast-drop malformed shop product slugs (probe protection for dynamic rendering)
    if (path.startsWith("/shop/")) {
      const subPath = path.slice("/shop/".length);
      if (isMalformedSlug(subPath)) {
        return new NextResponse("Not Found", { status: 404, headers: PROBE_BLOCK_HEADERS });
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
          path.startsWith("/register/payment/")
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
    "/shop/:path*",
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
