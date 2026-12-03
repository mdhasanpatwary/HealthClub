import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Stethoscope,
  CheckCircle2,
  Languages,
  ShieldCheck,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { getDoctorsByDepartment } from "@/dal/doctorQueries";
import { getAllDepartmentSlugs, getDepartmentSeoConfig, DOCTOR_DEPARTMENTS_SEO } from "@/data/doctorSeoData";
import {
  toEnDoctorCardItem,
  getEnDepartmentMetadata,
  generateEnDepartmentJsonLd,
} from "@/lib/seo/enConsultantsSeo";
import { getEnCrossLinksForDepartment } from "@/lib/seo/enCrossLinkMesh";
import { EnCrossLinkSection } from "@/components/seo/EnCrossLinkSection";
import { EnDoctorsDirectory } from "../../components/EnDoctorsDirectory";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

interface EnDeptPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllDepartmentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: EnDeptPageProps): Promise<Metadata> {
  const { slug } = await params;
  const deptSeo = getDepartmentSeoConfig(slug);
  if (!deptSeo) notFound();
  return getEnDepartmentMetadata(deptSeo);
}

export default async function EnglishDepartmentPage({ params }: EnDeptPageProps) {
  const { slug } = await params;
  const deptSeo = getDepartmentSeoConfig(slug);
  if (!deptSeo) notFound();

  const deptDoctors = await getDoctorsByDepartment(slug);
  const enDoctors = deptDoctors.map(toEnDoctorCardItem);
  const enFaqs = deptSeo.faqs.filter((f) => f.qEn && f.aEn);
  const relatedDepts = Object.values(DOCTOR_DEPARTMENTS_SEO)
    .filter((d) => d.slug !== slug)
    .slice(0, 8);
  const crossLinks = getEnCrossLinksForDepartment(deptSeo.slug);
  const jsonLd = generateEnDepartmentJsonLd(deptSeo, enDoctors);

  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Doctors in Feni", href: "/en/consultants" },
                { label: deptSeo.nameEn },
              ]}
            />
            <Link
              href={`/consultants/department/${deptSeo.slug}`}
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors"
            >
              <Languages className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>বাংলায় দেখুন</span>
            </Link>
          </div>

          <header className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-4">
            <Badge className="bg-primary/10 text-primary border border-primary/20 text-xs">
              <Stethoscope className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
              {deptSeo.heroBadgeEn}
            </Badge>
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-foreground leading-tight">
              {deptSeo.heroHeadlineEn}
            </h1>
            <p
              id="en-dept-summary"
              className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl"
            >
              {deptSeo.introDescriptionEn} Health Club members receive{" "}
              <strong className="text-foreground">10-30% instant discounts</strong> on prescribed
              pathology &amp; imaging tests at contracted partner centers strictly in Feni Sadar.
            </p>

            {deptSeo.clinicalScopeEn.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {deptSeo.clinicalScopeEn.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 text-xs font-medium"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            )}
          </header>

          <Suspense fallback={<div className="h-72 animate-pulse bg-muted/20 rounded-2xl" />}>
            <EnDoctorsDirectory
              doctors={enDoctors}
              departments={[]}
              hideDepartmentFilter
            />
          </Suspense>

          {/* FAQs */}
          {enFaqs.length > 0 && (
            <section id="en-dept-faq" className="space-y-4">
              <h2 className="font-heading text-xl font-bold text-foreground inline-flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
                <span>Frequently Asked Questions ({deptSeo.nameEn})</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {enFaqs.map((faq) => (
                  <div
                    key={faq.qEn}
                    className="rounded-2xl border border-border/80 bg-card p-5 space-y-1.5"
                  >
                    <h3 className="text-sm font-bold text-foreground">{faq.qEn}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{faq.aEn}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Bidirectional Internal Cross-Linking Mesh */}
          <EnCrossLinkSection
            title={`Symptoms, Diagnostic Tests, Medicines & Guides for ${deptSeo.nameEn}`}
            links={crossLinks}
          />

          {/* Related Specialties */}
          <section className="space-y-3 pt-2">
            <h2 className="font-heading text-lg font-bold text-foreground">
              Explore Other Medical Departments in Feni
            </h2>
            <div className="flex flex-wrap gap-2">
              {relatedDepts.map((d) => (
                <Link
                  key={d.slug}
                  href={`/en/consultants/department/${d.slug}`}
                  prefetch={false}
                  className="px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:border-primary/40 hover:text-primary text-xs font-semibold text-foreground transition-colors"
                >
                  {d.nameEn}
                </Link>
              ))}
            </div>
          </section>

          <footer className="pt-6 border-t border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>
                Reviewed by{" "}
                <Link href="/about-us" prefetch={false} className="font-bold text-foreground underline">
                  Health Club Editorial Team
                </Link>
              </span>
            </div>
            <Link
              href={`/consultants/department/${deptSeo.slug}`}
              prefetch={false}
              className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>Bengali Department Page</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}
