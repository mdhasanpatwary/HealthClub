import { notFound, permanentRedirect } from "next/navigation";
import { isMalformedSlug } from "@/lib/slugValidation";
import JsonLd from "@/components/seo/JsonLd";
import { ContentEngagementTracker } from "@/components/analytics/ContentEngagementTracker";
import {
  getRelatedBlogPostCardsAction,
  getAllBlogSlugsAction,
  getBlogPostBySlugAction,
} from "@/app/actions/blogAdminActions";
import { BlogPost } from "@/types/blog";
import { BlogPostDetailView } from "../components/BlogPostDetailView";
import { generateBlogJsonLd } from "../utils/blogJsonLd";
import { SITE_URL } from "@/lib/siteConfig";
import { getArticleIsoDate } from "@/lib/dateUtils";
import { getBlogDoctorDepartment } from "@/data/blog/departmentBlogMapping";
import { isEnglishBlogAvailable } from "@/lib/seo/enBlogHelpers";
import { getDoctorsByDepartment } from "@/dal/doctorQueries";
import { resolveBlogReviewer } from "../utils/blogReviewerUtils";
import { computeBlogDateModified } from "../utils/blogDateFreshnessUtils";
import { BlogStickyActionBar } from "../components/BlogStickyActionBar";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import {
  formatBlogMetaTitle,
  formatBlogMetaDescription,
} from "@/lib/seo/serpSnippetsHelper";
import {
  DISCOVER_ROBOTS_METADATA,
  buildDiscoverOpenGraphImages,
  buildDiscoverTwitterImages,
  buildCanonicalAlternates,
} from "@/lib/seo/openGraphHelper";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = false; // Pure static SSG (zero ISR writes)
export const dynamicParams = false; // Unknown slugs get instant 404; saves ISR reads & writes. New posts render after deploy or revalidate API call.


export async function generateStaticParams() {
  const slugs = await getAllBlogSlugsAction();
  const slugSet = new Set<string>(slugs);

  return Array.from(slugSet).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;

  if (isMalformedSlug(slug)) {
    notFound();
  }

  const post = await getBlogPostBySlugAction(slug);

  if (!post) {
    notFound();
  }

  // 1. Systematic Blog Meta Title (with high-converting brackets for Diagnostic Guides)
  const pageTitle = formatBlogMetaTitle(post);

  // 2. High-Intent Power Snippet Meta Description (140-155 chars)
  const description = formatBlogMetaDescription(post);

  const fullBrandTitle = `${pageTitle} | হেলথ ক্লাব`;

  // Concise primary English keyword phrase for SERP keyword matching
  const cleanTitleEn = (post.titleEn || "")
    .replace(/\s*[|\-–]\s*Health Club.*$/i, "")
    .replace(/\(202\d\)/g, "")
    .split(" - ")[0]
    .split(":")[0]
    .trim();

  const articleImages = buildDiscoverOpenGraphImages(post.coverImage, {
    alt: post.coverImageAlt || fullBrandTitle,
  });
  const twitterImages = buildDiscoverTwitterImages(post.coverImage);

  const safeKeywords = Array.isArray(post.metaKeywords)
    ? post.metaKeywords
    : typeof post.metaKeywords === "string"
    ? (post.metaKeywords as string).split(",").map((s) => s.trim())
    : [];
  const safeTags = Array.isArray(post.tags)
    ? post.tags
    : typeof post.tags === "string"
    ? (post.tags as string).split(",").map((s) => s.trim())
    : [];

  const allKeywords = Array.from(
    new Set([
      ...safeKeywords,
      ...safeTags,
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
    alternates: buildCanonicalAlternates(
      `${SITE_URL}/blog/${post.slug}`,
      isEnglishBlogAvailable(post)
        ? {
            bnUrl: `${SITE_URL}/blog/${post.slug}`,
            enUrl: `${SITE_URL}/en/blog/${post.slug}`,
          }
        : undefined
    ),
    robots: DISCOVER_ROBOTS_METADATA,
    openGraph: {
      title: fullBrandTitle,
      description,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: "article",
      locale: "bn_BD",
      alternateLocale: ["en_BD"],
      publishedTime: getArticleIsoDate(post.publishedDate),
      modifiedTime: getArticleIsoDate(post.modifiedDate),
      siteName: "হেলথ ক্লাব (Health Club)",
      images: articleImages,
    },
    twitter: {
      card: "summary_large_image",
      title: fullBrandTitle,
      description,
      images: twitterImages,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

  if (isMalformedSlug(slug)) {
    notFound();
  }

  const post = await getBlogPostBySlugAction(slug);

  if (!post) {
    notFound();
  }

  if (post.slug && slug !== post.slug) {
    permanentRedirect(`/blog/${encodeURIComponent(post.slug)}`);
  }

  const title = post.titleBn;
  const pageUrl = `${SITE_URL}/blog/${post.slug}`;

  // Fetch live active doctors for this department to augment blog guides
  const targetDepartment = getBlogDoctorDepartment(
    post.slug,
    post.doctorGroups?.[0]?.department
  );

  // Parallelize independent data fetches to eliminate sequential server latency
  const [relatedPosts, liveDoctors, contact] = await Promise.all([
    getRelatedBlogPostCardsAction(
      post.slug,
      post.category,
      post.relatedSlugs,
      3
    ),
    getDoctorsByDepartment(targetDepartment),
    getCachedContactSettings(),
  ]);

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

  return (
    <>
      <JsonLd data={jsonLdData} />
      <ContentEngagementTracker
        contentType="blog"
        slug={post.slug}
        title={post.titleBn}
        category={post.category}
      />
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
