import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { ContentEngagementTracker } from "@/components/analytics/ContentEngagementTracker";
import {
  getAllMedicineSlugs,
  getMedicineBySlug,
  getRelatedMedicines,
} from "@/dal/medicineQueries";
import { resolveCanonicalMedicineSlug, MEDICINE_SLUG_ALIASES } from "@/data/medicineSlugAliases";
import { fitMetaDescription, fitMetaTitle } from "@/lib/seo/serpSnippetsHelper";
import { MedicineSafetyAlert } from "../components/MedicineSafetyAlert";
import { MedicineDosageTable } from "../components/MedicineDosageTable";
import { MedicineSideEffectsSection } from "../components/MedicineSideEffectsSection";
import { MedicineQuickFacts } from "../components/MedicineQuickFacts";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import {
  Pill,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  Stethoscope,
  ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Pure static SSG: all medicine guides pre-rendered at build time (0 ISR writes)
export const revalidate = false;
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getAllMedicineSlugs();
  const slugSet = new Set<string>(slugs);

  for (const [alias, target] of Object.entries(MEDICINE_SLUG_ALIASES)) {
    if (alias && alias.trim().length > 1) {
      slugSet.add(alias);
    }
    if (target && target.trim().length > 1) {
      slugSet.add(target);
    }
  }

  return Array.from(slugSet).map((slug) => ({ slug }));
}

interface MedicinePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: MedicinePageProps) {
  const { slug } = await params;
  const canonicalSlug = resolveCanonicalMedicineSlug(slug);
  const targetSlug = canonicalSlug || slug;
  const medicine = await getMedicineBySlug(targetSlug);
  if (!medicine) notFound();

  const primaryBrandBn = medicine.brandNamesBn[0]?.split("(")[0]?.trim() || medicine.genericNameBn.split("(")[0]?.trim();
  const primaryBrandEn = medicine.brandNamesEn[0]?.split("(")[0]?.trim() || medicine.genericNameEn.split("(")[0]?.trim();
  const cleanGenericEn = medicine.genericNameEn.split("(")[0]?.trim();

  const titleEnPart = primaryBrandEn === cleanGenericEn
    ? cleanGenericEn
    : `${primaryBrandEn} (${cleanGenericEn})`;

  // High-CTR 3-Part Bilingual Title Formula strictly <= 60 characters:
  // Catches Bengali + English intent: "uses", "dosage", "side effects", "এর কাজ কি", "খাওয়ার নিয়ম"
  const candidate0 = `${primaryBrandBn} খাওয়ার নিয়ম ও ডোজ | ${primaryBrandEn} Uses & Dosage`;
  const candidate1 = `${primaryBrandBn} এর কাজ কি ও নিয়ম | ${primaryBrandEn} Uses`;
  const candidate2 = `${primaryBrandBn} খাওয়ার নিয়ম | ${primaryBrandEn} Uses & Dosage`;
  const candidate3 = `${primaryBrandBn} ডোজ ও নিয়ম | ${primaryBrandEn} Uses`;
  const candidate4 = `${primaryBrandBn} খাওয়ার নিয়ম | ${primaryBrandEn}`;

  const metaTitle = candidate0.length <= 60
    ? candidate0
    : candidate1.length <= 60
    ? candidate1
    : candidate2.length <= 60
    ? candidate2
    : candidate3.length <= 60
    ? candidate3
    : candidate4.length <= 60
    ? candidate4
    : fitMetaTitle(`${primaryBrandBn} | ${primaryBrandEn} Uses & Dosage`, 60);

  const rawDesc = `${primaryBrandBn} (${titleEnPart}): Uses, dosage, side effects & pregnancy safety in Bangladesh. খাওয়ার নিয়ম ও ফার্মেসিতে ১০-৩০% ছাড়।`;
  const metaDesc = fitMetaDescription(rawDesc, 140, 155);

