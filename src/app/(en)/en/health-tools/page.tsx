import type { Metadata } from "next";
import Link from "next/link";
import { Calculator, ArrowRight, Languages, Sparkles } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { HealthToolsTabNav } from "@/app/(bn)/health-tools/components/HealthToolsTabNav";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { EN_HEALTH_TOOLS } from "@/lib/seo/enHealthToolsData";

export const dynamic = "force-static";
export const revalidate = false;

const enHubUrl = `${SITE_URL}/en/health-tools`;
const bnHubUrl = `${SITE_URL}/health-tools`;

export const metadata: Metadata = {
  title: "Free Medical Calculators & Health Tools | Health Club BD",
  description:
    "9 free interactive clinical calculators: South Asian BMI, Blood Pressure, Blood Sugar Converter, BMR Calories, Water Intake, Pregnancy EDD, Ovulation & Child Growth.",
  alternates: buildCanonicalAlternates(enHubUrl, { bnUrl: bnHubUrl, enUrl: enHubUrl }),
  openGraph: {
    title: "Free Clinical Health Calculators & Evaluators | Health Club Feni",
    description:
      "Interactive BMI, blood pressure, blood glucose converter, calorie/BMR, hydration, pregnancy EDD, ovulation, child growth & biological body age tools.",
    url: enHubUrl,
    siteName: "Health Club Feni",
    type: "website",
    locale: "en_BD",
    alternateLocale: ["bn_BD"],
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Health Tools & Medical Calculators | Health Club",
    description:
      "Calculate South Asian BMI, BP stage, HbA1c glucose conversion, Pregnancy EDD & WHO Child Growth instantly.",
    images: DEFAULT_TWITTER_IMAGES,
  },
};

export default function EnglishHealthToolsHubPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
        { "@type": "ListItem", position: 2, name: "Health Tools (EN)", item: enHubUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Free Interactive Medical & Health Calculators",
      description:
        "9 clinical self-assessment calculators engineered around WHO South Asian, AHA, and ADA thresholds.",
      inLanguage: "en-BD",
      url: enHubUrl,
      publisher: { "@type": "Organization", name: "Health Club Feni", url: SITE_URL },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: EN_HEALTH_TOOLS.length,
        itemListElement: EN_HEALTH_TOOLS.map((t, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: t.titleEn,
          url: `${enHubUrl}/${t.slug}`,
        })),
      },
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Health Tools (EN)" },
              ]}
            />
            <Link
              href="/health-tools"
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors"
            >
              <Languages className="h-3.5 w-3.5 text-primary" />
              <span>বাংলা সংস্করণ দেখুন</span>
            </Link>
          </div>

          <header className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
              <Calculator className="h-3.5 w-3.5" />
              <span>Interactive Health Calculators (English Edition)</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Free Clinical Health Tools &amp; Medical Calculators
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Evidence-based digital health tools calibrated for Bangladeshi &amp; South Asian clinical thresholds (WHO, AHA, ADA, and Naegele&apos;s obstetric standards).
            </p>
          </header>

          <HealthToolsTabNav activeTool="all" locale="en" />

          <section
            id="overview"
            className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/25 p-5 sm:p-6 space-y-2"
          >
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>Clinical Overview</span>
            </div>
            <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
              Use these 9 instant health calculators to check South Asian BMI, screen hypertension and diabetes thresholds, convert lab glucose units (mmol/L ⇄ mg/dL), track pregnancy EDD and fertile days, verify child weight-for-age, and estimate daily calorie and water targets.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {EN_HEALTH_TOOLS.map((tool) => (
              <Link
                key={tool.slug}
                href={`/en/health-tools/${tool.slug}`}
                prefetch={false}
                className="group rounded-2xl border border-border/80 bg-card hover:border-primary/40 hover:shadow-xs p-5 flex flex-col justify-between gap-4 transition-all"
              >
                <div className="space-y-2">
                  <Badge variant="outline" className="text-[10px] font-semibold">
                    {tool.badgeEn}
                  </Badge>
                  <h2 className="font-heading text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {tool.titleEn}
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {tool.taglineEn}
                  </p>
                </div>
                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs font-semibold text-primary">
                  <span>Open Calculator</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </section>
        </div>
      </main>
    </>
  );
}
