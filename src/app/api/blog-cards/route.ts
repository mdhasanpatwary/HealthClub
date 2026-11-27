import { NextResponse } from "next/server";
import { getAllBlogPostCardsAction } from "@/app/actions/blogAdminActions";
import { normalizeBengaliQuery } from "@/components/ui/doctors/doctorDirectoryUtils";
import { logger } from "@/lib/logger";

export const dynamic = "force-static";
export const revalidate = false;

/**
 * Static edge-cached blog card manifest for client-side search, filtering, and pagination on /blog.
 * Eliminates embedding 550KB+ of 275+ blog card JSON inside the /blog HTML and .rsc payloads.
 * Includes precomputed normalized search tokens to minimize client main-thread CPU during user keystrokes.
 */
export async function GET() {
  try {
    const cards = await getAllBlogPostCardsAction();
    const leanCards = cards.map((p) => {
      const rawSearch = `${p.titleBn} ${p.titleEn || ""} ${p.categoryNameBn || ""} ${p.category || ""}`;
      return {
        slug: p.slug,
        titleBn: p.titleBn,
        titleEn: p.titleEn,
        excerptBn: p.excerptBn.length > 100 ? `${p.excerptBn.slice(0, 97)}...` : p.excerptBn,
        excerptEn: "",
        category: p.category,
        categoryNameBn: p.categoryNameBn,
        categoryNameEn: "",
        readTimeBn: p.readTimeBn,
        readTimeEn: "",
        publishedDate: p.publishedDate,
        coverImage: p.coverImage,
        coverImageAlt: p.coverImageAlt === p.titleBn ? "" : p.coverImageAlt,
        author: {
          nameBn: p.author.nameBn,
          nameEn: "",
        },
        searchIndex: normalizeBengaliQuery(rawSearch),
        ...(p.hospitalCount ? { hospitalCount: p.hospitalCount } : {}),
        ...(p.facilityCount ? { facilityCount: p.facilityCount } : {}),
        ...(p.facilityLabelBn ? { facilityLabelBn: p.facilityLabelBn } : {}),
      };
    });

    return NextResponse.json(leanCards, {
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
    logger.error("[api/blog-cards] Error generating blog cards manifest:", error);
    return NextResponse.json([], { status: 500 });
  }
}
