import { notFound } from "next/navigation";
import { isMalformedSlug } from "@/lib/slugValidation";
import Link from "next/link";
import Image from "next/image";
import JsonLd from "@/components/seo/JsonLd";
import { ContentEngagementTracker } from "@/components/analytics/ContentEngagementTracker";
import {
  getHealthTipBySlugAction,
  getAllHealthTipsAction,
  getArticleReactionsAction,
} from "@/app/actions/healthTipsAdminActions";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Clock,
  User,
  Calendar,
  ChevronLeft,
  CheckCircle2,
  Stethoscope,
  ArrowRight,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { ArticleShareBar } from "./components/ArticleShareBar";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { ArticleReactions } from "@/components/health-tips/ArticleReactions";
import { MedicalDisclaimer } from "../components/MedicalDisclaimer";
import { getArticleReadingTime } from "@/lib/readingTime";
import { SITE_URL } from "@/lib/siteConfig";
import { getArticleIsoDate, formatArticleDate } from "@/lib/dateUtils";
import { HEALTH_TIPS_ARTICLES } from "@/data/healthTipsData";
import {
  DISCOVER_ROBOTS_METADATA,
  buildDiscoverOpenGraphImages,
  buildDiscoverTwitterImages,
  buildCanonicalAlternates,
} from "@/lib/seo/openGraphHelper";
import { fitMetaDescription } from "@/lib/seo/serpSnippetsHelper";

// Pure static SSG: all health tips pre-rendered at build time
export const revalidate = false;
export const dynamicParams = false; // Unknown slugs get instant 404; saves ISR writes


// Pre-render all health tip article pages at build time
export async function generateStaticParams() {
  const dbArticles = await getAllHealthTipsAction().catch(() => []);
  const slugSet = new Set<string>();

  for (const a of HEALTH_TIPS_ARTICLES) {
    if (a.slug) slugSet.add(a.slug);
  }
  for (const a of dbArticles) {
    if (a.slug) slugSet.add(a.slug);
  }

  return Array.from(slugSet).map((slug) => ({ slug }));
}

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

