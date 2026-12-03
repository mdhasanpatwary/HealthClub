import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Pill,
  ShieldCheck,
  HelpCircle,
  AlertTriangle,
  ShieldAlert,
  BookOpen,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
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
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Medicine Guide" },
              ]}
            />
            <InlineLanguageLink href="/medicines" targetLocale="bn" />
          </div>

          <header className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-semibold">
              <Pill className="h-4 w-4" />
              <span>Bangladesh Essential Medicine &amp; Generic Library</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
              Medicine Uses, Dosage &amp; Side Effects Directory
            </h1>

            {/* GEO BLUF Direct Answer Capsule (matching /medicines) */}
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5 text-left text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-1.5 shadow-xs">
              <div className="flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wider text-primary">
                <BookOpen className="h-4 w-4 text-primary shrink-0" />
                <span>Verified Clinical Medication Overview</span>
              </div>
              <p>
                Doctor-reviewed clinical reference covering {medicines.length}+ essential generics and leading Bangladeshi pharmaceutical brands, including adult/pediatric dosing, food timing, and safety cautions. Reviewed by the{" "}
                <strong className="text-foreground">Health Club Editorial Team</strong>.
              </p>
            </div>
          </header>

          {/* Mandatory Medical Safety Alert Banner (matching /medicines) */}
          <div className="rounded-2xl border-2 border-red-500/40 bg-gradient-to-r from-red-500/10 via-amber-500/10 to-red-500/5 p-5 shadow-xs">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-red-500/20 p-2.5 text-red-600 dark:text-red-400 shrink-0">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <div className="space-y-1.5 flex-1">
                <h2 className="font-heading text-lg font-bold text-red-700 dark:text-red-400">
                  Medical Safety Alert: Never Self-Medicate Prescription Drugs
                </h2>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                  Do not take antibiotics or prescription medications without consulting a registered doctor. This reference is for patient awareness and does not replace a licensed physician&apos;s prescription.
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Browse verified specialists in our{" "}
                  <Link prefetch={false} href="/en/consultants" className="text-primary font-bold underline">
                    Consultants Directory
                  </Link>
                  . Health Club members receive <strong>10-30% discounts</strong> at contracted Feni Sadar partner labs.
                </p>
              </div>
            </div>
          </div>

          {/* Category Jump Chips */}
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

          {/* Searchable Interactive Medicine Directory (supports ?search= & ?q=) */}
          <Suspense fallback={<div className="h-96 animate-pulse bg-muted/20 rounded-2xl" />}>
            <EnMedicinesDirectory
              medicines={enMedicineCards}
              categories={orderedCategories}
              categoryLabels={MEDICINE_CATEGORY_LABELS_EN}
            />
          </Suspense>

          <AdSenseUnit variant="banner" format="horizontal" />

          {/* Safety Disclaimer & Feni Sadar Partner Note */}
          <section className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
                <AlertTriangle className="h-4 w-4" />
                <span>Clinical Safety &amp; Pharmacy Discount Scope</span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                This library is for patient education and does not replace a registered physician&apos;s prescription. Health Club partner pharmacy and diagnostic discounts (10-30% on diagnostics/hospitals, 5-10% at partner pharmacies) apply exclusively at contracted facilities in{" "}
                <strong className="text-foreground">Feni Sadar</strong>.
              </p>
            </div>
            <Link
              href="/partner-hospitals"
              prefetch={false}
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark transition-colors"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>View Partner Facilities</span>
            </Link>
          </section>

          {/* English FAQs */}
          <section id="faq-section" className="space-y-4">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
              <HelpCircle className="h-4 w-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EN_MEDICINES_HUB_FAQS.map((faq, idx) => (
                <div key={idx} className="rounded-2xl border border-border/70 bg-card p-5 space-y-2">
                  <h3 className="font-heading text-sm sm:text-base font-bold text-foreground">
                    {faq.qEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {faq.aEn}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
