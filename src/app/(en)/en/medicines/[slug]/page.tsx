import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  Pill,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Stethoscope,
  Languages,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { ContentEngagementTracker } from "@/components/analytics/ContentEngagementTracker";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
  const commonSideEffectsEn = medicine.sideEffects.commonEn || [];
  const severeSideEffectsEn = medicine.sideEffects.rareOrSevereEn || [];
  const enFaqs = medicine.faqs.filter((f) => f.questionEn && f.answerEn);
  const crossLinks = getEnCrossLinksForMedicine(medicine);
  const consultantHref =
    crossLinks.find((item) => item.href.startsWith("/en/consultants/"))?.href ||
    "/en/consultants";
  const jsonLd = buildEnMedicineJsonLd(medicine);

  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentEngagementTracker
        contentType="medicine"
        slug={`en-${medicine.slug}`}
        title={cleanGenericEn}
        category={medicine.category}
      />

      <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Medicine Guide (EN)", href: "/en/medicines" },
                { label: cleanGenericEn },
              ]}
            />
            <Link
              href={`/medicines/${medicine.slug}`}
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors"
            >
              <Languages className="h-3.5 w-3.5 text-primary" />
              <span>বাংলায় পড়ুন</span>
            </Link>
          </div>

          {/* Header Card */}
          <header className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-5 shadow-2xs">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-primary/10 text-primary border border-primary/20">
                {categoryLabelEn}
              </Badge>
              <Badge variant="outline">
                {medicine.prescriptionRequired ? "Prescription Only (Rx)" : "OTC / Physician Guidance"}
              </Badge>
              <Badge variant="outline">Pregnancy Cat: {medicine.pregnancyCategory}</Badge>
            </div>

            <div className="space-y-2">
              <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
                {cleanGenericEn} — Uses, Dosage, Side Effects &amp; Safety
              </h1>
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Therapeutic Class:</strong>{" "}
                {medicine.therapeuticClassEn} &middot;{" "}
                <strong className="text-foreground">Common Brands (BD):</strong>{" "}
                {medicine.brandNamesEn.join(", ")}
              </p>
            </div>
          </header>

          {/* BLUF Answer Capsule */}
          {medicine.blufAnswerEn && (
            <section
              id="overview"
              className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/25 p-5 sm:p-6 space-y-2"
            >
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>Quick Clinical Answer</span>
              </div>
              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                {medicine.blufAnswerEn}
              </p>
            </section>
          )}

          {/* Main Grid: Content (Left 2 cols) & Quick Facts Sidebar (Right 1 col) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-8">
              {/* Indications */}
              {indicationsEn.length > 0 && (
                <section className="rounded-2xl border border-border/70 bg-card p-6 space-y-4">
                  <h2 className="font-heading text-xl font-bold text-foreground flex items-center gap-2">
                    <Pill className="h-5 w-5 text-primary" />
                    <span>Approved Clinical Uses &amp; Indications</span>
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-muted-foreground">
                    {indicationsEn.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Dosage Table */}
              <section className="space-y-3">
                <h2 className="font-heading text-xl font-bold text-foreground">
                  Standard Dosage Guidelines (By Age Group)
                </h2>
                <div className="rounded-2xl border border-border/80 bg-card overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Patient Group</TableHead>
                        <TableHead>Standard Dose</TableHead>
                        <TableHead>Frequency</TableHead>
                        <TableHead>Max Daily Limit</TableHead>
                        <TableHead>Administration Note</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {medicine.dosageGuidelines.map((row, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-semibold text-foreground">
                            {row.targetGroupEn || "Adult"}
                          </TableCell>
                          <TableCell>{row.standardDoseEn || "-"}</TableCell>
                          <TableCell>{row.frequencyEn || "-"}</TableCell>
                          <TableCell>{row.maxDailyDoseEn || "-"}</TableCell>
                          <TableCell className="text-muted-foreground text-xs">
                            {row.specialNoteEn || "Take as directed by your physician."}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </section>

              {/* Side Effects & Pregnancy Safety */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <section className="rounded-2xl border border-border/70 bg-card p-6 space-y-3">
                  <h2 className="font-heading text-lg font-bold text-foreground">
                    Possible Side Effects
                  </h2>
                  {commonSideEffectsEn.length > 0 && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Common / Mild
                      </p>
                      <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                        {commonSideEffectsEn.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {severeSideEffectsEn.length > 0 && (
                    <div className="space-y-1.5 pt-2 border-t border-border/60">
                      <p className="text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        Seek Urgent Medical Care If You Experience
                      </p>
                      <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                        {severeSideEffectsEn.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>

                <section className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-6 space-y-3">
                  <h2 className="font-heading text-lg font-bold text-foreground flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-600" />
                    <span>Pregnancy &amp; Safety Precautions</span>
                  </h2>
                  <p className="text-sm text-foreground/90 leading-relaxed">
                    {pregnancySummaryEn}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Never adjust prescription strength, stop antibiotics midway, or combine multiple drugs without consulting a BMDC-registered doctor. Health Club member discounts apply strictly at contracted partner facilities and partner pharmacies in Feni Sadar.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    <Link
                      href={consultantHref}
                      prefetch={false}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark transition-colors"
                    >
                      <Stethoscope className="h-3.5 w-3.5" />
                      <span>Find a Specialist Doctor</span>
                    </Link>
                  </div>
                </section>
              </div>

              {/* FAQs */}
              {enFaqs.length > 0 && (
                <section id="faq-section" className="space-y-4">
                  <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
                    <HelpCircle className="h-4 w-4" />
                    <span>Frequently Asked Questions</span>
                  </div>
                  <div className="space-y-3">
                    {enFaqs.map((faq, idx) => (
                      <div key={idx} className="rounded-2xl border border-border/70 bg-card p-5 space-y-1.5">
                        <h3 className="font-heading text-base font-bold text-foreground">
                          {faq.questionEn}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {faq.answerEn}
                        </p>
                      </div>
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

            {/* Right Sidebar (1 Col) */}
            <aside className="lg:col-span-1 lg:sticky lg:top-24 space-y-6">
              <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-4 shadow-2xs">
                <h2 className="font-heading text-base font-bold text-foreground border-b border-border/60 pb-2.5">
                  Medicine Quick Facts
                </h2>
                <dl className="space-y-3 text-xs">
                  <div>
                    <dt className="text-muted-foreground">Generic Name</dt>
                    <dd className="font-semibold text-foreground mt-0.5">{cleanGenericEn}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Therapeutic Class</dt>
                    <dd className="font-semibold text-foreground mt-0.5">{medicine.therapeuticClassEn}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Dispensing Status</dt>
                    <dd className="font-semibold text-foreground mt-0.5">
                      {medicine.prescriptionRequired ? "Prescription Only (Rx)" : "OTC / Physician Guidance"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Pregnancy Category</dt>
                    <dd className="font-semibold text-foreground mt-0.5">FDA Category {medicine.pregnancyCategory}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Common Brands (BD)</dt>
                    <dd className="font-medium text-foreground/90 mt-0.5">{medicine.brandNamesEn.join(", ")}</dd>
                  </div>
                </dl>
                <div className="pt-2 border-t border-border/60">
                  <Link
                    href="/en/membership"
                    prefetch={false}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold transition-colors"
                  >
                    <span>10-30% Partner Pharmacy Discount</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <AdSenseUnit variant="sidebar" format="rectangle" />
            </aside>
          </div>

          {/* Editorial Review & Related Medicines */}
          <div className="rounded-2xl border border-border/60 bg-muted/30 p-4 text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Medical Information Reviewed By:{" "}
              <strong className="text-foreground">Health Club Editorial Team</strong>
            </span>
            <span>Last Updated: {medicine.lastUpdatedDate}</span>
          </div>

          {relatedMedicines.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-heading text-lg font-bold text-foreground">
                Related Medicine Guides
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedMedicines.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/en/medicines/${rel.slug}`}
                    prefetch={false}
                    className="rounded-2xl border border-border/80 bg-card hover:border-primary/40 p-4 space-y-1.5 transition-all"
                  >
                    <p className="font-bold text-sm text-foreground">{rel.genericNameEn}</p>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {rel.brandNamesEn.slice(0, 3).join(", ")}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                      Read Guide <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
