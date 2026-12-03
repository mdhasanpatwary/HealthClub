import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ShieldCheck,
  Sparkles,
  HelpCircle,
  Stethoscope,
  ArrowRight,
  Languages,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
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
import { HealthToolsTabNav } from "@/app/(bn)/health-tools/components/HealthToolsTabNav";
import {
  EN_HEALTH_TOOLS,
  getEnHealthToolBySlug,
  buildEnHealthToolMetadata,
  buildEnHealthToolJsonLd,
} from "@/lib/seo/enHealthToolsData";
import {
  resolveCanonicalEnDepartmentSlug,
  getEnCrossLinksForHealthTool,
} from "@/lib/seo/enCrossLinkMesh";
import { EnCrossLinkSection } from "@/components/seo/EnCrossLinkSection";
import { EnHealthToolWidget } from "../components/EnHealthToolWidget";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

interface EnToolPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return EN_HEALTH_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: EnToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getEnHealthToolBySlug(slug);
  if (!tool) notFound();
  return buildEnHealthToolMetadata(tool);
}

export default async function EnglishHealthToolDetailPage({
  params,
}: EnToolPageProps) {
  const { slug } = await params;
  const tool = getEnHealthToolBySlug(slug);
  if (!tool) notFound();

  const enFaqs = tool.faqs.filter((f) => f.qEn && f.aEn);
  const canonicalDeptSlug = resolveCanonicalEnDepartmentSlug(tool.recommendedDepartmentSlug);
  const crossLinks = getEnCrossLinksForHealthTool(tool);
  const jsonLd = buildEnHealthToolJsonLd(tool);

  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Health Tools (EN)", href: "/en/health-tools" },
                { label: tool.shortTitleEn },
              ]}
            />
            <Link
              href={`/health-tools/${tool.slug}`}
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors"
            >
              <Languages className="h-3.5 w-3.5 text-primary" />
              <span>বাংলায় ব্যবহার করুন</span>
            </Link>
          </div>

          <header className="space-y-3">
            <Badge className="bg-primary/10 text-primary border border-primary/20">
              {tool.badgeEn}
            </Badge>
            <h1 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
              {tool.titleEn}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
              {tool.taglineEn}
            </p>
          </header>

          <HealthToolsTabNav activeTool={tool.tabKey} locale="en" />

          {/* Interactive English Calculator */}
          <EnHealthToolWidget slug={tool.slug} />

          {/* BLUF Answer Capsule */}
          <section
            id="overview"
            className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/25 p-5 sm:p-6 space-y-2"
          >
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>Direct Clinical Answer</span>
            </div>
            <h2 className="font-heading text-lg font-bold text-foreground">
              {tool.blufQuestionEn}
            </h2>
            <p className="text-sm text-foreground/90 leading-relaxed">
              {tool.blufSummaryEn}
            </p>
          </section>

          {/* Reference Benchmarks Table */}
          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-foreground">
              {tool.referenceTable.titleEn}
            </h2>
            <div className="rounded-2xl border border-border/80 bg-card overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    {tool.referenceTable.columns.map((col, idx) => (
                      <TableHead key={idx}>{col}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tool.referenceTable.rows.map((row, rIdx) => (
                    <TableRow key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <TableCell
                          key={cIdx}
                          className={cIdx === 0 ? "font-semibold text-foreground" : ""}
                        >
                          {cell}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>

          {/* Specialist Referral CTA */}
          <section className="rounded-2xl border border-primary/30 bg-primary/5 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <Stethoscope className="h-4 w-4" />
                <span>Need Doctor Evaluation?</span>
              </p>
              <h2 className="font-heading text-lg font-bold text-foreground">
                Consult a {tool.recommendedDepartmentEn} Specialist in Feni
              </h2>
              <p className="text-xs text-muted-foreground">
                Health Club members save 10-30% on follow-up lab tests at verified partner diagnostics in Feni Sadar.
              </p>
            </div>
            <Link
              href={`/en/consultants/department/${canonicalDeptSlug}`}
              prefetch={false}
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-colors"
            >
              <span>View Doctors</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </section>

          {/* Bidirectional Internal Cross-Linking Mesh */}
          <EnCrossLinkSection
            title={`Related Symptoms, Lab Tests, Medicines & Guides for ${tool.shortTitleEn}`}
            links={crossLinks}
          />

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

          <div className="rounded-2xl border border-border/60 bg-muted/30 p-4 text-xs text-muted-foreground flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Medical Information Reviewed By:{" "}
              <strong className="text-foreground">Health Club Editorial Team</strong>
            </span>
            <span>Educational screening tool — does not replace physician diagnosis.</span>
          </div>
        </div>
      </main>
    </>
  );
}