function formatHealthTipMetaTitle(titleBn: string, titleEn?: string | null): string {
  const cleanBn = titleBn.split(/[:|(]/)[0].trim();
  const cleanEn = (titleEn || "").split(/[:|(–-]/)[0].trim();
  const shortEn = cleanEn.split(/\s+/).filter(Boolean).slice(0, 3).join(" ");

  if (shortEn && `${cleanBn} | ${shortEn}`.length <= 60) {
    return `${cleanBn} | ${shortEn}`;
  }
  if (shortEn && shortEn.length <= 24) {
    const maxBn = Math.max(20, 57 - shortEn.length);
    const trimmedBn = cleanBn.length > maxBn ? cleanBn.slice(0, maxBn).replace(/\s+\S*$/, "").trim() : cleanBn;
    return `${trimmedBn} | ${shortEn}`;
  }
  if (titleBn.length <= 60) return titleBn;
  if (cleanBn.length >= 20 && cleanBn.length <= 60) return cleanBn;
  return titleBn.slice(0, 57).trim() + "..";
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params;

  if (isMalformedSlug(slug)) {
    notFound();
  }

  const article = await getHealthTipBySlugAction(slug);
  if (!article) {
    notFound();
  }

  const pageTitle = formatHealthTipMetaTitle(article.titleBn, article.titleEn);
  const ogTitle = `${pageTitle} | হেলথ ক্লাব`;
  const cleanEnTag = (article.titleEn || "").split(/[:|(–-]/)[0].trim();
  const rawDesc =
    cleanEnTag && !/[A-Za-z]{4,}/.test(article.excerptBn)
      ? `${article.excerptBn} (${cleanEnTag} guide).`
      : article.excerptBn;
  const description = fitMetaDescription(rawDesc, 140, 155);
  const articleIsoDate = getArticleIsoDate(article.publishedDate);
  const ogImageUrl = article.coverImage || "/og-image.png";

  const hasFullEn = Boolean(article.titleEn?.trim() && article.contentEn && article.contentEn.length > 0);
  const bnUrl = `${SITE_URL}/health-tips/${article.slug}`;
  const enUrl = hasFullEn ? `${SITE_URL}/en/health-tips/${article.slug}` : undefined;

  return {
    title: pageTitle,
    description,
    alternates: buildCanonicalAlternates(bnUrl, enUrl ? { bnUrl, enUrl } : undefined),
    robots: DISCOVER_ROBOTS_METADATA,
    openGraph: {
      title: ogTitle,
      description,
      url: `${SITE_URL}/health-tips/${article.slug}`,
      type: "article",
      publishedTime: articleIsoDate,
      modifiedTime: articleIsoDate,
      images: buildDiscoverOpenGraphImages(ogImageUrl, { alt: ogTitle }),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: buildDiscoverTwitterImages(ogImageUrl),
    },
    keywords: [
      article.titleBn,
      article.titleEn,
      article.categoryNameBn,
      article.categoryNameEn,
      "স্বাস্থ্য টিপস",
      "ডাক্তারের পরামর্শ",
      "Health Club tips",
    ],
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;

  if (isMalformedSlug(slug)) {
    notFound();
  }

  const article = await getHealthTipBySlugAction(slug);
  if (!article) notFound();

  const allArticles = await getAllHealthTipsAction();
  const relatedArticles = allArticles
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => {
      const aMatch = a.category === article.category ? 1 : 0;
      const bMatch = b.category === article.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, 2);

  // Automated reading time calculation
  const readingTimeText = getArticleReadingTime(article);

  // Fetch reader reactions from database
  const reactionStats = await getArticleReactionsAction(article.slug);

  const articleIsoDate = getArticleIsoDate(article.publishedDate);

  const jsonLdData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "হোম",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "স্বাস্থ্য টিপস",
          item: `${SITE_URL}/health-tips`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: article.titleBn,
          item: `${SITE_URL}/health-tips/${article.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      headline: article.titleBn,
      alternateName: article.titleEn,
      inLanguage: ["bn-BD", "en-BD"],
      description: article.excerptBn,
      image: [article.coverImage?.startsWith("http") ? article.coverImage : `${SITE_URL}${article.coverImage || "/og-image.png"}`],
      url: `${SITE_URL}/health-tips/${article.slug}`,
      mainEntityOfPage: `${SITE_URL}/health-tips/${article.slug}`,
      author: {
        "@type": "Organization",
        name: "হেলথ ক্লাব এডিটোরিয়াল টিম",
        url: SITE_URL,
      },
      reviewedBy: {
        "@type": "Organization",
        name: "হেলথ ক্লাব এডিটোরিয়াল টিম",
        alternateName: "Health Club Editorial Team",
        url: `${SITE_URL}/editorial-policy`,
      },
      publisher: {
        "@type": "Organization",
        name: "Health Club (হেলথ ক্লাব)",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/member-card-logo.webp`,
        },
      },
      datePublished: articleIsoDate,
      dateModified: articleIsoDate,
    },
  ];

  const contentBlocks = article.contentBn;
  const keyTakeaways = article.keyTakeawaysBn;

  return (
    <div className="bg-background min-h-screen pb-16">
      <JsonLd data={jsonLdData} />
      <ContentEngagementTracker
        contentType="health_tip"
        slug={article.slug}
        title={article.titleBn}
        category={article.category}
      />

      {/* Header Container */}
      <div className="border-b border-border/60 bg-muted/20 py-6 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          {/* Back button */}
          <Link
            prefetch={false}
            href="/health-tips"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>সব টিপসে ফিরে যান</span>
          </Link>

          {/* Category & Read Time */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Badge className="bg-primary text-white font-bold text-xs">
              {article.categoryNameBn}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
              <Clock className="h-3.5 w-3.5" />
              <span>{readingTimeText}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
              <Calendar className="h-3.5 w-3.5" />
              <span>{formatArticleDate(article.publishedDate)}</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-secondary dark:text-white leading-tight">
            {article.titleBn}
          </h1>

          {/* Author */}
          <div className="flex items-center gap-3 pt-2">
            <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
              <User className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-foreground">
                {article.authorBn}
              </p>
              <p className="text-[11px] text-muted-foreground">
                চিকিৎসক দ্বারা পর্যালোচিত ও প্রকাশিত
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Featured Hero Cover Image (16:9 Google Discover Eligible) */}
        {article.coverImage && (
          <div className="relative aspect-16/9 w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-border/80 bg-muted shadow-xs">
            <Image
              src={article.coverImage}
              alt={article.titleBn}
              fill
              priority
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              quality={70}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 768px, 896px"
              className="object-cover"
            />
          </div>
        )}

        {/* Key Takeaways Box */}
        <div className="p-5 sm:p-6 rounded-3xl bg-primary/5 border border-primary/20 space-y-3">
          <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base font-heading">
            <Sparkles className="h-4 w-4" />
            <span>একনজরে জরুরি পরামর্শ</span>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-foreground/90">
            {keyTakeaways.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Article Body */}
        <article className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-sm sm:text-base leading-relaxed text-secondary/90 dark:text-slate-200">
          {contentBlocks.map((block, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-card border border-border/70 shadow-xs space-y-2 whitespace-pre-line"
            >
              {block}
            </div>
          ))}
        </article>

        {/* Reader Feedback Reactions */}
        <ArticleReactions
          slug={article.slug}
          initialHelpful={reactionStats.helpful}
          initialNotHelpful={reactionStats.notHelpful}
        />

        {/* Share Bar */}
        <div className="pt-2 border-t border-border/80">
          <ArticleShareBar
            title={article.titleBn}
            slug={article.slug}
          />
        </div>

        {/* Related Health Guides */}
        {relatedArticles.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-border/80">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <h3 className="font-heading font-bold text-base sm:text-lg text-foreground">
                সম্পর্কিত অন্যান্য স্বাস্থ্য গাইড
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedArticles.map((rel) => (
                <Card
                  key={rel.slug}
                  className="border border-border/80 bg-card hover:border-primary/40 transition-all rounded-2xl group"
                >
                  <CardContent className="p-4 space-y-2.5">
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[10px]">
                      {rel.categoryNameBn}
                    </Badge>
                    <Link prefetch={false} href={`/health-tips/${rel.slug}`}>
                      <h4 className="font-heading font-bold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {rel.titleBn}
                      </h4>
                    </Link>
                    <p className="text-[11px] text-muted-foreground line-clamp-2">
                      {rel.excerptBn}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* High-Viewability Sponsored Banner Unit */}
        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Specialist Doctor Call to Action */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-primary/5 to-transparent border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="h-12 w-12 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0 shadow-md">
              <Stethoscope className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white">
                বিশেষজ্ঞ ডাক্তারের অ্যাপয়েন্টমেন্ট নিন
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground">
                ফেনীর সেরা কনসালট্যান্টদের চেম্বার শিডিউল দেখুন ও মেম্বার ডিসকাউন্টে সেবা গ্রহণ করুন।
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/consultants"
            className={buttonVariants({
              className: "shrink-0 w-full sm:w-auto font-bold cursor-pointer",
            })}
          >
            <span>ডাক্তার তালিকা</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        {/* Medical Disclaimer */}
        <MedicalDisclaimer />
      </div>
    </div>
  );
}
