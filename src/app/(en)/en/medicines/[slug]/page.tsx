import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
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
import JsonLd from "@/components/seo/JsonLd";
import { ContentEngagementTracker } from "@/components/analytics/ContentEngagementTracker";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { MedicineSafetyAlert } from "@/app/(bn)/medicines/components/MedicineSafetyAlert";
import { MedicineDosageTable } from "@/app/(bn)/medicines/components/MedicineDosageTable";
import { MedicineSideEffectsSection } from "@/app/(bn)/medicines/components/MedicineSideEffectsSection";
import { MedicineQuickFacts } from "@/app/(bn)/medicines/components/MedicineQuickFacts";
import {
  getAllMedicineSlugs,
  getMedicineBySlug,
  getRelatedMedicines,
} from "@/dal/medicineQueries";
import {
  resolveCanonicalMedicineSlug,
  MEDICINE_SLUG_ALIASES,
} from "@/data/medicineSlugAliases";
import {
  getMedicineCategoryLabelEn,
  getPregnancySafetySummaryEn,
  buildEnMedicineMetadata,
  buildEnMedicineJsonLd,
} from "@/lib/seo/enMedicineSeo";
import { getEnCrossLinksForMedicine } from "@/lib/seo/enCrossLinkMesh";
import { EnCrossLinkSection } from "@/components/seo/EnCrossLinkSection";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { translateBengaliProfileTextToEn } from "@/lib/seo/bilingualProfileHelper";

export const revalidate = false;
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getAllMedicineSlugs();
  const slugSet = new Set<string>(slugs);
  for (const [alias, target] of Object.entries(MEDICINE_SLUG_ALIASES)) {
    if (alias && alias.trim().length > 1) slugSet.add(alias);
    if (target && target.trim().length > 1) slugSet.add(target);
  }
  return Array.from(slugSet).map((slug) => ({ slug }));
}

interface EnMedicinePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: EnMedicinePageProps): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = resolveCanonicalMedicineSlug(slug) || slug;
  const medicine = await getMedicineBySlug(canonicalSlug);
  if (!medicine) notFound();
  return buildEnMedicineMetadata(medicine);
}

