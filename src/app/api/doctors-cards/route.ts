import { NextResponse } from "next/server";
import { getDoctorsAction } from "@/app/actions/doctorActions";
import { toDoctorCardItem } from "@/lib/doctorFormat";
import { logger } from "@/lib/logger";

export const dynamic = "force-static";
export const revalidate = false;

/**
 * Static edge-cached doctor card manifest for client-side search, filtering, and pagination on /consultants.
 * Eliminates embedding 180KB+ of 250+ doctor card JSON inside the initial /consultants HTML and .rsc payloads.
 */
export async function GET() {
  try {
    const doctors = await getDoctorsAction();
    const doctorCards = doctors.map(toDoctorCardItem);

    return NextResponse.json(doctorCards, {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=31536000, stale-while-revalidate=31536000",
        "Vercel-CDN-Cache-Control": "public, s-maxage=31536000, stale-while-revalidate=31536000",
        "CDN-Cache-Control": "public, s-maxage=31536000, stale-while-revalidate=31536000",
        "Cloudflare-CDN-Cache-Control": "public, max-age=2592000, stale-while-revalidate=31536000",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch (error) {
    logger.error("[api/doctors-cards] Error generating doctor cards manifest:", error);
    return NextResponse.json([], { status: 500 });
  }
}
