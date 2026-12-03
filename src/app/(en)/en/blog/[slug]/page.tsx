import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { ContentEngagementTracker } from "@/components/analytics/ContentEngagementTracker";
import {
  getAllBlogSlugsAction,
  getBlogPostBySlugAction,
  getRelatedBlogPostCardsAction,
} from "@/app/actions/blogAdminActions";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import { isMalformedSlug } from "@/lib/slugValidation";
import { getBlogDoctorDepartment } from "@/data/blog/departmentBlogMapping";
import { getDoctorsByDepartment } from "@/dal/doctorQueries";
import {
  isEnglishBlogAvailable,
  buildEnBlogMetadata,
  buildEnBlogJsonLd,
} from "@/lib/seo/enBlogHelpers";
import { BlogPostDetailView } from "@/app/(bn)/blog/components/BlogPostDetailView";
import { BlogStickyActionBar } from "@/app/(bn)/blog/components/BlogStickyActionBar";
import { resolveBlogReviewer } from "@/app/(bn)/blog/utils/blogReviewerUtils";
import { computeBlogDateModified } from "@/app/(bn)/blog/utils/blogDateFreshnessUtils";
import { SITE_URL } from "@/lib/siteConfig";
import type { BlogPost } from "@/types/blog";

export const revalidate = false;
export const dynamicParams = false;

interface EnBlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugsAction();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EnBlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (isMalformedSlug(slug)) notFound();
  const post = await getBlogPostBySlugAction(slug);
  if (!post || !isEnglishBlogAvailable(post)) notFound();
  return buildEnBlogMetadata(post);
}

export default async function EnglishBlogPostDetailPage({
  params,
}: EnBlogPostPageProps) {
  const { slug } = await params;
  if (isMalformedSlug(slug)) notFound();

  const post = await getBlogPostBySlugAction(slug);
  if (!post || !isEnglishBlogAvailable(post)) notFound();

  const targetDepartment = getBlogDoctorDepartment(
    post.slug,
    post.doctorGroups?.[0]?.department
  );

  const [relatedCards, liveDoctors, contact] = await Promise.all([
    getRelatedBlogPostCardsAction(post.slug, post.category, post.relatedSlugs, 6),
    getDoctorsByDepartment(targetDepartment),
    getCachedContactSettings(),
  ]);

  const relatedEnglishPosts = relatedCards
    .filter((c) => Boolean(c.titleEn?.trim()))
    .slice(0, 3);

  const freshDateModified = computeBlogDateModified(post, liveDoctors);
  const resolvedReviewer = resolveBlogReviewer(post);
  const postWithReviewer: BlogPost = {
    ...post,
    modifiedDate: freshDateModified,
    reviewedBy: resolvedReviewer,
  };

  const pageUrl = `${SITE_URL}/en/blog/${post.slug}`;
  const jsonLd = buildEnBlogJsonLd(postWithReviewer);

  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentEngagementTracker
        contentType="blog"
        slug={`en-${post.slug}`}
        title={post.titleEn}
        category={post.category}
      />
      <BlogPostDetailView
        post={postWithReviewer}
        pageUrl={pageUrl}
        relatedPosts={relatedEnglishPosts}
        liveDoctors={liveDoctors}
        liveDepartment={targetDepartment}
        locale="en"
      />
      <BlogStickyActionBar
        hotline={contact.hotline}
        whatsapp={contact.whatsapp}
        locale="en"
      />
    </>
  );
}
