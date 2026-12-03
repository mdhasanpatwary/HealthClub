import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { HealthTipsDirectory } from "./components/HealthTipsDirectory";
import { HealthTipsQuickMatrix } from "./components/HealthTipsQuickMatrix";
import { HealthTipsFAQ } from "./components/HealthTipsFAQ";
import { HEALTH_TIPS_FAQS } from "@/data/health-tips/healthTipsFaqs";
import { MedicalDisclaimer } from "./components/MedicalDisclaimer";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { BookOpen, Stethoscope, ArrowRight, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { getAllHealthTipsAction } from "@/app/actions/healthTipsAdminActions";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { DISCOVER_ROBOTS_METADATA, buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { fitMetaDescription } from "@/lib/seo/serpSnippetsHelper";
import { SeasonalHealthAlertsSection } from "@/components/alerts/SeasonalHealthAlertsSection";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (on-demand revalidated on health tips updates)

export async function generateMetadata() {
  const title = "স্বাস্থ্য টিপস ও রোগ প্রতিরোধ | Health Tips Bangla";
  const rawDesc = "স্বাস্থ্য টিপস (Health Tips & Disease Prevention in Bangla): ডায়াবেটিস, রক্তচাপ, ডেঙ্গু, হার্ট ও স্ট্রোক প্রতিরোধের বিশেষজ্ঞ পরামর্শ ও গাইড।";
  const description = fitMetaDescription(rawDesc, 140, 155);

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(`${SITE_URL}/health-tips`, {
      bnUrl: `${SITE_URL}/health-tips`,
      enUrl: `${SITE_URL}/en/health-tips`,
    }),
    robots: DISCOVER_ROBOTS_METADATA,
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/health-tips`,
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
      "Health tips bangla",
      "স্বাস্থ্য টিপস",
      "ডায়াবেটিস নিয়ন্ত্রণ ও ডায়েট চার্ট",
      "উচ্চ রক্তচাপ কমানোর উপায়",
      "হার্ট অ্যাটাকের লক্ষণ ও ফার্স্ট এইড",
      "ডেঙ্গু জ্বর প্লাটিলেট চিকিৎসা",
      "স্ট্রোকের লক্ষণ FAST",
      "কিডনি ভালো রাখার নিয়ম",
      "ফ্যাটি লিভার দূর করার উপায়",
      "শিশুর রোগ প্রতিরোধ ক্ষমতা",
      "গ্যাস্ট্রিক ও এসিডিটি স্থায়ী সমাধান",
      "গর্ভকালীন যত্ন ও পুষ্টি",
      "থাইরয়েড হরমোন লক্ষণ",
      "হিটস্ট্রোক ফার্স্ট এইড",
      "Feni specialist doctors health guides",
      "Health Club medical blog",
    ],
  };
}

export default async function HealthTipsPage() {
  const articles = await getAllHealthTipsAction();
  const articleCards = articles.map((a) => ({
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
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: "হেলথ ক্লাব স্বাস্থ্য টিপস ও রোগ প্রতিরোধ নির্দেশিকা",
      alternateName: "Health Club Medical Health Tips & Disease Prevention Guides",
      url: `${SITE_URL}/health-tips`,
      inLanguage: ["bn-BD", "en-BD"],
      description: "রেজিস্টার্ড চিকিৎসকদের দ্বারা যাচাইকৃত স্বাস্থ্য টিপস, জরুরি প্রাথমিক চিকিৎসা ও রোগ প্রতিরোধ গাইড (Bilingual Health Tips & Prevention Guides)।",
      about: [
        { "@type": "MedicalCondition", name: "Dengue Fever" },
        { "@type": "MedicalCondition", name: "Diabetes Mellitus" },
        { "@type": "MedicalCondition", name: "Hypertension" },
        { "@type": "MedicalCondition", name: "Myocardial Infarction" },
        { "@type": "MedicalCondition", name: "Stroke" },
        { "@type": "MedicalCondition", name: "Fatty Liver Disease" },
      ],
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
      inLanguage: ["bn-BD", "en-BD"],
      mainEntity: HEALTH_TIPS_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.questionBn,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answerBn,
        },
      })),
    },
  ];

  return (
    <div className="bg-background min-h-screen pb-16">
      <JsonLd data={jsonLdData} />

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-emerald-500/5 to-background dark:from-slate-950 dark:via-slate-900 dark:to-background py-10 sm:py-16 border-b border-border/60">
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 -left-32 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold shadow-xs">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>অভিজ্ঞ চিকিৎসকদের যাচাইকৃত স্বাস্থ্য গাইড</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-extrabold text-secondary dark:text-white tracking-tight leading-tight">
            স্বাস্থ্য টিপস ও সুস্থ জীবনের নির্ভরযোগ্য গাইড
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            নিয়মিত স্বাস্থ্য সচেতনতা, বিভিন্ন ক্রনিক রোগের প্রতিরোধ, ডায়েট চার্ট ও জরুরি ফার্স্ট এইড সম্পর্কে জেনে পরিবারসহ আজীবন সুস্থ থাকুন।
          </p>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
        {/* Seasonal & Trending Health Alerts (Mobile First Carousel & Grid) */}
        <SeasonalHealthAlertsSection />

        {/* Quick Emergency & Symptom Decision Matrix */}
        <HealthTipsQuickMatrix />

        {/* Directory & All Articles */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-secondary dark:text-white">
              সকল স্বাস্থ্য আর্টিকেল ও গাইডসমূহ
            </h2>
          </div>
          <HealthTipsDirectory initialArticles={articleCards} />

          {/* Crawlable SEO Link Index for All Health Tips Guides */}
          <details className="rounded-2xl border border-border/70 bg-card p-4">
            <summary className="cursor-pointer list-none flex items-center justify-between text-xs sm:text-sm font-bold text-foreground">
              <span>সকল স্বাস্থ্য গাইড সূচিপত্র ({articleCards.length}টি আর্টিকেল)</span>
              <span className="text-xs font-semibold text-primary">সবগুলো দেখুন ▾</span>
            </summary>
            <nav aria-label="সকল স্বাস্থ্য টিপস তালিকা" className="mt-3 pt-3 border-t border-border/60">
              <ul className="flex flex-wrap gap-2">
                {articleCards.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={`/health-tips/${article.slug}`}
                      prefetch={false}
                      className="inline-block rounded-lg border border-border/70 bg-muted/40 px-2.5 py-1 text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                    >
                      {article.titleBn}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>

        {/* AEO / Voice Search Direct Answers FAQ Section */}
        <HealthTipsFAQ />

        {/* High-Viewability Sponsored Banner Unit */}
        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Doctor Consultation CTA Card */}
        <div className="rounded-3xl bg-gradient-to-r from-emerald-500/15 via-primary/10 to-transparent border border-primary/25 p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="h-14 w-14 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0 shadow-md">
              <Stethoscope className="h-7 w-7" />
            </div>
            <div className="space-y-1">
              <h3 className="font-heading font-bold text-lg sm:text-xl text-secondary dark:text-white">
                বিশেষজ্ঞ ডাক্তারের পরামর্শ প্রয়োজন?
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                ফেনীর সেরা স্পেশালিস্ট ডাক্তারদের চেম্বার শিডিউল দেখুন এবং হেলথ ক্লাব মেম্বারশিপ কার্ডে ডাক্তার ভিজিট ও প্যাথলজি টেস্টে আকর্ষণীয় ছাড় পান।
              </p>
            </div>
          </div>
          <Link
            prefetch={false}
            href="/consultants"
            className={buttonVariants({
              className: "shrink-0 w-full sm:w-auto font-bold h-11 px-6 rounded-xl cursor-pointer",
            })}
          >
            <span>ডাক্তারদের তালিকা দেখুন</span>
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        {/* Medical E-E-A-T Disclaimer */}
        <MedicalDisclaimer />
      </div>
    </div>
  );
}
