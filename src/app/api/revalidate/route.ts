import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { safeCompareSecret } from "@/lib/crypto";
import { logger } from "@/lib/logger";

export const runtime = "nodejs";

/**
 * Extracts authentication secret from request headers or fallback query parameter.
 * Prefers "Authorization: Bearer <token>" to keep credentials out of web server,
 * reverse proxy, and CDN access logs.
 */
function extractProvidedSecret(request: NextRequest): string | null {
  // 1. Primary: Authorization Bearer header
  const authHeader = request.headers.get("authorization");
  if (authHeader) {
    if (authHeader.startsWith("Bearer ")) {
      return authHeader.slice(7).trim();
    }
    return authHeader.trim();
  }

  // 2. Custom header fallback
  const customHeader = request.headers.get("x-revalidate-token") || request.headers.get("x-api-key");
  if (customHeader) {
    return customHeader.trim();
  }

  // 3. Query parameter fallback for legacy backwards compatibility
  const { searchParams } = new URL(request.url);
  const querySecret = searchParams.get("secret");
  if (querySecret) {
    return querySecret.trim();
  }

  return null;
}

interface RevalidateParams {
  path?: string | null;
  tag?: string | null;
  type?: "page" | "layout" | null;
}

async function handleRevalidation(request: NextRequest, params: RevalidateParams) {
  const providedSecret = extractProvidedSecret(request);
  const validSecret = process.env.REVALIDATE_SECRET || process.env.SESSION_SECRET;

  // Constant-time timing-safe comparison to prevent secret enumeration and timing attacks
  if (!validSecret || !safeCompareSecret(providedSecret, validSecret)) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  const { path, tag, type } = params;
  const results: Record<string, boolean> = {};

  if (tag) {
    revalidateTag(tag, "max");
    results[`tag:${tag}`] = true;
  }

  if (path) {
    if (type) {
      revalidatePath(path, type);
    } else {
      revalidatePath(path);
    }
    results[`path:${path}`] = true;
  }

  if (!path && !tag) {
    // Default safe refresh for top listing tags only (never wildcard slug routes)
    revalidateTag("partners", "max");
    revalidateTag("doctors", "max");
    revalidateTag("shop-products", "max");
    revalidatePath("/partner-hospitals");
    revalidatePath("/consultants");
    revalidatePath("/api/doctors-cards");
    revalidatePath("/shop");
    results["default_purge"] = true;
  }

  logger.info("[api/revalidate] Revalidation triggered successfully", { results });

  return NextResponse.json({
    revalidated: true,
    now: Date.now(),
    results,
  });
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path");
  const tag = searchParams.get("tag");
  const type = searchParams.get("type") as "page" | "layout" | null;

  return handleRevalidation(request, { path, tag, type });
}

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const body = await request.json().catch(() => ({}));
  const path = (body.path as string | undefined) || searchParams.get("path");
  const tag = (body.tag as string | undefined) || searchParams.get("tag");
  const type = ((body.type as string | undefined) || searchParams.get("type")) as "page" | "layout" | null;

  return handleRevalidation(request, { path, tag, type });
}
