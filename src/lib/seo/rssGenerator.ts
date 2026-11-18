import { getAllBlogPostCardsAction } from "@/app/actions/blogAdminActions";
import { SITE_URL } from "@/lib/siteConfig";
import { parseArticleDate, STATIC_FALLBACK_DATE } from "@/lib/dateUtils";

/**
 * Escapes special XML CDATA characters to prevent XML injection or syntax corruption.
 */
function escapeCdata(str: string): string {
  if (!str) return "";
  return str.replace(/]]>/g, "]]]]><![CDATA[>");
}

/**
 * Normalizes image paths to absolute HTTP/HTTPS URLs for Google XML/RSS feed enclosures.
 */
function toAbsoluteImageUrl(rawUrl?: string | null, baseUrl: string = SITE_URL): string | undefined {
  if (!rawUrl || typeof rawUrl !== "string") return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith("data:") || trimmed.length < 5) return undefined;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  const cleanPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${baseUrl}${cleanPath}`;
}

/**
 * Generates valid RSS 2.0 XML with Atom namespace for Google, Bing, and RSS feed readers.
 * Pulls the latest 60 published articles with title, excerpt, publication date, category, and cover image.
 */
export async function generateRssFeedXml(): Promise<string> {
  const baseUrl = SITE_URL;
  const posts = await getAllBlogPostCardsAction();

  // Curate latest 60 articles for feed performance and relevance
  const recentPosts = posts.slice(0, 60);

  const itemsXml = recentPosts
    .map((post) => {
      const postUrl = `${baseUrl}/blog/${encodeURIComponent(post.slug)}`;
      const pubDate = parseArticleDate(post.publishedDate, STATIC_FALLBACK_DATE);
      const imageUrl = toAbsoluteImageUrl(post.coverImage, baseUrl);
      const enclosureTag = imageUrl
        ? `<enclosure url="${imageUrl}" type="image/webp" length="0" />`
        : "";

      return `    <item>
      <title><![CDATA[${escapeCdata(post.titleBn)}]]></title>
      <link>${postUrl}</link>
      <guid isPermaLink="true">${postUrl}</guid>
      <pubDate>${pubDate.toUTCString()}</pubDate>
      <description><![CDATA[${escapeCdata(post.excerptBn)}]]></description>
      <dc:creator><![CDATA[হেলথ ক্লাব এডিটোরিয়াল টিম]]></dc:creator>
      <category><![CDATA[${escapeCdata(post.categoryNameBn || post.category)}]]></category>
      ${enclosureTag}
    </item>`;
    })
    .join("\n");

  const nowRfc822 = new Date().toUTCString();

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title><![CDATA[হেলথ ক্লাব ফেনী - স্বাস্থ্যসেবা ব্লগ ও মেডিকেল গাইড]]></title>
    <link>${baseUrl}/blog</link>
    <description><![CDATA[Health Club Feni (হেলথ ক্লাব): ফেনীর বিশেষজ্ঞ ডাক্তার চেম্বার শিডিউল, সেরা হাসপাতাল রিভিউ, ডায়াগনস্টিক ল্যাব টেস্ট ফি ও সাশ্রয়ী স্বাস্থ্যসেবা নির্দেশিকা।]]></description>
    <language>bn-BD</language>
    <lastBuildDate>${nowRfc822}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${baseUrl}/og-image.png</url>
      <title>Health Club Feni</title>
      <link>${baseUrl}</link>
    </image>
    <managingEditor>contact@healthclubfeni.com (Health Club Editorial Team)</managingEditor>
    <webMaster>contact@healthclubfeni.com (Health Club Editorial Team)</webMaster>
${itemsXml}
  </channel>
</rss>`;
}
