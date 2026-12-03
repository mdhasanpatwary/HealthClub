import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: TITLE,
    url: PAGE_URL,
    description: DESC,
    inLanguage: SITE_LOCALE_CONFIG.en.schemaInLanguage,
    reviewedBy: {
      "@type": "Organization",
      name: "Health Club Editorial Team",
      url: `${SITE_URL}/en/about-us`,
    },
  };

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Health Tips" },
            ]}
          />
          <InlineLanguageLink href="/health-tips" targetLocale="bn" />
        </div>

        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Disease Prevention &amp; Wellness ({readyEnArticles.length} Guides)</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
            Health Tips &amp; Disease Prevention Guides
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Evidence-based clinical health guides reviewed by the{" "}
            <strong className="text-foreground">Health Club Editorial Team</strong> covering diabetes, hypertension, dengue, cardiac emergencies, and family nutrition.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {readyEnArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/en/health-tips/${article.slug}`}
              prefetch={false}
              className="group rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:shadow-xs p-5 flex flex-col justify-between gap-4 transition-all"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  <Badge variant="outline" className="text-[11px] font-semibold">
                    {article.categoryNameEn || article.category}
                  </Badge>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 text-primary" />
                    5 min read
                  </span>
                </div>
                <h2 className="font-heading text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                  {article.titleEn}
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                  {article.excerptEn}
                </p>
              </div>
              <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary">
                <span>Read Full Guide</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        <footer className="pt-4 border-t border-border/80 flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Medically Reviewed by Health Club Editorial Team
          </span>
          <Link href="/en/consultants" prefetch={false} className="font-semibold text-primary hover:underline">
            Find Doctors in Feni →
          </Link>
        </footer>
      </div>
    </div>
  );
}
