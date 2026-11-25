import { NextResponse } from "next/server";
import { checkDbConnection } from "@/lib/prisma";

export const dynamic = "force-dynamic";

/**
 * Lightweight runtime health & configuration check.
 * Exposes only boolean configuration flags and DB ping latency (never secret values).
 */
export async function GET() {
  const hasDatabaseUrl = Boolean(process.env.DATABASE_URL || process.env.DIRECT_URL);
  const hasSessionSecret = Boolean(process.env.SESSION_SECRET);
  const hasGoogleOAuth = Boolean(
    process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim()
  );

  const isCloudflareWorker =
    (typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers") ||
    typeof (globalThis as { WebSocketPair?: unknown }).WebSocketPair !== "undefined";

  const db = hasDatabaseUrl
    ? await checkDbConnection()
    : { ok: false, latencyMs: 0, error: "DATABASE_URL is not configured" };

  const ok = hasDatabaseUrl && hasSessionSecret && db.ok;

  return NextResponse.json(
    {
      ok,
      runtime: isCloudflareWorker ? "cloudflare-worker" : "nodejs",
      env: {
        hasDatabaseUrl,
        hasSessionSecret,
        hasGoogleOAuth,
      },
      db: {
        ok: db.ok,
        latencyMs: db.latencyMs,
        ...(db.host ? { host: db.host } : {}),
        ...(db.ok ? {} : { error: db.error }),
      },
    },
    {
      status: ok ? 200 : 503,
      headers: {
        "Cache-Control": "private, no-cache, no-store, max-age=0, must-revalidate",
        "CDN-Cache-Control": "no-store",
        "Cloudflare-CDN-Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    }
  );
}
