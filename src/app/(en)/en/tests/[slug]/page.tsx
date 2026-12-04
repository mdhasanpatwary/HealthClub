import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Clock,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Info,
  HelpCircle,
  ArrowRight,
  Stethoscope,
  Languages,
  BookOpen,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { ContentEngagementTracker } from "@/components/analytics/ContentEngagementTracker";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ALL_DIAGNOSTIC_TESTS,
  getDiagnosticTestBySlug,
} from "@/data/diagnosticTestsCatalog";
import {
  ALL_DIAGNOSTIC_REPORTS,
  getTestReportBySlug,
} from "@/data/diagnosticTestReportsData";
import {
  formatBdtRangeEn,
  generateEnTestJsonLd,
  generateEnTestMetadata,
} from "@/lib/seo/enTestReportSeo";
import {
  resolveCanonicalEnDepartmentSlug,
  getEnCrossLinksForTest,
} from "@/lib/seo/enCrossLinkMesh";
import { EnCrossLinkSection } from "@/components/seo/EnCrossLinkSection";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (zero ISR writes)
export const dynamicParams = false; // Unknown slugs return 404

interface EnTestDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const catalogSlugs = ALL_DIAGNOSTIC_TESTS.map((t) => t.slug);
  const reportSlugs = ALL_DIAGNOSTIC_REPORTS.map((r) => r.slug);
  return Array.from(new Set([...catalogSlugs, ...reportSlugs])).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: EnTestDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  return generateEnTestMetadata(slug);
}

