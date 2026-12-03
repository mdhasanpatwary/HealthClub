import type { Metadata } from "next";
import type { BlogPost } from "@/types/blog";
import { FAMOUS_BLOG_SLUGS_ORDER } from "@/data/blog/famousBlogRanking";
import { SITE_URL } from "@/lib/siteConfig";
import { getArticleIsoDate } from "@/lib/dateUtils";
import {
  DISCOVER_ROBOTS_METADATA,
  buildCanonicalAlternates,
  buildDiscoverOpenGraphImages,
  buildDiscoverSchemaImage,
  buildDiscoverTwitterImages,
} from "@/lib/seo/openGraphHelper";
import { fitEnTitle, fitEnDescription } from "@/lib/seo/enTestReportSeo";

export const TOP_EN_BLOG_SLUGS: readonly string[] = FAMOUS_BLOG_SLUGS_ORDER.slice(0, 50);
export const TOP_EN_BLOG_SLUG_SET = new Set<string>(
  TOP_EN_BLOG_SLUGS.map((s) => s.toLowerCase().trim())
);

export function isTopEnglishBlogSlug(slug: string): boolean {
  return TOP_EN_BLOG_SLUG_SET.has(slug.toLowerCase().trim());
}

/**
 * Checks whether a blog post has full English article content ready for `/en/blog/[slug]`.
 */
export function isEnglishBlogAvailable(post?: Pick<BlogPost, "titleEn" | "introParagraphsEn"> | null): boolean {
  return Boolean(
    post?.titleEn?.trim() &&
      Array.isArray(post?.introParagraphsEn) &&
      post.introParagraphsEn.length > 0
  );
}

const NON_PARTNER_OR_PUBLIC_REGEX =
  /(?:^|-)(?:sadar-hospital|diabetic-hospital|andho-kalyan|heart-foundation|medical-college|dmch|dhaka-medical|bsmmu|suhrawardy|mitford|mugda|nitor|nicvd|nins|nikdu|burn-plastic|nicrh|nio|nidch|nimh|institute-of-ent|shishu-hospital|cmch|somch|rmch|mmch|sbmch|rpmch|government-hospitals|specialized-hospitals|birdem|chest-disease|maternal-and-child-welfare|epi-child-vaccination|trauma-center|dog-bite-rabies|chhagalnaiya|daganbhuiyan|sonagazi|parshuram|paroshuram|fulgazi|chauddagram|companiganj|mirsharai|senbag|bangabandhu|top-10-best-hospitals-in-bangladesh)(?:-|$)/i;

export function isNonPartnerOrUpazilaBlog(post: BlogPost): boolean {
  const s = post.slug.toLowerCase();
  if (NON_PARTNER_OR_PUBLIC_REGEX.test(s)) {
    return true;
  }
  if (post.category === "upazila-healthcare") {
    return true;
  }
  return false;
}

export function buildEnBlogMetadata(post: BlogPost): Metadata {
  const cleanTitleEn = (post.titleEn || post.slug)
    .replace(/\s*[|\-–]\s*Health Club.*$/i, "")
    .trim();
  const title = fitEnTitle(
    `${cleanTitleEn} | Health Club Feni`.length <= 60
      ? `${cleanTitleEn} | Health Club Feni`
      : cleanTitleEn,
    60
  );

  const rawDesc = post.geoAnswerCapsule?.directAnswerEn || post.excerptEn || cleanTitleEn;
  const description = fitEnDescription(rawDesc, 140, 155);

  const enUrl = `${SITE_URL}/en/blog/${post.slug}`;
  const bnUrl = `${SITE_URL}/blog/${post.slug}`;
  const ogImages = buildDiscoverOpenGraphImages(post.coverImage, { alt: cleanTitleEn });

  return {
    title,
    description,
    keywords: [
      cleanTitleEn,
      `${cleanTitleEn} in feni`,
      `${cleanTitleEn} bangladesh`,
      post.categoryNameEn,
      ...(Array.isArray(post.tags) ? post.tags.slice(0, 5) : []),
    ].filter(Boolean),
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    robots: DISCOVER_ROBOTS_METADATA,
    openGraph: {
      title,
      description,
      url: enUrl,
      type: "article",
      locale: "en_BD",
      alternateLocale: ["bn_BD"],
      publishedTime: getArticleIsoDate(post.publishedDate),
      modifiedTime: getArticleIsoDate(post.modifiedDate),
      siteName: "Health Club Feni",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: buildDiscoverTwitterImages(post.coverImage),
    },
  };
}

export function buildEnBlogJsonLd(post: BlogPost) {
  const enUrl = `${SITE_URL}/en/blog/${post.slug}`;
  const publishedIso = getArticleIsoDate(post.publishedDate);
  const modifiedIso = getArticleIsoDate(post.modifiedDate || post.publishedDate);
  const enFaqs = (post.faqs || []).filter((f) => f.questionEn && f.answerEn);

  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Healthcare Guides (EN)", item: `${SITE_URL}/en/blog` },
        { "@type": "ListItem", position: 3, name: post.titleEn, item: enUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      headline: post.titleEn,
      description: post.geoAnswerCapsule?.directAnswerEn || post.excerptEn,
      inLanguage: "en-BD",
      url: enUrl,
      datePublished: publishedIso,
      dateModified: modifiedIso,
      image: buildDiscoverSchemaImage(post.coverImage, { caption: post.titleEn }),
      author: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        url: `${SITE_URL}/about-us`,
      },
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        alternateName: "হেলথ ক্লাব এডিটোরিয়াল টিম",
        url: `${SITE_URL}/about-us`,
      },
      publisher: {
        "@type": "Organization",
        name: "Health Club Feni",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo/health-club-logo-200px.png`,
        },
      },
    },
    ...(enFaqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: "en-BD",
            mainEntity: enFaqs.map((f) => ({
              "@type": "Question",
              name: f.questionEn,
              acceptedAnswer: { "@type": "Answer", text: f.answerEn },
            })),
          },
        ]
      : []),
  ];
}
