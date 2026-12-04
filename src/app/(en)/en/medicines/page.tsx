import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Pill,
  HelpCircle,
  ShieldAlert,
  BookOpen,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { getAllMedicines } from "@/dal/medicineQueries";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import {
  MEDICINE_CATEGORY_LABELS_EN,
  EN_MEDICINES_HUB_FAQS,
  buildEnMedicinesHubJsonLd,
  toEnMedicineCardItem,
} from "@/lib/seo/enMedicineSeo";
import type { MedicineGuideItem } from "@/types/medicineGuide";
import { EnMedicinesDirectory } from "./components/EnMedicinesDirectory";
import { PediatricDoseCalculator } from "@/app/(bn)/medicines/components/PediatricDoseCalculator";
import { MedicineSafeUsageRules } from "@/app/(bn)/medicines/components/MedicineSafeUsageRules";
import { MedicineHomeBoxGuide } from "@/app/(bn)/medicines/components/MedicineHomeBoxGuide";

export const dynamic = "force-static";
export const revalidate = false;

const enHubUrl = `${SITE_URL}/en/medicines`;
const bnHubUrl = `${SITE_URL}/medicines`;

export const metadata: Metadata = {
  title: "Medicine Guide BD: Uses, Dosage & Side Effects | Health Club",
  description:
    "Browse 110+ essential Bangladesh medicines & generic molecules: Napa, Sergel, Seclo, Monas, Azithromycin uses, dosage, pregnancy safety & side effects.",
  alternates: buildCanonicalAlternates(enHubUrl, { bnUrl: bnHubUrl, enUrl: enHubUrl }),
  openGraph: {
    title: "Bangladesh Medicine Guide: Generic & Brand Uses, Dosage & Safety",
    description:
      "Evidence-based reference guide covering 110+ everyday medicines in Bangladesh: uses, adult & child dosing, side effects, and pregnancy safety categories.",
    url: enHubUrl,
    siteName: "Health Club Feni",
    type: "website",
    locale: "en_BD",
    alternateLocale: ["bn_BD"],
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Medicine Uses, Dosage & Side Effects BD | Health Club",
    description:
      "110+ essential Bangladesh medications with adult/pediatric dosing, side effects & pregnancy safety categories.",
    images: DEFAULT_TWITTER_IMAGES,
  },
  keywords: [
    "bangladesh medicine guide english",
    "napa extra uses and dosage",
    "sergel 20 uses and side effects",
    "monas 10 dosage bangladesh",
    "medicine price and dosage bd",
    "Health Club medicine directory",
  ],
};

const HIGH_SEARCH_TOPICS_EN = [
  {
    categoryTitle: "Painkillers & Fever",
    items: [
      { nameEn: "Napa & Ace (Paracetamol)", slug: "paracetamol", query: "Safe for fever & dengue" },
      { nameEn: "Napa Extra & Ace Plus", slug: "paracetamol-caffeine", query: "Migraine & severe headache" },
      { nameEn: "Flexi & Aclac (Aceclofenac)", slug: "aceclofenac", query: "Joint & muscle pain" },
    ],
  },
  {
    categoryTitle: "Gastric, Acidity & Ulcer",
    items: [
      { nameEn: "Sergel & Maxpro (Esomeprazole)", slug: "esomeprazole", query: "GERD & before-breakfast rule" },
      { nameEn: "Seclo & Losectil (Omeprazole)", slug: "omeprazole", query: "Ulcer & heartburn relief" },
      { nameEn: "Pantonix (Pantoprazole)", slug: "pantoprazole", query: "Gastric protection with NSAIDs" },
    ],
  },
  {
    categoryTitle: "Allergy, Sneezing & Itching",
    items: [
      { nameEn: "Alatrol & Cetriz (Cetirizine)", slug: "cetirizine", query: "OTC for sneezing & hives" },
      { nameEn: "Fexo (Fexofenadine 120)", slug: "fexofenadine", query: "Non-sedative (non-drowsy)" },
      { nameEn: "Bilaxten (Bilastine)", slug: "bilastine", query: "Empty-stomach dosing rule" },
    ],
  },
  {
    categoryTitle: "Vitamins & Nutrition",
    items: [
      { nameEn: "Filwel Gold (A to Z)", slug: "multivitamin-multimineral", query: "Fatigue & weakness support" },
      { nameEn: "Calbo-D (Calcium + D3)", slug: "calcium-vitamin-d3", query: "Bone & dental protection" },
      { nameEn: "E-Cap 400 (Vitamin E)", slug: "vitamin-e", query: "Skin, hair & muscle cramps" },
    ],
  },
];

