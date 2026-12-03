import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  BLOG_CATEGORY_HUBS,
  BLOG_FILTER_PILLS,
  getBlogCategoryHubBySlug,
} from "@/data/blog/blogCategories";
import { getAllBlogPostCardsAction } from "@/app/actions/blogAdminActions";
import { BlogSearchFilter } from "../../components/BlogSearchFilter";
import { BlogCategoryHubStrip } from "../../components/BlogCategoryHubStrip";
import { AllBlogsCrawlableIndex } from "../../components/AllBlogsCrawlableIndex";
import { DEFAULT_BLOG_PAGE_SIZE, paginateBlogPosts } from "../../utils/blogPagination";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { FolderOpen, ShieldCheck, Sparkles, BookOpen } from "lucide-react";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { DISCOVER_ROBOTS_METADATA, buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { toBanglaNums } from "@/lib/utils";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

interface BlogCategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_CATEGORY_HUBS.map((hub) => ({
    slug: hub.hubSlug,
  }));
}

export async function generateMetadata({ params }: BlogCategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const hub = getBlogCategoryHubBySlug(slug);
  if (!hub) notFound();

  const canonicalUrl = `${SITE_URL}/blog/category/${hub.hubSlug}`;
  const enUrl = `${SITE_URL}/en/blog/category/${hub.hubSlug}`;
  const title = `${hub.nameBn} (${hub.nameEn}) | হেলথ ক্লাব ফেনী`;
  const description =
    hub.descriptionBn ||
    `ফেনী ও বাংলাদেশের ${hub.nameBn} সম্পর্কিত যাচাইকৃত মেডিকেল গাইড, টেস্ট খরচ এবং বিশেষজ্ঞ ডাক্তার তথ্য।`;

  const allCards = await getAllBlogPostCardsAction();
  const filtered = paginateBlogPosts(allCards, {
    category: hub.id,
    pageSize: DEFAULT_BLOG_PAGE_SIZE,
    filterPills: BLOG_FILTER_PILLS,
  });

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(canonicalUrl, {
      bnUrl: canonicalUrl,
      enUrl,
    }),
    robots: DISCOVER_ROBOTS_METADATA,
    ...(filtered.totalPages > 1
      ? {
          pagination: {
            next: `${canonicalUrl}?page=2`,
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
    keywords: [
      hub.nameBn,
      hub.nameEn,
      "ফেনী স্বাস্থ্যসেবা গাইড",
      "Health Club Feni Blog",
    ],
  };
}

export default async function BlogCategoryHubPage({ params }: BlogCategoryPageProps) {
  const { slug } = await params;
  const hub = getBlogCategoryHubBySlug(slug);
  if (!hub) notFound();

  const allCardPosts = await getAllBlogPostCardsAction();
  const fullFiltered = paginateBlogPosts(allCardPosts, {
    category: hub.id,
    page: 1,
    pageSize: Math.max(allCardPosts.length, DEFAULT_BLOG_PAGE_SIZE),
    filterPills: BLOG_FILTER_PILLS,
  });
  const matchingPosts = fullFiltered.posts;
  const totalPages = Math.max(1, Math.ceil(matchingPosts.length / DEFAULT_BLOG_PAGE_SIZE));
  const hubUrl = `${SITE_URL}/blog/category/${hub.hubSlug}`;

  const jsonLdData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${hubUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "হোম (Home)", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "স্বাস্থ্য ব্লগ", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: hub.nameBn, item: hubUrl },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${hubUrl}#collection`,
        url: hubUrl,
        name: `${hub.nameBn} — হেলথ ক্লাব`,
        alternateName: hub.nameEn,
        description: hub.descriptionBn || hub.nameEn,
        inLanguage: ["bn-BD", "en-BD"],
        isPartOf: {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          name: "Health Club (হেলথ ক্লাব)",
          url: SITE_URL,
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background pb-16">
      <JsonLd data={jsonLdData} />

      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-primary/5 to-transparent pt-6 pb-8 sm:pt-10 sm:pb-12 border-b border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <Breadcrumbs
            items={[
              { label: "হোম", href: "/" },
              { label: "স্বাস্থ্য ব্লগ", href: "/blog" },
              { label: hub.nameBn },
            ]}
          />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
              <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {hub.nameEn} • মোট {toBanglaNums(matchingPosts.length)}টি গাইড
              </span>
            </div>

            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
              {hub.nameBn}
            </h1>

            {hub.descriptionBn && (
              <p className="text-xs sm:text-base text-muted-foreground leading-relaxed">
                {hub.descriptionBn}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-foreground/90 font-medium">
              <span className="inline-flex items-center gap-1.5 bg-card/80 border border-border/80 px-3 py-1 rounded-full">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                হেলথ ক্লাব এডিটোরিয়াল টিম যাচাইকৃত
              </span>
              <span className="inline-flex items-center gap-1.5 bg-card/80 border border-border/80 px-3 py-1 rounded-full">
                <Sparkles className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                ফেনী সদর পার্টনার ল্যাবে ১০-৩০% ছাড়
              </span>
              <span className="inline-flex items-center gap-1.5 bg-card/80 border border-border/80 px-3 py-1 rounded-full">
                <BookOpen className="h-3.5 w-3.5 text-cyan-500" aria-hidden="true" />
                ক্লিন স্ট্যাটিক ক্যাটাগরি হাব
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 space-y-8">
        <BlogCategoryHubStrip activeSlug={hub.hubSlug} />

        <BlogSearchFilter
          initialPosts={matchingPosts.slice(0, DEFAULT_BLOG_PAGE_SIZE)}
          totalItems={matchingPosts.length}
          totalPages={totalPages}
          pageSize={DEFAULT_BLOG_PAGE_SIZE}
          currentCategory={hub.id}
          basePath={`/blog/category/${hub.hubSlug}`}
          filterPills={BLOG_FILTER_PILLS}
        />

        <AdSenseUnit variant="banner" format="horizontal" />

        <AllBlogsCrawlableIndex posts={matchingPosts} />
      </div>
    </div>
  );
}
