import { NextRequest, NextResponse } from "next/server";
import { checkDbConnection } from "@/lib/prisma";
import { safeCompareSecret } from "@/lib/crypto";
import { getSessionUser } from "@/lib/session";
import { getRecentServerExceptions } from "@/lib/telemetry";

export const dynamic = "force-dynamic";

/**
 * Validates whether the caller is authorized to view deep diagnostic details.
 * Authorized if:
 * 1. Caller provides a valid secret token via Authorization or custom secret headers.
 * 2. Caller has an active super_admin session.
 */
async function isAuthorizedDiagnostics(request: NextRequest): Promise<boolean> {
  try {
    const session = await getSessionUser();
    if (session?.role === "admin" && session.adminRole === "super_admin") {
      return true;
    }
  } catch {
    // Ignore session reading errors during static health probes
  }

  const validSecret =
    process.env.HEALTH_CHECK_SECRET ||
    process.env.ADMIN_SECRET ||
    process.env.REVALIDATE_SECRET;

  if (!validSecret) return false;

  const authHeader = request.headers.get("authorization");
  let providedToken: string | null = null;

  if (authHeader) {
    providedToken = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : authHeader.trim();
  }

  if (!providedToken) {
    providedToken =
      request.headers.get("x-health-secret")?.trim() ||
      request.headers.get("x-admin-secret")?.trim() ||
      request.headers.get("x-api-key")?.trim() ||
      null;
  }

  return safeCompareSecret(providedToken, validSecret);
}

/**
 * Lightweight runtime health check.
 * Default unauthenticated response strictly outputs `{ ok: boolean }` to prevent
 * architectural fingerprinting and public reconnaissance.
 * Deep diagnostics (runtime, env configuration, DB latency) are restricted behind
 * admin secret authorization.
 */
export async function GET(request: NextRequest) {
  const hasDatabaseUrl = Boolean(process.env.DATABASE_URL || process.env.DIRECT_URL);
  const hasSessionSecret = Boolean(process.env.SESSION_SECRET);

  const db = hasDatabaseUrl
    ? await checkDbConnection()
    : { ok: false, latencyMs: 0, error: "DATABASE_URL is not configured" };

  const ok = hasDatabaseUrl && hasSessionSecret && db.ok;

  const responseHeaders = {
    "Cache-Control": "private, no-cache, no-store, max-age=0, must-revalidate",
    "CDN-Cache-Control": "no-store",
    "Cloudflare-CDN-Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow",
  };

  const isAuthorized = await isAuthorizedDiagnostics(request);

  if (!isAuthorized) {
    return NextResponse.json(
      { ok },
      {
        status: ok ? 200 : 503,
        headers: responseHeaders,
      }
    );
  }

  const hasGoogleOAuth = Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim()
  );

  return NextResponse.json(
    {
      ok,
      runtime: "nodejs",
      env: {
        hasDatabaseUrl,
        hasSessionSecret,
        hasGoogleOAuth,
      },
      db: {
        ok: db.ok,
        latencyMs: db.latencyMs,
        ...(db.ok ? {} : { error: "Database connectivity error" }),
      },
      telemetry: {
        recentExceptionsCount: getRecentServerExceptions().length,
        recentExceptions: getRecentServerExceptions().slice(-10),
      },
    },
    {
      status: ok ? 200 : 503,
      headers: responseHeaders,
    }
  );
}
