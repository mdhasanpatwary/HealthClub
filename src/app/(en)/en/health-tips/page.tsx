import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight, ShieldCheck, Stethoscope } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { buttonVariants } from "@/components/ui/button";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { SeasonalHealthAlertsSection } from "@/components/alerts/SeasonalHealthAlertsSection";
import { HealthTipsQuickMatrix } from "@/app/(bn)/health-tips/components/HealthTipsQuickMatrix";
import { HealthTipsDirectory } from "@/app/(bn)/health-tips/components/HealthTipsDirectory";
import { HealthTipsFAQ } from "@/app/(bn)/health-tips/components/HealthTipsFAQ";
import { MedicalDisclaimer } from "@/app/(bn)/health-tips/components/MedicalDisclaimer";
import { HEALTH_TIPS_FAQS } from "@/data/health-tips/healthTipsFaqs";
import { getAllHealthTipsAction } from "@/app/actions/healthTipsAdminActions";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { DISCOVER_ROBOTS_METADATA, buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

export const dynamic = "force-static";
export const revalidate = false;

const PAGE_URL = `${SITE_URL}/en/health-tips`;
const BN_URL = `${SITE_URL}/health-tips`;
const TITLE = "Health Tips & Disease Prevention Guides | Health Club";
const DESC =
  "Evidence-based English health tips on diabetes control, blood pressure, dengue fever, heart attack first aid, stroke FAST signs & nutrition.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: buildCanonicalAlternates(PAGE_URL, { bnUrl: BN_URL, enUrl: PAGE_URL }),
  robots: DISCOVER_ROBOTS_METADATA,
  openGraph: {
    title: TITLE,
    description: DESC,
    url: PAGE_URL,
    siteName: "Health Club Feni",
    type: "website",
    locale: SITE_LOCALE_CONFIG.en.ogLocale,
    alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default async function EnglishHealthTipsPage() {
  const articles = await getAllHealthTipsAction();
  const readyEnArticles = articles.filter(
    (a) => Boolean(a.titleEn?.trim() && a.contentEn && a.contentEn.length > 0)
  );

  const articleCards = readyEnArticles.map((a) => ({
    slug: a.slug,
    titleBn: a.titleBn,
    titleEn: a.titleEn,
    excerptBn: a.excerptBn.length > 170 ? `${a.excerptBn.slice(0, 167).trimEnd()}...` : a.excerptBn,
    excerptEn: a.excerptEn.length > 150 ? `${a.excerptEn.slice(0, 147).trimEnd()}...` : a.excerptEn,
    category: a.category,
    categoryNameBn: a.categoryNameBn,
    readTimeBn: a.readTimeBn,
    authorBn: a.authorBn,
    authorEn: a.authorEn,
  }));

  const jsonLdData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Health Tips", item: PAGE_URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: TITLE,
      url: PAGE_URL,
      description: DESC,
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      reviewedBy: {
        "@type": "Organization",
        name: "Health Club Editorial Team",
        url: `${SITE_URL}/en/about-us`,
      },
      publisher: {
        "@type": "Organization",
        name: "Health Club",
        url: SITE_URL,
        logo: `${SITE_URL}/icon.png`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
      mainEntity: HEALTH_TIPS_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.questionEn,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answerEn,
        },
      })),
    },
  ];

  return (
    <div className="bg-background min-h-screen pb-16">
      <JsonLd data={jsonLdData} />

      {/* Hero Header (matches BN layout) */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-emerald-500/5 to-background dark:from-slate-950 dark:via-slate-900 dark:to-background py-10 sm:py-16 border-b border-border/60">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 -left-32 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Health Tips" },
              ]}
            />
            <InlineLanguageLink href="/health-tips" targetLocale="bn" />
          </div>

          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold shadow-xs">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Medically Reviewed Health Guides ({readyEnArticles.length} Guides)</span>
            </div>

            <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-secondary dark:text-white tracking-tight leading-tight">
              Health Tips &amp; Disease Prevention Guides
            </h1>

            <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Evidence-based clinical guides on chronic disease prevention, diet charts, and emergency first aid reviewed by the Health Club Editorial Team.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Sections (matches BN layout) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
        <SeasonalHealthAlertsSection locale="en" />

        <HealthTipsQuickMatrix locale="en" />

        {/* Directory & All Articles */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-secondary dark:text-white">
              All Health Articles &amp; Clinical Guides
            </h2>
          </div>
          <HealthTipsDirectory initialArticles={articleCards} locale="en" />

          {/* Crawlable SEO Link Index for All English Health Tips Guides */}
          <details className="rounded-2xl border border-border/70 bg-card p-4">
            <summary className="cursor-pointer list-none flex items-center justify-between text-xs sm:text-sm font-bold text-foreground">
              <span>All Health Guides Index ({articleCards.length} Articles)</span>
              <span className="text-xs font-semibold text-primary">View All ▾</span>
            </summary>
            <nav aria-label="All English Health Tips List" className="mt-3 pt-3 border-t border-border/60">
              <ul className="flex flex-wrap gap-2">
                {articleCards.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`/en/health-tips/${article.slug}`}
                      prefetch={false}
                      className="inline-block rounded-lg border border-border/70 bg-muted/40 px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                    >
                      {article.titleEn}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>

        <HealthTipsFAQ locale="en" />

        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Doctor Consultation CTA Card */}
        <div className="rounded-3xl bg-gradient-to-r from-emerald-500/15 via-primary/10 to-transparent border border-primary/25 p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="h-14 w-14 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0 shadow-md">
              <Stethoscope className="h-7 w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-lg sm:text-xl text-secondary dark:text-white">
                Need Specialist Doctor Consultation?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                Browse verified specialist doctor chamber schedules in Feni and enjoy a 10–30% member discount on diagnostic tests at partner hospitals.
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/en/consultants"
            className={buttonVariants({
              className: "shrink-0 w-full sm:w-auto font-bold h-11 px-6 rounded-xl cursor-pointer",
            })}
          >
            <span>Browse Doctors</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <MedicalDisclaimer locale="en" />
      </div>
    </div>
  );
}
