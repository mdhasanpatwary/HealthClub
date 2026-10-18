import { NextResponse } from "next/server";
import { generateLlmsFullTxt } from "@/lib/seo/llmsGenerator";
import { logger } from "@/lib/logger";

export const dynamic = "force-static"; // Pre-rendered static route (zero ISR writes)
export const revalidate = false;

export async function GET() {
  try {
    const markdown = await generateLlmsFullTxt();
    return new NextResponse(markdown, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400",
        "CDN-Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400",
        "Cloudflare-CDN-Cache-Control": "public, max-age=31536000, stale-while-revalidate=86400",
        "X-Robots-Tag": "index, follow",
      },
    });
  } catch (error) {
    logger.error("[LLMS] Error generating /llms-full.txt:", error);
    return new NextResponse("# Health Club Feni\nFull knowledge base temporarily unavailable.", {
      status: 500,
      headers: { "Content-Type": "text/markdown; charset=utf-8" },
    });
  }
}
