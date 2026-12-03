import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShieldCheck, Calendar, ArrowRight, Stethoscope } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { isMalformedSlug } from "@/lib/slugValidation";
import {
  getHealthTipBySlugAction,
  getAllHealthTipsAction,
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

  const article = await getHealthTipBySlugAction(slug);
  if (!article || !hasFullEnglishHealthTip(article)) notFound();

  const enUrl = `${SITE_URL}/en/health-tips/${article.slug}`;
  const isoDate = getArticleIsoDate(article.publishedDate);

  const jsonLd = {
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
  };

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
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

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <Badge className="bg-primary/10 text-primary border border-primary/20">
              {article.categoryNameEn || article.category}
            </Badge>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-primary" />
              {isoDate.slice(0, 10)}
            </span>
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-foreground leading-tight">
            {article.titleEn}
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed">{article.excerptEn}</p>
        </header>

        <section className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-4 text-sm sm:text-base text-foreground/90 leading-relaxed">
          {article.contentEn.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <Stethoscope className="h-4 w-4" />
              <span>Consult a Specialist in Feni</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Find verified doctors and get 10-30% member discounts on prescribed lab tests in Feni Sadar.
            </p>
          </div>
          <Link
            href="/en/consultants"
            prefetch={false}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark transition-colors"
          >
            <span>Find Doctors</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>

        <footer className="pt-4 border-t border-border/80 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>
              Medically Reviewed by{" "}
              <Link href="/en/about-us" prefetch={false} className="font-bold text-foreground underline">
                Health Club Editorial Team
              </Link>
            </span>
          </span>
          <Link href="/en/editorial-policy" prefetch={false} className="hover:underline text-primary font-semibold">
            Editorial Policy
          </Link>
        </footer>
      </article>
    </div>
  );
}
