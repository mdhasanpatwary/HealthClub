import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { safeCompareSecret } from "@/lib/crypto";
import { logger } from "@/lib/logger";

export const runtime = "nodejs";

/**
 * Extracts authentication secret from request headers.
 * Strictly enforces "Authorization: Bearer <token>" or "x-revalidate-token" / "x-api-key"
 * to keep credentials completely out of web server, reverse proxy, and CDN access logs.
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

  return null;
}

interface RevalidateParams {
  path?: string | null;
  tag?: string | null;
  type?: "page" | "layout" | null;
}

async function handleRevalidation(request: NextRequest, params: RevalidateParams) {
  const providedSecret = extractProvidedSecret(request);
  // Dedicated secret required — fail closed if REVALIDATE_SECRET is missing (never fall back to SESSION_SECRET)
  const validSecret = process.env.REVALIDATE_SECRET;

  if (!validSecret || !safeCompareSecret(providedSecret, validSecret)) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  const { path, tag, type } = params;

  // Strict safeguard: never permit layout invalidation at the root level ("/") to prevent full-site ISR cache wipe
  if ((path === "/" || path === "") && type === "layout") {
    logger.warn("[api/revalidate] Blocked prohibited root layout invalidation attempt");
    return NextResponse.json(
      { message: "Root layout invalidation is strictly forbidden to protect ISR cache limits" },
      { status: 400 }
    );
  }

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
