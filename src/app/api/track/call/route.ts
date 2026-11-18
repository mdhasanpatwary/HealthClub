import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { callLogSchema } from "@/lib/validations/callTracking";
import { logger } from "@/lib/logger";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    let payload: unknown;

    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      payload = await request.json();
    } else {
      const rawText = await request.text();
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
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      null;
    const userAgent = request.headers.get("user-agent") || null;

    await prisma.callLog.create({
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
      },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    logger.warn("[CALL_TRACKING_API] Error recording call log:", error);
    return NextResponse.json({ success: false, error: "Internal error" }, { status: 500 });
  }
}
