import { NextRequest, NextResponse } from "next/server";
import { prisma, withDbRetry } from "@/lib/prisma";
import { callLogSchema } from "@/lib/validations/callTracking";
import { getSessionUser } from "@/lib/session";
import { checkRateLimit } from "@/lib/rateLimit";
import { logger } from "@/lib/logger";

export const runtime = "nodejs";

const CALL_TRACK_LIMIT = 20; // Max 20 call tracking events per 10 minutes per IP
const CALL_TRACK_WINDOW_MS = 10 * 60 * 1000;

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      request.headers.get("cf-connecting-ip") ||
      "127.0.0.1";

    const rateLimit = checkRateLimit(
      `track:call:${ip}`,
      CALL_TRACK_LIMIT,
      CALL_TRACK_WINDOW_MS
    );

    if (!rateLimit.success) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    let payload: unknown;

    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      payload = await request.json();
    } else {
      const rawText = await request.text();
      if (rawText.length > 8192) {
        return NextResponse.json({ success: false, error: "Payload too large" }, { status: 413 });
      }
      try {
        payload = JSON.parse(rawText);
      } catch {
        payload = null;
      }
    }

    if (!payload || typeof payload !== "object") {
      return NextResponse.json({ success: false, error: "Invalid payload format" }, { status: 400 });
    }

    const validation = callLogSchema.safeParse(payload);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.format() },
        { status: 422 }
      );
    }

    const data = validation.data;
    const userAgent = request.headers.get("user-agent") || null;

    // Detect if caller is a registered Health Club member via verified server session ONLY.
    // Never trust client-supplied data.memberId in the JSON body to prevent member ID enumeration/spoofing.
    const session = await getSessionUser();
    let isMember = false;
    let memberId: string | null = null;
    let memberName: string | null = null;
    let memberPhone: string | null = null;
    let memberTier: string | null = null;

    if (session && session.userId && session.role === "user") {
      try {
        const member = await withDbRetry(() =>
          prisma.member.findUnique({
            where: { id: session.userId },
            select: { id: true, name: true, phone: true, tier: true },
          })
        );
        if (member) {
          isMember = true;
          memberId = member.id;
          memberName = member.name;
          memberPhone = member.phone;
          memberTier = member.tier || "free";
        }
      } catch (err) {
        logger.warn("[CALL_TRACKING_API] Failed to fetch caller member details:", err);
      }
    }

    await withDbRetry(() =>
      prisma.callLog.create({
        data: {
          entityType: data.entityType,
          entityId: data.entityId || null,
          entityName: data.entityName,
          entitySlug: data.entitySlug || null,
          phoneNumber: data.phoneNumber,
          phoneType: data.phoneType || "serial",
          sourcePage: data.sourcePage || null,
          sourceComponent: data.sourceComponent || null,
          callerIp: ip ? ip.slice(0, 45) : null,
          userAgent: userAgent ? userAgent.slice(0, 255) : null,
          isMember,
          memberId,
          memberName,
          memberPhone,
          memberTier,
        },
      })
    );

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    logger.error("[CALL_TRACKING_API] Error recording call log:", error);
    return NextResponse.json({ success: false, error: "Internal error" }, { status: 500 });
  }
}
