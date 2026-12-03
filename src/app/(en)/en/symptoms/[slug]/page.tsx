import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Stethoscope,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  ArrowRight,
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
  getAllSymptomsAction,
  getSymptomBySlugAction,
} from "@/app/actions/symptomActions";
import { ALL_DIAGNOSTIC_TESTS } from "@/data/diagnosticTestsCatalog";
import { formatBdtRangeEn } from "@/lib/seo/enTestReportSeo";
import {
  getBodyPartLabelEn,
  buildEnSymptomMetadata,
  buildEnSymptomJsonLd,
} from "@/lib/seo/enSymptomSeo";
import {
  resolveCanonicalEnDepartmentSlug,
  getEnCrossLinksForSymptom,
} from "@/lib/seo/enCrossLinkMesh";
import { EnCrossLinkSection } from "@/components/seo/EnCrossLinkSection";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

const VALID_EN_TEST_SLUGS = new Set(ALL_DIAGNOSTIC_TESTS.map((t) => t.slug));

interface EnSymptomPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const symptoms = await getAllSymptomsAction();
  return symptoms.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: EnSymptomPageProps): Promise<Metadata> {
  const { slug } = await params;
  const symptom = await getSymptomBySlugAction(slug);
  if (!symptom) notFound();
  return buildEnSymptomMetadata(symptom);
}

