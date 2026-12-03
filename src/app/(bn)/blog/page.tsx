import JsonLd from "@/components/seo/JsonLd";
import { BLOG_FILTER_PILLS } from "@/data/blog/blogCategories";
import { getAllBlogPostCardsAction } from "@/app/actions/blogAdminActions";
import { BlogSearchFilter } from "./components/BlogSearchFilter";
import { BlogCategoryHubStrip } from "./components/BlogCategoryHubStrip";
import { DEFAULT_BLOG_PAGE_SIZE } from "./utils/blogPagination";
import { AllBlogsCrawlableIndex } from "./components/AllBlogsCrawlableIndex";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { SeasonalHealthAlertsSection } from "@/components/alerts/SeasonalHealthAlertsSection";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import {
  BookOpen,
  Hospital,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { DISCOVER_ROBOTS_METADATA, buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (on-demand revalidated on blog updates)

export async function generateMetadata() {
  const ogTitle = "স্বাস্থ্য ব্লগ ও ফেনী গাইড ২০২৬ | Health Guide Feni";
  const ogDesc = "স্বাস্থ্যসেবা ব্লগ (Health Guide & Hospital Reviews in Feni): ফেনীর সেরা হাসপাতাল, টেস্ট ফি, ডাক্তার চেম্বার ও সাশ্রয়ী চিকিৎসার নির্ভরযোগ্য গাইড।";
  const canonicalUrl = `${SITE_URL}/blog`;

  return {
    title: ogTitle,
    description: ogDesc,
    alternates: buildCanonicalAlternates(canonicalUrl, {
      bnUrl: canonicalUrl,
      enUrl: `${SITE_URL}/en/blog`,
    }),
    pagination: {
      next: `${canonicalUrl}?page=2`,
    },
    robots: DISCOVER_ROBOTS_METADATA,
    openGraph: {
      title: ogTitle,
      description: ogDesc,
      url: canonicalUrl,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDesc,
      images: DEFAULT_TWITTER_IMAGES,
    },
    keywords: [
      "Feni hospital blog",
      "best hospitals in feni",
      "ফেনীর সেরা হাসপাতাল",
      "feni doctor directory",
      "health club feni blog",
      "feni emergency health helpline",
      "ফেনী প্রাইভেট হাসপাতাল ও ডায়াগনস্টিক",
    ],
  };
}

function BlogHeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-primary/5 to-transparent pt-6 pb-8 sm:pt-12 sm:pb-16 border-b border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-3xl text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
            <Hospital className="h-4 w-4" />
            <span>হেলথ ক্লাব এডিটোরিয়াল ও গাইড</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
            স্বাস্থ্যসেবা ব্লগ ও হাসপাতাল গাইড{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-primary font-bold mt-1">
              (Health Guide & Hospital Reviews in Feni)
            </span>
          </h1>

          <p className="text-xs sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            ফেনী ও পার্শ্ববর্তী অঞ্চলের সেরা সরকারি-বেসরকারি হাসপাতালের পূর্ণাঙ্গ রিভিউ, জরুরি অ্যাম্বুলেন্স তালিকা ও হেলথ কার্ডে সাশ্রয়ী চিকিৎসার উপায়।
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pt-2 sm:pt-3 text-xs sm:text-sm text-foreground/90 font-medium">
            <span className="flex items-center gap-1.5 bg-card/80 border border-border/80 px-3 py-1 rounded-full shadow-xs">
              <ShieldCheck className="h-4 w-4 text-primary" />
              সরেজমিনে যাচাইকৃত তথ্য
            </span>
            <span className="flex items-center gap-1.5 bg-card/80 border border-border/80 px-3 py-1 rounded-full shadow-xs">
              <Sparkles className="h-4 w-4 text-emerald-500" />
              মেম্বারদের জন্য বিশেষ ছাড়
            </span>
            <span className="flex items-center gap-1.5 bg-card/80 border border-border/80 px-3 py-1 rounded-full shadow-xs">
              <BookOpen className="h-4 w-4 text-cyan-500" />
              ২৪/৭ জরুরি হটলাইন
            </span>
          </div>

          <div className="pt-1 flex justify-center">
            <InlineLanguageLink href="/en/blog" targetLocale="en" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function BlogPage() {
  const allCardPosts = await getAllBlogPostCardsAction();

  const jsonLdData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/blog#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "হোম (Home)",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "স্বাস্থ্য ব্লগ ও মেডিকেল গাইড (Healthcare Blog & Medical Guides)",
            item: `${SITE_URL}/blog`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/blog#collection`,
        url: `${SITE_URL}/blog`,
        name: "স্বাস্থ্যসেবা ব্লগ ও ফেনী হাসপাতাল গাইড",
        alternateName: "Health Club Feni Medical Guides, Doctor Lists & Hospital Reviews",
        description: "ফেনীর সেরা হাসপাতাল, ডাক্তার তালিকা ও ডায়াগনস্টিক টেস্ট খরচের বিস্তারিত গাইড (Feni Doctors, Diagnostic Tests & Hospital Reviews)।",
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

      {/* Header / Hero Section - 100% synchronous, instant FCP */}
      <BlogHeroSection />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 space-y-10">
        {/* Seasonal & Trending Health Alerts (Mobile First Carousel & Grid) */}
        <SeasonalHealthAlertsSection />

        <section
          aria-labelledby="all-articles-heading"
          className="space-y-6 [content-visibility:auto] [contain-intrinsic-size:1200px]"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2
                id="all-articles-heading"
                className="font-heading text-2xl font-bold text-foreground"
              >
                সকল স্বাস্থ্য ও হাসপাতাল ব্লগ
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                আপনার প্রয়োজনীয় স্বাস্থ্য তথ্য ও হাসপাতাল গাইড সহজে খুঁজুন।
              </p>
            </div>
          </div>

          <BlogCategoryHubStrip activeSlug="all" />

          <BlogSearchFilter
            initialPosts={allCardPosts.slice(0, DEFAULT_BLOG_PAGE_SIZE)}
            totalItems={allCardPosts.length}
            totalPages={Math.max(1, Math.ceil(allCardPosts.length / DEFAULT_BLOG_PAGE_SIZE))}
            pageSize={DEFAULT_BLOG_PAGE_SIZE}
            basePath="/blog"
            filterPills={BLOG_FILTER_PILLS}
          />

          {/* High-Viewability Sponsored Banner Unit */}
          <AdSenseUnit variant="banner" format="horizontal" />

          <AllBlogsCrawlableIndex posts={allCardPosts} />
        </section>
      </div>
    </div>
  );
}
