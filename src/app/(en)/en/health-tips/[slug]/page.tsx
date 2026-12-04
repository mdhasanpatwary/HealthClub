import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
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
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { ContentEngagementTracker } from "@/components/analytics/ContentEngagementTracker";
import { ArticleReactions } from "@/components/health-tips/ArticleReactions";
import { MedicalDisclaimer } from "@/app/(bn)/health-tips/components/MedicalDisclaimer";
import { isMalformedSlug } from "@/lib/slugValidation";
import {
  getHealthTipBySlugAction,
  getAllHealthTipsAction,
  getArticleReactionsAction,
} from "@/app/actions/healthTipsAdminActions";
import { HEALTH_TIPS_ARTICLES } from "@/data/healthTipsData";
import { SITE_URL, SITE_LOCALE_CONFIG } from "@/lib/siteConfig";
import { getArticleIsoDate } from "@/lib/dateUtils";
import {
  DISCOVER_ROBOTS_METADATA,
  buildDiscoverOpenGraphImages,
  buildDiscoverTwitterImages,
  buildCanonicalAlternates,
} from "@/lib/seo/openGraphHelper";

export const revalidate = false;
export const dynamicParams = false;

function hasFullEnglishHealthTip(article: {
  titleEn?: string | null;
  contentEn?: string[] | null;
}): boolean {
  return Boolean(article.titleEn?.trim() && article.contentEn && article.contentEn.length > 0);
}

export async function generateStaticParams() {
  const dbArticles = await getAllHealthTipsAction().catch(() => []);
  const slugSet = new Set<string>();

  for (const a of HEALTH_TIPS_ARTICLES) {
    if (a.slug && hasFullEnglishHealthTip(a)) slugSet.add(a.slug);
  }
  for (const a of dbArticles) {
    if (a.slug && hasFullEnglishHealthTip(a)) slugSet.add(a.slug);
  }

  return Array.from(slugSet).map((slug) => ({ slug }));
}

