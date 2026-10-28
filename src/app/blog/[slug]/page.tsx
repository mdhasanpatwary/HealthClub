import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import {
  getAllBlogPostCardsAction,
  getAllBlogSlugsAction,
  getBlogPostBySlugAction,
} from "@/app/actions/blogAdminActions";
import { BlogPost, BlogPostCardItem } from "@/types/blog";
import { BlogPostDetailView } from "../components/BlogPostDetailView";
import { generateBlogJsonLd } from "../utils/blogJsonLd";
import { SITE_URL } from "@/lib/siteConfig";
import { getArticleIsoDate } from "@/lib/dateUtils";
import { getBlogDoctorDepartment } from "@/data/blog/departmentBlogMapping";
import { getDoctorsByDepartmentAction } from "@/app/actions/doctorActions";
import { resolveBlogReviewer } from "../utils/blogReviewerUtils";
import { computeBlogDateModified } from "../utils/blogDateFreshnessUtils";
import { BlogStickyActionBar } from "../components/BlogStickyActionBar";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = false; // Pure static SSG (on-demand revalidated on blog updates)
export const dynamicParams = true; // Allow newly published blog posts from admin to render on demand


export async function generateStaticParams() {
  const slugs = await getAllBlogSlugsAction();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlugAction(slug);

  if (!post) {
    notFound();
  }

  // 1. Clean Bengali title: strip trailing branding like " | হেলথ ক্লাব" or " - হেলথ ক্লাব"
  const cleanTitleBn = (post.titleBn || "")
    .replace(/\s*[|\-–]\s*হেলথ ক্লাব.*$/i, "")
    .replace(/\s*[|\-–]\s*Health Club.*$/i, "")
    .trim();

  // 2. Extract concise primary English keyword phrase from titleEn
  const cleanTitleEn = (post.titleEn || "")
    .replace(/\s*[|\-–]\s*Health Club.*$/i, "")
    .replace(/\(202\d\)/g, "")
    .split(" - ")[0]
    .split(":")[0]
    .trim();

  // If titleBn does not have English letters, construct a clean hybrid bilingual title
  const hasEnglishInTitle = /[a-zA-Z]{3,}/.test(cleanTitleBn);
  let pageTitle = cleanTitleBn;
  if (!hasEnglishInTitle && cleanTitleEn) {
    const primaryBnPart = cleanTitleBn.split(/[:|।]/)[0].trim();
    pageTitle = `${primaryBnPart} | ${cleanTitleEn}`;
  }

  // Dual-language description: if excerptBn lacks English, append concise English search summary
  const hasEnglishInExcerpt = /[a-zA-Z]{4,}/.test(post.excerptBn);
  const englishSummary = post.excerptEn
    ? post.excerptEn.trim()
    : cleanTitleEn
    ? `Guide to ${cleanTitleEn} in Feni, Bangladesh. Check test prices, normal ranges & member discounts.`
    : "";
  const description = hasEnglishInExcerpt || !englishSummary
    ? post.excerptBn
    : `${post.excerptBn} (${englishSummary})`;

  const fullBrandTitle = `${pageTitle} | হেলথ ক্লাব`;

  const ogImageUrl = post.coverImage?.startsWith("http")
    ? post.coverImage
    : `${SITE_URL}${post.coverImage || "/opengraph-image.png"}`;

  const articleImages = [
    {
      url: ogImageUrl,
      width: 1200,
      height: 630,
      alt: post.coverImageAlt || fullBrandTitle,
    },
  ];

  const allKeywords = Array.from(
    new Set([
      ...(post.metaKeywords || []),
      ...(post.tags || []),
      post.titleEn,
      post.categoryNameEn,
      ...(cleanTitleEn
        ? [
            cleanTitleEn,
            `${cleanTitleEn} in Bangladesh`,
            `${cleanTitleEn} price`,
            `${cleanTitleEn} cost`,
            `${cleanTitleEn} Feni`,
            `${cleanTitleEn} 2026`,
          ]
        : []),
    ])
  ).filter(Boolean);

  return {
    title: pageTitle,
    description,
    keywords: allKeywords,
    alternates: {
      canonical: `${SITE_URL}/blog/${post.slug}`,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: fullBrandTitle,
      description,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: "article",
      locale: "bn_BD",
      alternateLocale: ["en_US"],
      publishedTime: getArticleIsoDate(post.publishedDate),
      modifiedTime: getArticleIsoDate(post.modifiedDate),
      siteName: "হেলথ ক্লাব (Health Club)",
      images: articleImages,
    },
    twitter: {
      card: "summary_large_image",
      title: fullBrandTitle,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlugAction(slug);

  if (!post) {
    notFound();
  }

  const title = post.titleBn;
  const pageUrl = `${SITE_URL}/blog/${post.slug}`;
  const allCards = await getAllBlogPostCardsAction();

  // Prioritize curated relatedSlugs, then same category, then general posts
  let relatedPosts: BlogPostCardItem[] = [];
  if (post.relatedSlugs && post.relatedSlugs.length > 0) {
    const curated = post.relatedSlugs
      .map((slugStr) => allCards.find((p) => p.slug.toLowerCase() === slugStr.toLowerCase()))
      .filter((p): p is BlogPostCardItem => !!p && p.slug !== post.slug);

    if (curated.length >= 3) {
      relatedPosts = curated.slice(0, 3);
    } else {
      const remainingSameCat = allCards.filter(
        (p) => p.slug !== post.slug && p.category === post.category && !curated.some((c) => c.slug === p.slug)
      );
      const remainingOthers = allCards.filter(
        (p) => p.slug !== post.slug && p.category !== post.category && !curated.some((c) => c.slug === p.slug)
      );
      relatedPosts = [...curated, ...remainingSameCat, ...remainingOthers].slice(0, 3);
    }
  } else {
    const sameCat = allCards.filter((p) => p.slug !== post.slug && p.category === post.category);
    const others = allCards.filter((p) => p.slug !== post.slug && p.category !== post.category);
    relatedPosts = [...sameCat, ...others].slice(0, 3);
  }

  // Fetch live active doctors for this department to augment blog guides
  const targetDepartment = getBlogDoctorDepartment(
    post.slug,
    post.doctorGroups?.[0]?.department
  );
  const liveDoctors = await getDoctorsByDepartmentAction(targetDepartment);

  // Compute fresh programmatic dateModified (signals ongoing freshness with live roster and partner fee updates)
  const freshDateModified = computeBlogDateModified(post, liveDoctors);

  // Resolve medical reviewer for Schema.org and E-E-A-T presentation
  const resolvedReviewer = resolveBlogReviewer(post);
  const postWithReviewer: BlogPost = {
    ...post,
    modifiedDate: freshDateModified,
    reviewedBy: resolvedReviewer,
  };

  // Schema.org Structured Data
  const jsonLdData = generateBlogJsonLd(postWithReviewer, title, pageUrl, relatedPosts, { liveDoctors });

  // Fetch site contact settings for emergency hotline and serial assistance
  const contact = await getCachedContactSettings();

  return (
    <>
      <JsonLd data={jsonLdData} />
      <BlogPostDetailView
        post={postWithReviewer}
        pageUrl={pageUrl}
        relatedPosts={relatedPosts}
        liveDoctors={liveDoctors}
        liveDepartment={targetDepartment}
      />
      <BlogStickyActionBar
        hotline={contact.hotline}
        whatsapp={contact.whatsapp}
      />
    </>
  );
}