export default async function EnglishTestDetailPage({ params }: EnTestDetailPageProps) {
  const { slug } = await params;
  const report = getTestReportBySlug(slug);
  const catalogItem = getDiagnosticTestBySlug(slug);

  if (!report && !catalogItem) {
    notFound();
  }

  const nameEn = report?.nameEn || catalogItem?.nameEn || "Diagnostic Lab Test";
  const categoryNameEn = catalogItem?.categoryNameEn || report?.category || "Diagnostic Pathology";
  const fastingRequired =
    report?.samplePreparation.fastingRequired ?? catalogItem?.fastingRequired ?? false;
  const regularPriceEn = formatBdtRangeEn(
    report?.regularPriceRangeBn || catalogItem?.regularPriceRangeBn
  );
  const deptSlug = report?.relevantDepartmentSlug || catalogItem?.relevantDepartmentSlug || "medicine";
  const canonicalDeptSlug = resolveCanonicalEnDepartmentSlug(deptSlug);
  const crossLinks = getEnCrossLinksForTest({
    slug,
    nameEn,
    catalogId: catalogItem?.id,
    category: catalogItem?.category,
    deptSlug,
    guideSlug: catalogItem?.guideSlug,
  });
  const blufEn =
    report?.blufEn ||
    [catalogItem?.indicationEn, catalogItem?.preparationEn].filter(Boolean).join(" ");
  const preparationEn =
    catalogItem?.preparationEn ||
    (fastingRequired
      ? "8-12 hours overnight fasting recommended before sample collection."
      : "No special fasting is required; routine sample collection can be done anytime.");

  const allFaqs = [...(report?.faqs || []), ...(catalogItem?.faqs || [])].filter(
    (f) => f.qEn && f.aEn
  );

  const jsonLd = generateEnTestJsonLd(slug);

  return (
    <>
      <JsonLd data={jsonLd} />
      <ContentEngagementTracker
        contentType="test"
        slug={`en-${slug}`}
        title={nameEn}
        category={catalogItem?.category}
      />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Diagnostic Tests (EN)", href: "/en/tests" },
                { label: nameEn },
              ]}
            />
            <Link
              href={`/tests/${slug}`}
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors"
            >
              <Languages className="h-3.5 w-3.5 text-primary" />
              <span>বাংলায় পড়ুন</span>
            </Link>
          </div>

          <header className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-6 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-xl text-xs font-bold bg-primary/10 text-primary border border-primary/20">
                  {categoryNameEn}
                </span>
                {fastingRequired ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>Fasting Required</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>No Fasting Required</span>
                  </span>
                )}
              </div>

              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-primary" />
                <span>Same-Day / 24h Report</span>
              </span>
            </div>

            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground leading-tight tracking-tight">
                {nameEn} — Normal Range, Cost &amp; Preparation
              </h1>
              <p className="text-sm text-muted-foreground">
                Verified diagnostic pricing and clinical reference guide for Feni &amp; Bangladesh.
              </p>
            </div>

            <div className="pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-0.5">
                <span className="text-xs text-muted-foreground">Regular Fee Range (Feni Sadar):</span>
                <p className="text-lg sm:text-xl font-bold font-mono text-foreground">
                  {regularPriceEn}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="text-left sm:text-right">
                  <span className="text-[11px] text-muted-foreground block">Health Club Benefit:</span>
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-black bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 shadow-2xs">
                    <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>10-30% Member Discount</span>
                  </span>
                </div>

                <Link
                  prefetch={false}
                  href={`/register?plan=free&ref=en_test_${slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-all shadow-xs"
                >
                  <span>Get Free Member Card</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {catalogItem?.guideSlug && (
              <div className="pt-2">
                <Link
                  prefetch={false}
                  href={`/blog/${catalogItem.guideSlug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Read Detailed Interpretation Guide &amp; Lab Comparison &rarr;</span>
                </Link>
              </div>
            )}
          </header>

          {/* Direct Answer Capsule (BLUF) */}
          <section
            id="en-test-quick-summary"
            aria-label="Test overview and quick summary"
            className="rounded-3xl border border-primary/25 bg-primary/5 p-5 sm:p-6 space-y-2.5"
          >
            <div className="flex items-center gap-2 text-primary font-bold text-xs">
              <Info className="h-4 w-4" />
              <span>Quick Clinical Summary (BLUF)</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold text-foreground leading-snug">
              What is {nameEn} and why is it ordered?
            </h2>
            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">{blufEn}</p>
          </section>

          {/* Normal Reference Range Table (when report parameters exist) */}
          {report && report.parameters.length > 0 && (
            <section aria-label="Normal reference range table" className="space-y-4">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-foreground">
                  {nameEn} Normal Reference Ranges
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Standard adult male, female, and pediatric reference intervals.
                </p>
              </div>

              <div className="rounded-2xl border border-border/80 bg-card overflow-hidden shadow-2xs">
                <div className="overflow-x-auto">
                  <Table className="w-full text-left text-xs sm:text-sm">
                    <TableHeader className="bg-muted/60 border-b border-border">
                      <TableRow>
                        <TableHead className="font-bold text-foreground py-3.5 px-4">Parameter</TableHead>
                        <TableHead className="font-bold text-foreground py-3.5 px-3">Male</TableHead>
                        <TableHead className="font-bold text-foreground py-3.5 px-3">Female</TableHead>
                        <TableHead className="font-bold text-foreground py-3.5 px-3">Child</TableHead>
                        <TableHead className="font-bold text-foreground py-3.5 px-3">Unit</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody className="divide-y divide-border/60">
                      {report.parameters.map((param, idx) => (
                        <TableRow
                          key={param.id || idx}
                          className={idx % 2 === 0 ? "bg-card" : "bg-muted/20"}
                        >
                          <TableCell className="py-3 px-4 font-semibold text-foreground">
                            {param.nameEn}
                          </TableCell>
                          <TableCell className="py-3 px-3 font-mono text-xs">{param.maleRange}</TableCell>
                          <TableCell className="py-3 px-3 font-mono text-xs">{param.femaleRange}</TableCell>
                          <TableCell className="py-3 px-3 font-mono text-xs">
                            {param.childRange || "Age-dependent"}
                          </TableCell>
                          <TableCell className="py-3 px-3 font-mono text-xs text-muted-foreground">
                            {param.unit}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </section>
          )}

          {/* Patient Preparation */}
          <section className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <span>Patient Preparation &amp; Sample Instructions</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {preparationEn}
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 text-xs">
              <span className="text-muted-foreground">
                10-30% member discounts apply at contracted Health Club partner labs in Feni Sadar.
              </span>
              <Link
                prefetch={false}
                href={`/en/consultants/department/${canonicalDeptSlug}`}
                className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline"
              >
                <Stethoscope className="h-3.5 w-3.5" />
                <span>Consult Relevant Specialist</span>
              </Link>
            </div>
          </section>

          {/* Bidirectional Internal Cross-Linking Mesh */}
          <EnCrossLinkSection
            title={`Symptoms, Health Calculators, Medicines & Guides for ${nameEn}`}
            links={crossLinks}
          />

          {/* Specialist Doctor Referral Card */}
          <div className="rounded-2xl border border-border/80 bg-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-foreground">
                Looking for a specialist doctor in Feni Sadar?
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                If your {nameEn} report shows abnormal values, consult a BMDC-registered specialist in Feni.
              </p>
            </div>
            <Link
              prefetch={false}
              href={`/en/consultants/department/${canonicalDeptSlug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary/90 transition-colors shrink-0"
            >
              <Stethoscope className="h-4 w-4" />
              <span>View Specialist Doctors</span>
            </Link>
          </div>

          {/* Sponsored Ad Banner Unit */}
          <AdSenseUnit variant="banner" format="horizontal" />

          {/* FAQs */}
          {allFaqs.length > 0 && (
            <section id="en-faq-section" className="space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-primary" />
                <span>Frequently Asked Questions about {nameEn}</span>
              </h2>
              <div className="space-y-3">
                {allFaqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-border/80 bg-card p-4 space-y-1.5 text-xs sm:text-sm"
                  >
                    <p className="font-bold text-foreground">Q: {faq.qEn}</p>
                    <p className="text-muted-foreground leading-relaxed">A: {faq.aEn}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <footer className="pt-6 border-t border-border/80 text-xs text-muted-foreground flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              <span>
                Medically Reviewed by{" "}
                <Link href="/about-us" prefetch={false} className="font-bold text-foreground underline">
                  Health Club Editorial Team
                </Link>
              </span>
            </div>
            <p className="text-[11px]">
              Clinical Reference: DGHS &amp; WHO Diagnostic Standards | Feni Sadar Partner Network
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