interface EnHealthTipPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: EnHealthTipPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (isMalformedSlug(slug)) notFound();

  const article = await getHealthTipBySlugAction(slug);
  if (!article || !hasFullEnglishHealthTip(article)) notFound();

  const bnUrl = `${SITE_URL}/health-tips/${article.slug}`;
  const enUrl = `${SITE_URL}/en/health-tips/${article.slug}`;
  const articleIsoDate = getArticleIsoDate(article.publishedDate);
  const ogImageUrl = article.coverImage || "/og-image.png";

  return {
    title: `${article.titleEn} | Health Club`,
    description: article.excerptEn,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    robots: DISCOVER_ROBOTS_METADATA,
    openGraph: {
      title: `${article.titleEn} | Health Club`,
      description: article.excerptEn,
      url: enUrl,
      type: "article",
      locale: SITE_LOCALE_CONFIG.en.ogLocale,
      alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
      publishedTime: articleIsoDate,
      modifiedTime: articleIsoDate,
      images: buildDiscoverOpenGraphImages(ogImageUrl, { alt: article.titleEn }),
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.titleEn} | Health Club`,
      description: article.excerptEn,
      images: buildDiscoverTwitterImages(ogImageUrl),
    },
  };
}

export default async function EnglishHealthTipDetailPage({ params }: EnHealthTipPageProps) {
  const { slug } = await params;
  if (isMalformedSlug(slug)) notFound();

  const [article, allArticles, reactionStats] = await Promise.all([
    getHealthTipBySlugAction(slug),
    getAllHealthTipsAction(),
    getArticleReactionsAction(slug),
  ]);
  if (!article || !hasFullEnglishHealthTip(article)) notFound();

  const enUrl = `${SITE_URL}/en/health-tips/${article.slug}`;
  const isoDate = getArticleIsoDate(article.publishedDate);
  const wordCount = article.contentEn.join(" ").split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(2, Math.ceil(wordCount / 180));
  const keyTakeaways = article.keyTakeawaysEn || [];

  const relatedArticles = allArticles
    .filter(
      (a) =>
        a.slug !== article.slug &&
        a.category === article.category &&
        hasFullEnglishHealthTip(a)
    )
    .slice(0, 2);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Health Tips", item: `${SITE_URL}/en/health-tips` },
        { "@type": "ListItem", position: 3, name: article.titleEn, item: enUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      headline: article.titleEn,
      description: article.excerptEn,
      url: enUrl,
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      datePublished: isoDate,
      dateModified: isoDate,
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        url: `${SITE_URL}/en/about-us`,
      },
      publisher: {
        "@type": "Organization",
        name: "Health Club",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/member-card-logo.webp`,
        },
      },
    },
  ];

  return (
    <div className="bg-background min-h-screen pb-16">
      <JsonLd data={jsonLd} />
      <ContentEngagementTracker
        contentType="health_tip"
        slug={article.slug}
        title={article.titleEn}
        category={article.category}
      />

      {/* Header Container (matches BN layout) */}
      <div className="border-b border-border/60 bg-muted/20 py-6 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Health Tips", href: "/en/health-tips" },
                { label: article.titleEn },
              ]}
            />
            <InlineLanguageLink href={`/health-tips/${article.slug}`} targetLocale="bn" />
          </div>

          <Link
            prefetch={false}
            href="/en/health-tips"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to all health tips</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Badge className="bg-primary text-white font-bold text-xs">
              {article.categoryNameEn || article.category}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
              <Clock className="h-3.5 w-3.5" />
              <span>{readMinutes} min read</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
              <Calendar className="h-3.5 w-3.5" />
              <span>{isoDate.slice(0, 10)}</span>
            </div>
          </div>

          <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-secondary dark:text-white leading-tight">
            {article.titleEn}
          </h1>

          <div className="flex items-center gap-3 pt-2">
            <div className="h-9 w-9 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
              <User className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-foreground">
                {article.authorEn || "Health Club Editorial Team"}
              </p>
              <p className="text-[11px] text-muted-foreground">
                Medically Reviewed &amp; Published by Health Club
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area (matches BN layout) */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {article.coverImage && (
          <div className="relative aspect-16/9 w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-border/80 bg-muted shadow-xs">
            <Image
              src={article.coverImage}
              alt={article.titleEn}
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
        {keyTakeaways.length > 0 && (
          <div className="p-5 sm:p-6 rounded-3xl bg-primary/5 border border-primary/20 space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold text-sm sm:text-base font-heading">
              <Sparkles className="h-4 w-4" />
              <span>Key Clinical Takeaways</span>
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
        )}

        {/* Article Body */}
        <article className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-sm sm:text-base leading-relaxed text-secondary/90 dark:text-slate-200">
          {article.contentEn.map((block, idx) => (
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

        {/* Related Health Guides */}
        {relatedArticles.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-border/80">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <h3 className="font-heading font-bold text-base sm:text-lg text-foreground">
                Related Health Guides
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
                      {rel.categoryNameEn || rel.category}
                    </Badge>
                    <Link prefetch={false} href={`/en/health-tips/${rel.slug}`}>
                      <h4 className="font-heading font-bold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {rel.titleEn}
                      </h4>
                    </Link>
                    <p className="text-[11px] text-muted-foreground line-clamp-2">
                      {rel.excerptEn}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Specialist Doctor Call to Action */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-primary/5 to-transparent border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="h-12 w-12 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0 shadow-md">
              <Stethoscope className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white">
                Book a Specialist Doctor Consultation
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Browse verified specialist doctor chamber schedules in Feni and enjoy 10–30% member discounts at partner facilities in Feni Sadar.
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/en/consultants"
            className={buttonVariants({
              className: "shrink-0 w-full sm:w-auto font-bold cursor-pointer",
            })}
          >
            <span>Find Doctors</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <MedicalDisclaimer locale="en" />
      </div>
    </div>
  );
}