export default async function EnglishMedicineDetailPage({
  params,
}: EnMedicinePageProps) {
  const { slug } = await params;
  const canonicalSlug = resolveCanonicalMedicineSlug(slug);
  if (canonicalSlug && canonicalSlug !== slug) {
    permanentRedirect(`/en/medicines/${canonicalSlug}`);
  }

  const medicine = await getMedicineBySlug(slug);
  if (!medicine) notFound();

  const relatedMedicines = await getRelatedMedicines(
    medicine.slug,
    medicine.category,
    3
  );
  const categoryLabelEn = getMedicineCategoryLabelEn(medicine.category);
  const pregnancySummaryEn = getPregnancySafetySummaryEn(medicine.pregnancyCategory);
  const cleanGenericEn = medicine.genericNameEn.split("(")[0]?.trim();
  const indicationsEn = medicine.indicationsEn || [];
  const enFaqs = medicine.faqs.filter((f) => f.questionEn && f.answerEn);
  const crossLinks = getEnCrossLinksForMedicine(medicine);
  const consultantHref =
    crossLinks.find((item) => item.href.startsWith("/en/consultants/"))?.href ||
    "/en/consultants";
  const jsonLd = buildEnMedicineJsonLd(medicine);

  const mandatoryWarningEn = medicine.prescriptionRequired
    ? "Do not take this prescription medicine without consulting a registered doctor. Improper dosage or self-medication can cause serious adverse effects."
    : "Follow standard dosage guidelines carefully. Consult a registered physician if symptoms persist or worsen.";
  const otcStatusEn = medicine.prescriptionRequired
    ? "Prescription Only (Rx) — requires a registered doctor's prescription in Bangladesh."
    : "OTC / Physician Guidance — available over the counter for short-term symptom relief.";

  const availableFormsEn = medicine.availableFormsBn
    .map((f) => translateBengaliProfileTextToEn(f))
    .filter((f) => f && !/[\u0980-\u09FF]/.test(f));

  return (
    <article className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <JsonLd data={jsonLd} />
      <ContentEngagementTracker
        contentType="medicine"
        slug={`en-${medicine.slug}`}
        title={cleanGenericEn}
        category={medicine.category}
      />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation Breadcrumb (matches BN layout) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
            <Link prefetch={false} href="/en" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" />
            <Link prefetch={false} href="/en/medicines" className="hover:text-primary transition-colors">
              Medicine Guide
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-slate-900 dark:text-slate-100 font-medium truncate max-w-[200px] sm:max-w-none">
              {cleanGenericEn}
            </span>
          </nav>
          <InlineLanguageLink
            href={`/medicines/${medicine.slug}`}
            targetLocale="bn"
          />
        </div>

        {/* Header Section (matches BN layout) */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-xs border-primary/40 text-primary bg-primary/5">
              {categoryLabelEn}
            </Badge>
            <Badge
              variant={medicine.prescriptionRequired ? "destructive" : "secondary"}
              className="text-xs font-medium"
            >
              {medicine.prescriptionRequired ? "Prescription Only (Rx)" : "OTC / Guidance"}
            </Badge>
            <Badge
              variant="outline"
              className="text-xs text-amber-700 dark:text-amber-400 border-amber-500/40 bg-amber-500/5"
            >
              Pregnancy Category {medicine.pregnancyCategory}
            </Badge>
          </div>

          <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            {cleanGenericEn} — Uses, Dosage, Side Effects &amp; Safety
          </h1>
          <p className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-400">
            {medicine.therapeuticClassEn}
            {medicine.brandNamesEn[0] ? ` • Common Brand: ${medicine.brandNamesEn[0]}` : ""}
          </p>

          {/* Popular Brands Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Popular Brands in Bangladesh:
            </span>
            {medicine.brandNamesEn.map((brand, idx) => (
              <span
                key={idx}
                className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80"
              >
                {brand}
              </span>
            ))}
          </div>
        </header>

        {/* Mandatory Medical Safety Alert Banner (matches BN layout) */}
        <MedicineSafetyAlert
          mandatoryWarning={mandatoryWarningEn}
          prescriptionRequired={medicine.prescriptionRequired}
          otcStatus={otcStatusEn}
          pregnancyCategory={medicine.pregnancyCategory}
          pregnancySafety={pregnancySummaryEn}
          locale="en"
        />

        {/* GEO BLUF Direct Answer Capsule (matches BN layout) */}
        {medicine.blufAnswerEn && (
          <section
            id="overview"
            aria-label="Quick medicine overview"
            className="rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6 space-y-2 shadow-xs"
          >
            <div className="flex items-center gap-2 font-bold text-xs sm:text-sm uppercase tracking-wider text-primary">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>Direct Clinical Answer Capsule (BLUF)</span>
            </div>
            <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
              {medicine.blufAnswerEn}
            </p>
            <div className="pt-2 border-t border-primary/15 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-slate-600 dark:text-slate-400">
                Generic: <strong className="text-slate-900 dark:text-slate-100">{medicine.genericNameEn}</strong> ({medicine.therapeuticClassEn})
              </span>
              <InlineLanguageLink
                href={`/medicines/${medicine.slug}`}
                targetLocale="bn"
                label="বাংলায় পড়ুন"
              />
            </div>
          </section>
        )}

        {/* Main Grid: Content (Left 2 cols) & Quick Specs Sidebar (Right 1 col) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Indications Section (matches BN layout) */}
            {indicationsEn.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                  Approved Clinical Uses &amp; Indications
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {indicationsEn.map((ind, idx) => (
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
            )}

            {/* Dosage Guidelines Table (matches BN layout) */}
            <div id="medicine-dosage-section">
              <MedicineDosageTable
                guidelines={medicine.dosageGuidelines}
                administrationRules={[]}
                missedDose="If you miss a dose, take it as soon as you remember. Skip it if it is almost time for your next scheduled dose—never double the dose."
                overdoseWarning="In case of accidental overdose or severe symptoms, stop taking the medicine and seek immediate emergency hospital care."
                locale="en"
              />
            </div>

            {/* Side Effects & Risk Management (matches BN layout) */}
            <MedicineSideEffectsSection
              sideEffects={medicine.sideEffects}
              contraindications={[]}
              drugInteractions={[]}
              locale="en"
            />

            {/* Doctor Consultation CTA (matches BN layout) */}
            <div className="rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Stethoscope className="h-5 w-5 text-primary" />
                  Consult a Specialist Doctor for Accurate Diagnosis
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                  Do not rely on self-medication. Health Club members receive a <strong>10-30% member discount</strong> at contracted partner facilities in Feni Sadar.
                </p>
              </div>
              <Link prefetch={false} href={consultantHref} className="shrink-0">
                <Button className="rounded-xl font-semibold gap-1.5 shadow-xs">
                  <span>Find Specialist Doctors</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Conversational FAQs Section (matches BN layout) */}
            {enFaqs.length > 0 && (
              <section id="faq-section" className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-xl sm:text-2xl">
                    <HelpCircle className="h-5 w-5 text-primary" />
                    <h2>Uses, Dosage &amp; Safety FAQs</h2>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {medicine.genericNameEn} ({medicine.brandNamesEn[0] || medicine.genericNameEn}) uses, dosage rules &amp; side effects in Bangladesh
                  </p>
                </div>
                <div className="space-y-3">
                  {enFaqs.map((faq, idx) => (
                    <Card key={idx} className="border border-slate-200 dark:border-slate-800 bg-card">
                      <CardContent className="p-4 sm:p-5 space-y-2">
                        <h3 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100 flex items-start gap-2">
                          <span className="text-primary font-bold">Q.</span>
                          <span>{faq.questionEn}</span>
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-5">
                          {faq.answerEn}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            {/* Bidirectional Internal Cross-Linking Mesh */}
            <EnCrossLinkSection
              title={`Related Symptoms, Diagnostic Tests & Calculators for ${cleanGenericEn}`}
              links={crossLinks}
            />
          </div>

          {/* Quick Specs Sidebar (Right) (matches BN layout) */}
          <div className="space-y-6">
            <MedicineQuickFacts
              therapeuticClassBn={medicine.therapeuticClassBn}
              therapeuticClassEn={medicine.therapeuticClassEn}
              brandNamesBn={medicine.brandNamesEn}
              availableFormsBn={availableFormsEn}
              storageInstructionsBn="Store in a cool, dry place below 25°C away from direct sunlight and out of reach of children."
              lastUpdatedDate={medicine.lastUpdatedDate}
              reviewerBn="Health Club Editorial Team"
              reviewerRoleBn="Clinical Pharmacology & Public Health Review Board"
              locale="en"
            />

            {/* Related Medicines (matches BN layout) */}
            {relatedMedicines.length > 0 && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-card p-5 space-y-3">
                <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Pill className="h-4 w-4 text-primary" />
                  <span>Related Medicine Guides</span>
                </h3>
                <div className="space-y-2">
                  {relatedMedicines.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/en/medicines/${rel.slug}`}
                      prefetch={false}
                      className="block p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/60 hover:bg-muted/50 transition-colors group"
                    >
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors">
                        {rel.genericNameEn}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {rel.brandNamesEn.slice(0, 3).join(", ")}
                      </p>
                    </Link>
                  ))}
                </div>
                <div className="pt-2 text-center">
                  <Link
                    prefetch={false}
                    href="/en/medicines"
                    className="text-xs text-primary font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    <span>View All Medicines</span>
                    <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            )}

            <AdSenseUnit variant="sidebar" format="rectangle" />
          </div>
        </div>

        {/* Back Link (matches BN layout) */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
          <Link
            prefetch={false}
            href="/en/medicines"
            className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary transition-colors font-medium"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Medicine Guide directory</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
