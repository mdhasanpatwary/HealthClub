import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FolderOpen, ArrowRight, ShieldCheck, Sparkles, BookOpen } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import {
  BLOG_CATEGORY_HUBS,
  BLOG_FILTER_PILLS,
  getBlogCategoryHubBySlug,
} from "@/data/blog/blogCategories";
import { getAllBlogPostCardsAction } from "@/app/actions/blogAdminActions";
import { paginateBlogPosts, DEFAULT_BLOG_PAGE_SIZE } from "@/app/(bn)/blog/utils/blogPagination";
import { BlogCategoryHubStrip } from "@/app/(bn)/blog/components/BlogCategoryHubStrip";
import { BlogCard } from "@/app/(bn)/blog/components/BlogCard";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { DISCOVER_ROBOTS_METADATA, buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

interface EnBlogCategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_CATEGORY_HUBS.map((hub) => ({
    slug: hub.hubSlug,
  }));
}

export async function generateMetadata({ params }: EnBlogCategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const hub = getBlogCategoryHubBySlug(slug);
  if (!hub) notFound();

  const bnUrl = `${SITE_URL}/blog/category/${hub.hubSlug}`;
  const enUrl = `${SITE_URL}/en/blog/category/${hub.hubSlug}`;
  const title = `${hub.nameEn} | Health Club Feni Medical Guides`;
  const description = `Verified English ${hub.nameEn} guides for Feni & Bangladesh: specialist doctors, hospital reviews, diagnostic prices & member discounts.`;

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    robots: DISCOVER_ROBOTS_METADATA,
    openGraph: {
      title,
      description,
      url: enUrl,
      siteName: "Health Club Feni",
      type: "website",
      locale: SITE_LOCALE_CONFIG.en.ogLocale,
      alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export default async function EnglishBlogCategoryHubPage({ params }: EnBlogCategoryPageProps) {
  const { slug } = await params;
  const hub = getBlogCategoryHubBySlug(slug);
  if (!hub) notFound();

  const allCards = await getAllBlogPostCardsAction();
  const enCardsInHub = paginateBlogPosts(
    allCards.filter((c) => Boolean(c.titleEn?.trim())),
    {
      category: hub.id,
      pageSize: 200,
      filterPills: BLOG_FILTER_PILLS,
    }
  ).posts;

  const pageUrl = `${SITE_URL}/en/blog/category/${hub.hubSlug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Healthcare Guides", item: `${SITE_URL}/en/blog` },
        { "@type": "ListItem", position: 3, name: hub.nameEn, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${hub.nameEn} — Health Club Feni`,
      url: pageUrl,
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        url: `${SITE_URL}/en/about-us`,
      },
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-16">
      <JsonLd data={jsonLd} />

      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-primary/5 to-transparent pt-6 pb-8 sm:pt-10 sm:pb-12 border-b border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Healthcare Guides", href: "/en/blog" },
                { label: hub.nameEn },
              ]}
            />
            <InlineLanguageLink href={`/blog/category/${hub.hubSlug}`} targetLocale="bn" />
          </div>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
              <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {hub.nameEn} • {enCardsInHub.length} Verified Guides
              </span>
            </div>

            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
              {hub.nameEn}
            </h1>

            <p className="text-xs sm:text-base text-muted-foreground leading-relaxed">
              Verified English healthcare guides under {hub.nameEn}, reviewed by the{" "}
              <strong className="text-foreground">Health Club Editorial Team</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-foreground/90 font-medium">
              <span className="inline-flex items-center gap-1.5 bg-card/80 border border-border/80 px-3 py-1 rounded-full">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                Verified by Health Club Editorial Team
              </span>
              <span className="inline-flex items-center gap-1.5 bg-card/80 border border-border/80 px-3 py-1 rounded-full">
                <Sparkles className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                10-30% Discount at Feni Sadar Partner Labs
              </span>
              <span className="inline-flex items-center gap-1.5 bg-card/80 border border-border/80 px-3 py-1 rounded-full">
                <BookOpen className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
                Up-to-Date Clinical Info
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Category Hub Strip */}
        <BlogCategoryHubStrip activeSlug={hub.hubSlug} locale="en" />

        {enCardsInHub.length === 0 ? (
          <div className="rounded-2xl border border-border p-8 text-center space-y-3">
            <BookOpen className="h-8 w-8 text-muted-foreground mx-auto" />
            <p className="text-sm text-muted-foreground">
              English guides for this category are being prepared. Explore all English guides or view the Bengali hub.
            </p>
            <Link
              href="/en/blog"
              prefetch={false}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
            >
              <span>Browse All English Guides</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enCardsInHub.slice(0, DEFAULT_BLOG_PAGE_SIZE).map((post, idx) => (
              <BlogCard key={post.slug} post={post} priority={idx < 3} locale="en" />
            ))}
          </div>
        )}

        <AdSenseUnit variant="banner" format="horizontal" />
      </div>
    </div>
  );
}
