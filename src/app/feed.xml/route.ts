import { NextResponse } from "next/server";
import { generateRssFeedXml } from "@/lib/seo/rssGenerator";
import { logger } from "@/lib/logger";

export const dynamic = "force-static"; // Pre-rendered static route (0 ISR writes)
export const revalidate = false;

export async function GET() {
  try {
    const rssXml = await generateRssFeedXml();
    return new NextResponse(rssXml, {
      status: 200,
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
        "CDN-Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
        "Cloudflare-CDN-Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
        "X-Robots-Tag": "index, follow",
      },
    });
  } catch (error) {
    logger.error("[RSS] Error generating /feed.xml:", error);
    return new NextResponse(
      '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Health Club</title><description>Feed temporarily unavailable</description></channel></rss>',
      {
        status: 500,
        headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
      }
    );
  }
}