  return {
    title: metaTitle,
    description: metaDesc,
    alternates: buildCanonicalAlternates(`${SITE_URL}/medicines/${medicine.slug}`, {
      bnUrl: `${SITE_URL}/medicines/${medicine.slug}`,
      enUrl: `${SITE_URL}/en/medicines/${medicine.slug}`,
    }),
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      url: `${SITE_URL}/medicines/${medicine.slug}`,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "article",
      publishedTime: medicine.publishedDate,
      modifiedTime: medicine.lastUpdatedDate,
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDesc,
      images: DEFAULT_TWITTER_IMAGES,
    },
    keywords: [
      primaryBrandBn,
      primaryBrandEn,
      `${primaryBrandEn} uses`,
      `${primaryBrandEn} dosage`,
      `${primaryBrandEn} side effects`,
      `${primaryBrandEn} price in bangladesh`,
      `${primaryBrandEn} tablet bangla`,
      medicine.genericNameBn,
      medicine.genericNameEn,
      `${cleanGenericEn} uses and side effects`,
      ...medicine.brandNamesBn,
      ...medicine.brandNamesEn,
      `${medicine.genericNameEn} dosage bangla`,
      `${primaryBrandBn} খাওয়ার নিয়ম`,
      `${primaryBrandBn} পার্শ্বপ্রতিক্রিয়া`,
      "ওষুধের সঠিক মাত্রা",
    ],
  };
}