export default async function EnglishSingleSymptomPage({
  params,
}: EnSymptomPageProps) {
  const { slug } = await params;
  const symptom = await getSymptomBySlugAction(slug);
  if (!symptom) notFound();

  const allSymptoms = await getAllSymptomsAction();
  const relatedSymptoms = allSymptoms
    .filter(
      (s) => s.slug !== symptom.slug && s.bodyPartCategory === symptom.bodyPartCategory
    )
    .slice(0, 3);

  const bodyPartEn = getBodyPartLabelEn(symptom.bodyPartCategory);
  const causesEn = symptom.possibleCausesEn || [];
  const actionsEn = symptom.initialActionsEn || [];
  const redFlagsEn = symptom.redFlagsEn || [];
  const enFaqs = symptom.faqs.filter((f) => f.qEn && f.aEn);
  const canonicalDeptSlug = resolveCanonicalEnDepartmentSlug(symptom.specialtySlug);
  const crossLinks = getEnCrossLinksForSymptom(symptom);
  const jsonLd = buildEnSymptomJsonLd(symptom);

  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentEngagementTracker
        contentType="symptom"
        slug={`en-${symptom.slug}`}
        title={symptom.titleEn}
        category={symptom.bodyPartCategory}
      />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Symptoms Guide (EN)", href: "/en/symptoms" },
                { label: symptom.titleEn },
              ]}
            />
            <Link
              href={`/symptoms/${symptom.slug}`}
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors"
            >
              <Languages className="h-3.5 w-3.5 text-primary" />
              <span>বাংলায় পড়ুন</span>
            </Link>
          </div>

          {/* Header */}
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                {bodyPartEn}
              </Badge>
              <Badge variant="outline">Recommended: {symptom.specialtyNameEn}</Badge>
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
              {symptom.titleEn} — Causes, Red Flags &amp; Which Doctor to Consult
            </h1>
          </header>

          {/* BLUF Answer */}
          {symptom.blufAnswerEn && (
            <section
              id="overview"
              className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/25 p-5 sm:p-6 space-y-2"
            >
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>Direct Clinical Answer (BLUF)</span>
              </div>
              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                {symptom.blufAnswerEn}
              </p>
            </section>
          )}

          {/* Recommended Specialist CTA */}
          <section className="rounded-2xl border border-primary/30 bg-primary/5 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <Stethoscope className="h-4 w-4" />
                <span>Recommended Medical Specialty</span>
              </p>
              <h2 className="font-heading text-xl font-bold text-foreground">
                Consult a {symptom.specialtyNameEn} Specialist
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Browse BMDC-registered specialist chambers, visiting hours &amp; serial numbers in Feni Sadar.
              </p>
            </div>
            <Link
              href={`/en/consultants/department/${canonicalDeptSlug}`}
              prefetch={false}
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-colors"
            >
              <span>View Specialists</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>

          {/* Possible Causes & Initial Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {causesEn.length > 0 && (
              <section className="rounded-2xl border border-border/70 bg-card p-6 space-y-3">
                <h2 className="font-heading text-lg font-bold text-foreground">
                  Common Potential Causes
                </h2>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {causesEn.map((cause, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0 mt-2" />
                      <span>{cause}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {actionsEn.length > 0 && (
              <section className="rounded-2xl border border-border/70 bg-card p-6 space-y-3">
                <h2 className="font-heading text-lg font-bold text-foreground">
                  Safe Initial Steps Before Seeing a Doctor
                </h2>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {actionsEn.map((act, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Red Flags Emergency Alert */}
          {(redFlagsEn.length > 0 || symptom.emergencyActionTextEn) && (
            <section className="rounded-2xl border border-rose-500/35 bg-rose-500/5 p-6 space-y-3">
              <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-sm uppercase tracking-wider">
                <ShieldAlert className="h-5 w-5" />
                <span>Emergency Red-Flag Warning Signs</span>
              </div>
              {redFlagsEn.length > 0 && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-foreground/90">
                  {redFlagsEn.map((flag, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-rose-600 font-bold">&bull;</span>
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              )}
              {symptom.emergencyActionTextEn && (
                <p className="text-xs sm:text-sm text-rose-900 dark:text-rose-200 font-medium pt-2 border-t border-rose-500/20">
                  {symptom.emergencyActionTextEn}
                </p>
              )}
            </section>
          )}

          {/* Recommended Diagnostic Tests */}
          {symptom.relatedTests.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-foreground">
                Common Diagnostic Tests Ordered by Doctors
              </h2>
              <div className="rounded-2xl border border-border/80 bg-card overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Diagnostic Investigation</TableHead>
                      <TableHead>Regular Fee Range (Feni)</TableHead>
                      <TableHead>Health Club Member Benefit</TableHead>
                      <TableHead className="text-right">Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {symptom.relatedTests.map((t, idx) => {
                      const hasEnTest = Boolean(
                        t.guideSlug && VALID_EN_TEST_SLUGS.has(t.guideSlug)
                      );
                      return (
                        <TableRow key={idx}>
                          <TableCell className="font-semibold text-foreground">
                            {t.testNameEn}
                          </TableCell>
                          <TableCell className="font-mono text-sm">
                            {formatBdtRangeEn(t.regularPriceRangeBn)}
                          </TableCell>
                          <TableCell>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                              10-30% Member Discount (Feni Sadar)
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            {hasEnTest ? (
                              <Link
                                href={`/en/tests/${t.guideSlug}`}
                                prefetch={false}
                                className="text-xs font-semibold text-primary hover:underline"
                              >
                                View Prep &rarr;
                              </Link>
                            ) : (
                              <Link
                                href="/en/tests"
                                prefetch={false}
                                className="text-xs font-semibold text-muted-foreground hover:text-primary"
                              >
                                Test Directory
                              </Link>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </section>
          )}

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
                      {faq.qEn}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {faq.aEn}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Bidirectional Internal Cross-Linking Mesh */}
          <EnCrossLinkSection
            title={`Tests, Calculators, Medicines & Specialists for ${symptom.titleEn}`}
            links={crossLinks}
          />

          {/* Reviewer Attribution & Related Symptoms */}
          <div className="rounded-2xl border border-border/60 bg-muted/30 p-4 text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Medical Information Reviewed By:{" "}
              <strong className="text-foreground">Health Club Editorial Team</strong>
            </span>
            <span>Partner Discounts: Strictly Contracted Facilities in Feni Sadar</span>
          </div>

          {relatedSymptoms.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-heading text-lg font-bold text-foreground">
                Related Symptom Guides
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedSymptoms.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/en/symptoms/${rel.slug}`}
                    prefetch={false}
                    className="rounded-2xl border border-border/80 bg-card hover:border-primary/40 p-4 space-y-1.5 transition-all"
                  >
                    <p className="font-bold text-sm text-foreground">{rel.titleEn}</p>
                    <p className="text-xs text-muted-foreground">{rel.specialtyNameEn}</p>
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