export default async function EnglishMedicinesHubPage() {
  const medicines = await getAllMedicines();
  const jsonLd = buildEnMedicinesHubJsonLd(medicines);
  const enMedicineCards = medicines.map(toEnMedicineCardItem);

  const countByCategory = new Map<MedicineGuideItem["category"], number>();
  for (const med of medicines) {
    countByCategory.set(med.category, (countByCategory.get(med.category) || 0) + 1);
  }

  const orderedCategories = (
    Object.keys(MEDICINE_CATEGORY_LABELS_EN) as MedicineGuideItem["category"][]
  )
    .filter((cat) => (countByCategory.get(cat) ?? 0) > 0)
    .map((cat) => ({
      id: cat,
      labelEn: MEDICINE_CATEGORY_LABELS_EN[cat],
    }));

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Medicine Guide" },
            ]}
          />
          <InlineLanguageLink href="/medicines" targetLocale="bn" />
        </div>

        {/* Hero Section (matches BN layout) */}
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold">
            <Pill className="h-4 w-4" />
            <span>Bangladesh Essential Medicine &amp; Generic Library</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            Medicine Uses, Dosage &amp; Side Effects Directory
          </h1>

          {/* GEO BLUF Direct Answer Capsule */}
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5 text-left text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-1.5 shadow-xs">
            <div className="flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wider text-primary">
              <BookOpen className="h-4 w-4 text-primary shrink-0" />
              <span>Verified Medical Information Overview (BLUF)</span>
            </div>
            <p>
              Millions in Bangladesh take medicines daily for fever, acidity, asthma, and allergies. Knowing the exact dose, food timing, and potential side effects is essential for safe recovery. Below is a clinically reviewed reference covering {medicines.length}+ essential generics and leading Bangladeshi brands.
            </p>
          </div>
        </header>

        {/* Mandatory Medical Safety Alert Banner (matches BN layout) */}
        <div className="rounded-2xl border-2 border-red-500/40 bg-gradient-to-r from-red-500/10 via-amber-500/10 to-red-500/5 p-5 shadow-xs">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-red-500/20 p-2.5 text-red-600 dark:text-red-400 shrink-0">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div className="space-y-1.5 flex-1">
              <h2 className="font-heading text-lg font-bold text-red-700 dark:text-red-400">
                Urgent Health Warning: Never Self-Medicate Prescription Drugs
              </h2>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                Never take antibiotics or prescription medications without a registered physician&apos;s advice. This reference is for public health awareness and safe usage guidance—it does not replace a doctor&apos;s prescription.
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Find specialist doctors and chamber schedules in our{" "}
                <Link prefetch={false} href="/en/consultants" className="text-primary font-bold underline">
                  Consultants Directory
                </Link>
                . Health Club members receive a <strong>10-30% member discount</strong> at partner labs in Feni Sadar.
              </p>
            </div>
          </div>
        </div>

        {/* Top High-Search Quick Hub (matches BN layout) */}
        <section aria-label="Top searched essential medicines" className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              Top Searched Essential Medicines &amp; Dosage Guides
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HIGH_SEARCH_TOPICS_EN.map((topic, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                    {topic.categoryTitle}
                  </h3>
                  <Badge variant="outline" className="text-[10px] px-2 py-0 border-primary/30 text-primary">
                    Popular
                  </Badge>
                </div>
                <div className="space-y-2">
                  {topic.items.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/en/medicines/${item.slug}`}
                      prefetch={false}
                      className="block p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors group"
                    >
                      <div className="flex items-start gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 group-hover:text-primary">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{item.nameEn}</span>
                      </div>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 pl-5 block">
                        {item.query}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Category Jump Chips + Searchable Interactive Medicine Directory */}
        <section aria-label="Medicine directory and search" className="space-y-4">
          <nav aria-label="Medicine categories" className="flex flex-wrap gap-2">
            {orderedCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#cat-${cat.id}`}
                className="px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:border-primary/40 hover:text-primary text-xs font-semibold text-foreground transition-colors"
              >
                {cat.labelEn}
              </a>
            ))}
          </nav>

          <Suspense fallback={<div className="h-96 animate-pulse bg-muted/20 rounded-2xl" />}>
            <EnMedicinesDirectory
              medicines={enMedicineCards}
              categories={orderedCategories}
              categoryLabels={MEDICINE_CATEGORY_LABELS_EN}
            />
          </Suspense>
        </section>

        {/* Interactive Pediatric Dose Calculator Widget */}
        <section aria-label="Pediatric paracetamol syrup dose calculator">
          <PediatricDoseCalculator locale="en" />
        </section>

        {/* Golden Rules of Safe Medication */}
        <MedicineSafeUsageRules locale="en" />

        {/* Essential Home Medicine Box Guide */}
        <MedicineHomeBoxGuide locale="en" />

        {/* High-Viewability Sponsored Banner Unit */}
        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Frequently Asked Questions Section (matches BN layout) */}
        <section id="faq-section" className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase">
              <HelpCircle className="h-4 w-4" />
              <span>Medicine Questions &amp; Answers</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
              Frequently Asked Questions About Medicines (FAQ)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
            {EN_MEDICINES_HUB_FAQS.map((faq, idx) => (
              <Card key={idx} className="border border-slate-200 dark:border-slate-800 bg-card">
                <CardContent className="p-5 space-y-2">
                  <h3 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100 flex items-start gap-2">
                    <span className="text-primary font-bold text-lg leading-none shrink-0">Q.</span>
                    <span>{faq.qEn}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-5">
                    {faq.aEn}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Editorial Policy & Attribution */}
        <footer className="text-center text-xs text-slate-500 dark:text-slate-400 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-1">
          <p>
            Medical Information Reviewed by:{" "}
            <strong className="text-slate-700 dark:text-slate-300">Health Club Editorial Team</strong>
          </p>
          <p>
            Sources: DGHS Bangladesh, British National Formulary (BNF) &amp; World Health Organization (WHO) Guidelines.
          </p>
        </footer>
      </div>
    </div>
  );
}