export default async function MedicineDetailPage({ params }: MedicinePageProps) {
  const { slug } = await params;
  const canonicalSlug = resolveCanonicalMedicineSlug(slug);
  if (canonicalSlug && canonicalSlug !== slug) {
    permanentRedirect(`/medicines/${canonicalSlug}`);
  }

  const medicine = await getMedicineBySlug(slug);
  if (!medicine) notFound();

  const relatedMedicines = await getRelatedMedicines(medicine.slug, medicine.category, 3);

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
          name: "ওষুধ গাইড",
          item: `${SITE_URL}/medicines`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: medicine.genericNameBn,
          item: `${SITE_URL}/medicines/${medicine.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      headline: `${medicine.genericNameBn} খাওয়ার নিয়ম, ডোজ ও পার্শ্বপ্রতিক্রিয়া`,
      alternateHeadline: `${medicine.genericNameEn} (${medicine.brandNamesEn[0] || medicine.genericNameEn}) Uses, Dosage & Side Effects`,
      description: medicine.blufAnswerEn
        ? `${medicine.blufAnswerBn} ${medicine.blufAnswerEn}`
        : medicine.blufAnswerBn,
      inLanguage: ["bn-BD", "en-BD"],
      url: `${SITE_URL}/medicines/${medicine.slug}`,
      datePublished: medicine.publishedDate,
      dateModified: medicine.lastUpdatedDate,
      about: {
        "@type": "Drug",
        name: medicine.genericNameEn,
        alternateName: [medicine.genericNameBn, ...medicine.brandNamesEn],
        activeIngredient: medicine.genericNameEn,
        dosageForm: medicine.availableFormsBn.join(", "),
        prescriptionStatus: medicine.prescriptionRequired
          ? "https://schema.org/PrescriptionOnly"
          : "https://schema.org/OTC",
        warning: medicine.mandatoryMedicalWarningBn,
        pregnancyCategory: `FDA Category ${medicine.pregnancyCategory}`,
        indication: medicine.indicationsBn.map((ind, idx) => ({
          "@type": "MedicalIndication",
          name: ind,
          ...(medicine.indicationsEn?.[idx] ? { alternateName: medicine.indicationsEn[idx] } : {}),
        })),
      },
      reviewedBy: {
        "@type": "Organization",
        name: medicine.reviewerBn,
        url: `${SITE_URL}/about-us`,
      },
      publisher: {
        "@type": "Organization",
        name: "Health Club",
        url: SITE_URL,
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["#medicine-bluf-summary", "#medicine-dosage-section"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: ["bn-BD", "en-BD"],
      mainEntity: medicine.faqs.flatMap((faq) => [
        {
          "@type": "Question",
          name: faq.questionBn,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answerBn,
          },
        },
        ...(faq.questionEn && faq.answerEn
          ? [
              {
                "@type": "Question",
                name: faq.questionEn,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answerEn,
                },
              },
            ]
          : []),
      ]),
    },
  ];

  return (
    <article className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <JsonLd data={jsonLdData} />
      <ContentEngagementTracker
        contentType="medicine"
        slug={medicine.slug}
        title={medicine.brandNamesBn?.[0] || medicine.genericNameBn || medicine.genericNameEn}
        category={medicine.category}
      />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
            <Link prefetch={false} href="/" className="hover:text-primary transition-colors">
              হোম
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link prefetch={false} href="/medicines" className="hover:text-primary transition-colors">
              ওষুধ গাইড
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-slate-900 dark:text-slate-100 font-medium truncate max-w-[200px] sm:max-w-none">
              {medicine.genericNameBn}
            </span>
          </nav>
          <InlineLanguageLink
            href={`/en/medicines/${medicine.slug}`}
            targetLocale="en"
          />
        </div>

        {/* Header Section */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-xs border-primary/40 text-primary bg-primary/5">
              {medicine.categoryNameBn}
            </Badge>
            <Badge variant={medicine.prescriptionRequired ? "destructive" : "secondary"} className="text-xs font-medium">
              {medicine.prescriptionRequired ? "প্রেসক্রিপশন অনলি (Rx)" : "ওটিসি (OTC)"}
            </Badge>
            <Badge variant="outline" className="text-xs text-amber-700 dark:text-amber-400 border-amber-500/40 bg-amber-500/5">
              প্রেগন্যান্সি ক্যাটাগরি {medicine.pregnancyCategory}
            </Badge>
          </div>

          <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            {medicine.genericNameBn} খাওয়ার নিয়ম, বয়স ভিত্তিক ডোজ ও পার্শ্বপ্রতিক্রিয়া
          </h1>
          <p className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-400">
            {medicine.genericNameEn}
            {medicine.brandNamesEn[0] ? ` (${medicine.brandNamesEn[0]})` : ""} — Uses, Dosage, Side Effects &amp; Safety
          </p>

          {/* Popular Brands Tags (Bengali + English Mixed Search Alignment) */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              বাংলাদেশে পরিচিত ব্র্যান্ড নাম (Popular Brands):
            </span>
            {medicine.brandNamesBn.map((brand, idx) => {
              const brandEn = medicine.brandNamesEn[idx];
              const displayLabel =
                brandEn && !brand.toLowerCase().includes(brandEn.toLowerCase())
                  ? `${brand} (${brandEn})`
                  : brand;
              return (
                <span
                  key={idx}
                  className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80"
                >
                  {displayLabel}
                </span>
              );
            })}
            {medicine.brandNamesEn.slice(medicine.brandNamesBn.length).map((extraEn, idx) => (
              <span
                key={`en-${idx}`}
                className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80"
              >
                {extraEn}
              </span>
            ))}
          </div>
        </header>

        {/* Mandatory Medical Safety Alert Banner */}
        <MedicineSafetyAlert
          mandatoryWarning={medicine.mandatoryMedicalWarningBn}
          prescriptionRequired={medicine.prescriptionRequired}
          otcStatus={medicine.otcStatusBn}
          pregnancyCategory={medicine.pregnancyCategory}
          pregnancySafety={medicine.pregnancyLactationSafetyBn}
        />

        {/* GEO BLUF Direct Answer Capsule (Position Zero / Google AI Overviews) */}
        <section
          id="medicine-bluf-summary"
          aria-label="এক নজরে ওষুধ নির্দেশিকা"
          className="rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6 space-y-2 shadow-xs"
        >
          <div className="flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wider text-primary">
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>এক নজরে সরাসরি উত্তর (Direct Answer Capsule)</span>
          </div>
          <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
            {medicine.blufAnswerBn}
          </p>
          <div className="pt-2 border-t border-primary/15 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-600 dark:text-slate-400">
              Generic: <strong className="text-slate-900 dark:text-slate-100">{medicine.genericNameEn}</strong> ({medicine.therapeuticClassEn})
            </span>
            <InlineLanguageLink
              href={`/en/medicines/${medicine.slug}`}
              targetLocale="en"
              label="Read English guide"
            />
          </div>
        </section>

        {/* Main Grid: Content (Left) & Quick Specs Sidebar (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Indications Section */}
            <section className="space-y-3">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                যেসব রোগে ওষুধটি নির্দেশিত বা ব্যবহৃত হয় (Uses &amp; Indications)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {medicine.indicationsBn.map((ind, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-card text-xs sm:text-sm text-slate-800 dark:text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{ind}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Dosage Guidelines Table */}
            <div id="medicine-dosage-section">
              <MedicineDosageTable
                guidelines={medicine.dosageGuidelines}
                administrationRules={medicine.administrationRulesBn}
                missedDose={medicine.missedDoseGuidanceBn}
                overdoseWarning={medicine.overdoseWarningBn}
              />
            </div>

            {/* Side Effects & Risk Management */}
            <MedicineSideEffectsSection
              sideEffects={medicine.sideEffects}
              contraindications={medicine.contraindicationsBn}
              drugInteractions={medicine.drugInteractionsBn}
            />

            {/* Doctor Consultation CTA */}
            <div className="rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Stethoscope className="h-5 w-5 text-primary" />
                  রোগ নির্ণয় ও সঠিক চিকিৎসার জন্য বিশেষজ্ঞ ডাক্তার দেখান
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  নিজে নিজে ওষুধ খেয়ে রোগ পুষে রাখবেন না। হেলথ ক্লাব মেম্বারশিপে পার্টনার হাসপাতালে পাচ্ছেন <strong>১০-৩০% মেম্বার ছাড়</strong>।
                </p>
              </div>
              <Link prefetch={false} href="/consultants" className="shrink-0">
                <Button className="rounded-xl font-semibold gap-1.5 shadow-xs">
                  <span>ডাক্তার তালিকা দেখুন</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Conversational FAQs Section (AEO) */}
            <section className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-xl sm:text-2xl">
                  <HelpCircle className="h-5 w-5 text-primary" />
                  <h2>ওষুধের কাজ, খাওয়ার নিয়ম ও ডোজ — প্রশ্নোত্তর (Uses &amp; Dosage FAQ)</h2>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {medicine.genericNameEn} ({medicine.brandNamesEn[0] || medicine.genericNameEn}) uses, dosage rules (khawar niyom) &amp; side effects in Bangladesh
                </p>
              </div>
              <div className="space-y-3">
                {medicine.faqs.map((faq, idx) => (
                  <Card key={idx} className="border border-slate-200 dark:border-slate-800 bg-card">
                    <CardContent className="p-4 sm:p-5 space-y-2">
                      <h3 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100 flex items-start gap-2">
                        <span className="text-primary font-bold">Q.</span>
                        <span>{faq.questionBn}</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-5">
                        {faq.answerBn}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          {/* Quick Specs Sidebar (Right) */}
          <div className="space-y-6">
            <MedicineQuickFacts
              therapeuticClassBn={medicine.therapeuticClassBn}
              therapeuticClassEn={medicine.therapeuticClassEn}
              brandNamesBn={medicine.brandNamesBn}
              availableFormsBn={medicine.availableFormsBn}
              foodTimingBn={medicine.foodTimingBn}
              storageInstructionsBn={medicine.storageInstructionsBn}
              lastUpdatedDate={medicine.lastUpdatedDate}
              reviewerBn={medicine.reviewerBn}
              reviewerRoleBn={medicine.reviewerRoleBn}
            />

            {/* Related Medicines */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-card p-5 space-y-3">
              <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Pill className="h-4 w-4 text-primary" />
                <span>সম্পর্কিত অন্যান্য ওষুধ</span>
              </h3>
              <div className="space-y-2">
                {relatedMedicines.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/medicines/${rel.slug}`}
                    prefetch={false}
                    className="block p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/60 hover:bg-muted/50 transition-colors group"
                  >
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">
                      {rel.genericNameBn}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {rel.brandNamesBn.slice(0, 3).join(", ")}
                    </p>
                  </Link>
                ))}
              </div>
              <div className="pt-2 text-center">
                <Link
                  prefetch={false}
                  href="/medicines"
                  className="text-xs text-primary font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>সব ওষুধ দেখুন</span>
                  <ChevronRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Sponsored Sidebar Ad Unit */}
            <AdSenseUnit variant="sidebar" format="rectangle" />
          </div>
        </div>

        {/* Back Link */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
          <Link
            prefetch={false}
            href="/medicines"
            className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary transition-colors font-medium"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>ওষুধ গাইড তালিকায় ফিরে যান</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
