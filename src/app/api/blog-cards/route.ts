import { NextResponse } from "next/server";
import { getBlogCardsSearchManifestAction } from "@/app/actions/blogAdminActions";
import { normalizeBilingualText } from "@/lib/search/bilingualSearchMatcher";
import { transliterateBengaliToEnglish } from "@/lib/transliteration";
import { logger } from "@/lib/logger";

export const dynamic = "force-static";
export const revalidate = false;

/**
 * Builds a compact, deduplicated search index string combining bilingual titles,
 * excerpts, slug tokens, tags, metaKeywords, category labels, and transliterated Latin tokens.
 */
function buildCompactBlogSearchIndex(p: {
  slug: string;
  titleBn: string;
  titleEn: string;
  excerptBn: string;
  excerptEn: string;
  category: string;
  categoryNameBn: string;
  categoryNameEn: string;
  tags?: string[];
  metaKeywords?: string[];
}): string {
  // Exclude tokens already sent in titleBn / titleEn / slug / categoryNameBn / category to keep manifest ultra-lean
  const alreadySentRaw = normalizeBilingualText(
    `${p.titleBn} ${p.titleEn} ${p.slug.replace(/-/g, " ")} ${p.categoryNameBn} ${p.category}`
  );
  const alreadySentSet = new Set(alreadySentRaw.split(/\s+/).filter(Boolean));

  const snippetBn = p.excerptBn.length > 120 ? p.excerptBn.slice(0, 120) : p.excerptBn;
  const snippetEn = p.excerptEn.length > 160 ? p.excerptEn.slice(0, 160) : p.excerptEn;
  const kwString = [...(p.tags || []).slice(0, 10), ...(p.metaKeywords || []).slice(0, 12)].join(" ");

  const extraNorm = normalizeBilingualText(
    `${p.categoryNameEn} ${snippetEn} ${snippetBn} ${kwString}`
  );
  const transliterated = normalizeBilingualText(
    transliterateBengaliToEnglish(`${p.titleBn} ${p.categoryNameBn} ${kwString}`)
  );

  const seen = new Set<string>(alreadySentSet);
  const derivedTokens: string[] = [];
  for (const token of `${alreadySentRaw} ${extraNorm} ${transliterated}`.split(/\s+/)) {
    const clean = token.trim();
    if (!clean || clean.length < 2 || seen.has(clean)) continue;
    seen.add(clean);
    derivedTokens.push(clean);
    if (derivedTokens.length >= 45) break;
  }

  return `${alreadySentRaw} ${derivedTokens.join(" ")}`.trim();
}

/**
 * Static edge-cached blog card manifest for client-side search, filtering, and pagination on /blog.
 * Eliminates embedding 550KB+ of blog card JSON inside the /blog HTML and .rsc payloads.
 * Includes compact precomputed normalized + Banglish search tokens from titleBn, titleEn, excerptEn, tags & metaKeywords.
 */
export async function GET() {
  try {
    const cards = await getBlogCardsSearchManifestAction();
    const leanCards = cards.map((p) => {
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
        searchIndex: buildCompactBlogSearchIndex(p),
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
