import type { Metadata } from "next";
import { BookOpen, Hospital, ShieldCheck, Sparkles } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { getAllBlogPostCardsAction } from "@/app/actions/blogAdminActions";
import { BLOG_FILTER_PILLS } from "@/data/blog/blogCategories";
import { BlogCategoryHubStrip } from "@/app/(bn)/blog/components/BlogCategoryHubStrip";
import { BlogSearchFilter } from "@/app/(bn)/blog/components/BlogSearchFilter";
import { AllBlogsCrawlableIndex } from "@/app/(bn)/blog/components/AllBlogsCrawlableIndex";
import { DEFAULT_BLOG_PAGE_SIZE } from "@/app/(bn)/blog/utils/blogPagination";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false;

const enBlogHubUrl = `${SITE_URL}/en/blog`;
const bnBlogHubUrl = `${SITE_URL}/blog`;

export const metadata: Metadata = {
  title: "Feni & Bangladesh Healthcare Guides (EN) | Health Club",
  description:
    "Browse 295+ English medical guides for Feni & Bangladesh: best specialist doctors, hospitals, diagnostic test prices, surgery costs, diet plans & emergency protocols.",
  alternates: buildCanonicalAlternates(enBlogHubUrl, {
    bnUrl: bnBlogHubUrl,
    enUrl: enBlogHubUrl,
  }),
  openGraph: {
    title: "Feni Medical Directories, Hospital & Doctor Guides (English) | Health Club",
    description:
      "Verified English healthcare guides covering Feni Sadar hospitals, specialist doctor serials, diagnostic fees, surgery costs & emergency response.",
    url: enBlogHubUrl,
    siteName: "Health Club Feni",
    type: "website",
    locale: "en_BD",
    alternateLocale: ["bn_BD"],
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Feni Healthcare Guides & Doctor Lists (EN) | Health Club",
    description:
      "295+ verified Feni & Bangladesh medical guides covering best doctors, hospital reviews, diagnostic rates & emergency care.",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

function EnBlogHeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-primary/5 to-transparent pt-6 pb-8 sm:pt-12 sm:pb-16 border-b border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-3xl text-center space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
            <Hospital className="h-4 w-4" />
            <span>Health Club Editorial &amp; Guides</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
            Healthcare Blog &amp; Hospital Guides{" "}
            <span className="block text-xl sm:text-2xl md:text-3xl text-primary font-bold mt-1">
              (Health Guide &amp; Hospital Reviews in Feni)
            </span>
          </h1>

          <p className="text-xs sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Complete reviews of top public &amp; private hospitals in Feni, emergency ambulance directories, diagnostic fee references, and 10-30% member discounts.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pt-2 sm:pt-3 text-xs sm:text-sm text-foreground/90 font-medium">
            <span className="flex items-center gap-1.5 bg-card/80 border border-border/80 px-3 py-1 rounded-full shadow-xs">
              <ShieldCheck className="h-4 w-4 text-primary" />
              On-Site Verified Info
            </span>
            <span className="flex items-center gap-1.5 bg-card/80 border border-border/80 px-3 py-1 rounded-full shadow-xs">
              <Sparkles className="h-4 w-4 text-emerald-500" />
              10-30% Member Discounts
            </span>
            <span className="flex items-center gap-1.5 bg-card/80 border border-border/80 px-3 py-1 rounded-full shadow-xs">
              <BookOpen className="h-4 w-4 text-cyan-500" />
              24/7 Emergency Hotline
            </span>
          </div>

          <div className="pt-1 flex justify-center">
            <InlineLanguageLink href="/blog" targetLocale="bn" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function EnglishBlogHubPage() {
  const allCards = await getAllBlogPostCardsAction();
  const enCards = allCards.filter((c) => Boolean(c.titleEn?.trim()));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Healthcare Guides (EN)", item: enBlogHubUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Feni Healthcare Directories & Patient Guides (English Edition)",
      description:
        "Verified English medical directory articles for Feni District covering specialists, hospitals, diagnostic prices, surgeries, and clinical diet plans.",
      inLanguage: "en-BD",
      url: enBlogHubUrl,
      publisher: { "@type": "Organization", name: "Health Club Feni", url: SITE_URL },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: enCards.length,
        itemListElement: enCards.slice(0, 30).map((post, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: post.titleEn,
          url: `${enBlogHubUrl}/${post.slug}`,
        })),
      },
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-16">
      <JsonLd data={jsonLd} />

      <EnBlogHeroSection />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 space-y-10">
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
                All Healthcare &amp; Hospital Guides ({enCards.length})
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                Search and filter verified medical directories, specialist lists, and hospital guides.
              </p>
            </div>
          </div>

          <BlogCategoryHubStrip activeSlug="all" locale="en" />

          <BlogSearchFilter
            initialPosts={enCards.slice(0, DEFAULT_BLOG_PAGE_SIZE)}
            totalItems={enCards.length}
            totalPages={Math.max(1, Math.ceil(enCards.length / DEFAULT_BLOG_PAGE_SIZE))}
            pageSize={DEFAULT_BLOG_PAGE_SIZE}
            basePath="/en/blog"
            filterPills={BLOG_FILTER_PILLS}
            locale="en"
          />

          <AdSenseUnit variant="banner" format="horizontal" />

          <AllBlogsCrawlableIndex posts={enCards} locale="en" />
        </section>
      </div>
    </div>
  );
}
