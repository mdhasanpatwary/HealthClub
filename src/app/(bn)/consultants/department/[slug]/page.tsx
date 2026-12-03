import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { Stethoscope, ShieldCheck, PhoneCall, HeartHandshake, HelpCircle, Building2, ArrowRight } from "lucide-react";
import dynamic from "next/dynamic";
import JsonLd from "@/components/seo/JsonLd";
import DoctorDirectory from "@/components/ui/DoctorDirectory";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FENI_HOSPITALS_DIRECTORY } from "@/data/feniHospitalsData";
import { DepartmentDiagnosticGuides } from "@/components/consultants/DepartmentDiagnosticGuides";

const CommunityNetworkCTA = dynamic(
  () => import("@/components/common/CommunityNetworkCTA"),
  { ssr: true }
);
import { getDoctorsByDepartment } from "@/dal/doctorQueries";
import { toDoctorCardItem } from "@/lib/doctorFormat";
import { getSymptomsByDepartmentAction } from "@/app/actions/symptomActions";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { getDepartmentSeoConfig, getAllDepartmentSlugs, DOCTOR_DEPARTMENTS_SEO } from "@/data/doctorSeoData";
import { generateConsultantDepartmentJsonLd, getHighDensityDepartmentFaqs } from "../../utils/consultantJsonLd";
import { resolveCanonicalDepartmentSlug } from "@/data/doctorSlugAliases";
import { fitMetaTitle, fitMetaDescription } from "@/lib/seo/serpSnippetsHelper";
import { DEPARTMENT_PILLAR_MAP } from "@/data/blog/departmentBlogMapping";
import { DepartmentIntroCapsule } from "./components/DepartmentIntroCapsule";
import { DepartmentChamberBookingGuide } from "./components/DepartmentChamberBookingGuide";
import { DepartmentRelatedSymptoms } from "./components/DepartmentRelatedSymptoms";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";

export const revalidate = false; // Pure static SSG (zero ISR writes)
export const dynamicParams = false; // All valid departments pre-rendered at build; unknown slugs get 404 (saves ISR reads). Known aliases redirect at edge via redirectRules.ts.

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllDepartmentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  if (!slug || slug === "all" || slug === "other") {
    notFound();
  }

  const canonicalDept = resolveCanonicalDepartmentSlug(slug) || slug;
  const deptSeo = getDepartmentSeoConfig(canonicalDept);

  if (!deptSeo) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/consultants/department/${deptSeo.slug}`;

  // Clean natural Bengali title <= 60 chars (English version is served cleanly at /en/consultants/department/[slug])
  const deptBnClean = deptSeo.nameBn.replace(/\s*\([^)]*\)/g, "").trim();
  const deptBnName = deptBnClean.split(" ও ")[0].trim();
  const deptEnName = deptSeo.nameEn.replace(/\s*\([^)]*\)/g, "").split(" & ")[0].trim();

  const titleCandidates = [
    `ফেনী ${deptSeo.nameBn} ডাক্তার তালিকা ২০২৬`,
    `ফেনী ${deptBnClean} ডাক্তার তালিকা ২০২৬ | হেলথ ক্লাব`,
    `ফেনী ${deptBnClean} ডাক্তার তালিকা ২০২৬`,
    `ফেনী ${deptBnName} ডাক্তার তালিকা ২০২৬ | হেলথ ক্লাব`,
    `ফেনী ${deptBnName} ডাক্তার তালিকা ২০২৬`,
  ];
  const pageTitle =
    titleCandidates.find((t) => t.length <= 60) ||
    fitMetaTitle(`ফেনী ${deptBnName} ডাক্তার তালিকা`, 60);

  // Hybrid Description strictly 140-155 chars preserving BOTH Bengali & English intent
  const shortBn = `ফেনী ${deptBnName} ডাক্তার তালিকা, চেম্বার ও সরাসরি সিরিয়াল।`;
  const shortEn = `Best ${deptEnName} doctors in Feni (${deptEnName} specialist list & schedules).`;
  const pageDesc = fitMetaDescription(
    deptSeo.metaDescriptionEn ? `${shortBn} ${shortEn}` : deptSeo.metaDescriptionBn
  );

  return {
    title: pageTitle,
    description: pageDesc,
    keywords: deptSeo.keywords,
    alternates: buildCanonicalAlternates(canonicalUrl, {
      bnUrl: canonicalUrl,
      enUrl: `${SITE_URL}/en/consultants/department/${deptSeo.slug}`,
    }),
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: canonicalUrl,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDesc,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export default async function DepartmentLandingPage({ params }: PageProps) {
  const { slug } = await params;
  if (!slug || slug === "all" || slug === "other") {
    notFound();
  }

  const canonicalDept = resolveCanonicalDepartmentSlug(slug);
  if (canonicalDept && canonicalDept !== slug) {
    permanentRedirect(`/consultants/department/${encodeURIComponent(canonicalDept)}`);
  }

  const deptSeo = getDepartmentSeoConfig(slug);

  if (!deptSeo) {
    notFound();
  }

  const [deptDoctors, deptSymptoms] = await Promise.all([
    getDoctorsByDepartment(slug),
    getSymptomsByDepartmentAction(slug),
  ]);
  const pageUrl = `${SITE_URL}/consultants/department/${deptSeo.slug}`;

  const departmentFaqs = getHighDensityDepartmentFaqs(deptSeo);
  const jsonLdData = generateConsultantDepartmentJsonLd({
    pageUrl,
    deptSeo,
    deptDoctors,
  });

  // Top related departments for interlinking
  const relatedDepartments = Object.values(DOCTOR_DEPARTMENTS_SEO)
    .filter((d) => d.slug !== slug)
    .slice(0, 8);

  return (
    <div className="bg-background min-h-screen py-4 sm:py-10">
      <JsonLd data={jsonLdData} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-10">

        {/* Semantic Breadcrumbs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "হোম", labelEn: "Home", href: "/" },
              { label: "বিশেষজ্ঞ ডাক্তার", labelEn: "Specialist Doctors", href: "/consultants" },
              { label: deptSeo.nameBn, labelEn: deptSeo.nameEn },
            ]}
          />
          <InlineLanguageLink
            href={`/en/consultants/department/${deptSeo.slug}`}
            targetLocale="en"
          />
        </div>

        {/* Hero Section */}
        <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-emerald-800 dark:text-emerald-300 border border-primary/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
            <Stethoscope className="h-3.5 w-3.5" />
            <span>{deptSeo.heroBadgeBn}</span>
            {deptSeo.heroBadgeEn && (
              <span className="text-muted-foreground font-normal">| {deptSeo.heroBadgeEn}</span>
            )}
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold text-secondary dark:text-white tracking-tight">
            {deptSeo.heroHeadlineBn}
            {deptSeo.heroHeadlineEn && (
              <span className="block text-base sm:text-xl font-medium text-muted-foreground mt-1.5 sm:mt-2">
                {deptSeo.heroHeadlineEn}
              </span>
            )}
          </h1>
          <p className="text-xs sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {deptSeo.introDescriptionBn}
          </p>

          {/* Clinical Scope Pills */}
          {deptSeo.clinicalScopeBn && deptSeo.clinicalScopeBn.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 pt-2">
              {deptSeo.clinicalScopeBn.map((item, idx) => {
                const enItem = deptSeo.clinicalScopeEn?.[idx];
                return (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-muted text-[11px] sm:text-xs font-medium text-foreground border border-border/60"
                  >
                    {item} {enItem ? <span className="text-muted-foreground font-normal">({enItem})</span> : null}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        {/* High-Density GEO / BLUF Direct Answer Capsule */}
        <div className="max-w-4xl mx-auto">
          <DepartmentIntroCapsule
            deptSeo={deptSeo}
            doctorCount={deptDoctors.length}
            pillarGuide={DEPARTMENT_PILLAR_MAP[deptSeo.slug]}
          />
        </div>

        {/* Highlight Feature Badges */}
        <div className="grid grid-cols-3 sm:grid-cols-3 gap-1.5 sm:gap-4 max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1 sm:gap-3 p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-card border border-border/80 shadow-xs">
            <div className="h-6 w-6 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <ShieldCheck className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            </div>
            <div>
              <div className="text-[10px] sm:text-sm font-bold text-foreground">যাচাইকৃত বিশেষজ্ঞ</div>
              <p className="text-[11px] sm:text-xs text-muted-foreground hidden sm:block">বিএমডিসি নিবন্ধিত অভিজ্ঞ চিকিৎসক</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1 sm:gap-3 p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-card border border-border/80 shadow-xs">
            <div className="h-6 w-6 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <PhoneCall className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            </div>
            <div>
              <div className="text-[10px] sm:text-sm font-bold text-foreground">সরাসরি সিরিয়াল</div>
              <p className="text-[11px] sm:text-xs text-muted-foreground hidden sm:block">চেম্বারে সরাসরি সিরিয়াল কল সুবিধা</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-1 sm:gap-3 p-2 sm:p-4 rounded-xl sm:rounded-2xl bg-card border border-border/80 shadow-xs">
            <div className="h-6 w-6 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <HeartHandshake className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            </div>
            <div>
              <div className="text-[10px] sm:text-sm font-bold text-foreground">মেম্বার বিশেষ ছাড়</div>
              <p className="text-[11px] sm:text-xs text-muted-foreground hidden sm:block">১০-৩০% মেম্বার ছাড় টেস্ট ও ল্যাবে</p>
            </div>
          </div>
        </div>

        {/* Chamber Booking Step-by-Step Instructions */}
        <DepartmentChamberBookingGuide departmentNameBn={deptSeo.nameBn} />

        {/* Interactive Doctor Directory with pre-selected department */}
        <div className="sm:bg-muted/30 sm:border sm:border-border/80 sm:rounded-3xl sm:p-8">
          <Suspense fallback={<div className="h-96 animate-pulse bg-muted/20 rounded-3xl" />}>
            <DoctorDirectory
              doctors={deptDoctors.map(toDoctorCardItem)}
              initialDept={slug}
              initialUpazila="all"
              isDepartmentPage={true}
            />
          </Suspense>
        </div>

        {/* Contextual Diagnostic Test Pricing Guides & Member Savings Hub */}
        <DepartmentDiagnosticGuides
          departmentId={slug}
          departmentNameBn={deptSeo.nameBn}
        />

        {/* Partner Hospitals Cross-Linking Hub */}
        <div className="max-w-5xl mx-auto space-y-4 pt-4 border-t border-border/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider mb-1">
                <Building2 className="h-3.5 w-3.5" />
                <span>ফেনী সদর পার্টনার নেটওয়ার্ক</span>
              </div>
              <h2 className="text-base sm:text-xl font-bold text-foreground font-heading">
                {deptSeo.nameBn} সেবা ও সহযোগী হাসপাতালসমূহ
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                হেলথ ক্লাব ডিজিটাল মেম্বার কার্ডে পান ১০-৩০% মেম্বার ছাড় ও দ্রুত সেবা
              </p>
            </div>
            <Link
              prefetch={false}
              href="/partner-hospitals"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>সকল পার্টনার প্রতিষ্ঠান</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FENI_HOSPITALS_DIRECTORY.filter((h) => h.isPartner && h.partnerSlug).slice(0, 6).map((hospital) => (
              <Link
                key={hospital.id}
                href={`/partner-hospitals/${hospital.partnerSlug}`}
                prefetch={false}
                className="p-3.5 rounded-2xl bg-card hover:bg-primary/5 border border-border/80 hover:border-primary/40 transition-all duration-200 group flex flex-col justify-between gap-2 shadow-2xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1 text-[10px]">
                    <span className="font-semibold text-muted-foreground">{hospital.categoryBn}</span>
                    <span className="font-bold px-1.5 py-0.2 rounded-md bg-primary/15 text-primary">
                      {hospital.memberDiscountBn || "১০-৩০% মেম্বার ছাড়"}
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {hospital.nameBn}
                  </h3>
                  <p className="text-[11px] text-muted-foreground line-clamp-1">
                    {hospital.addressBn}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-1 text-[11px] font-semibold text-primary">
                  <span>হাসপাতাল বিস্তারিত ও চেম্বার</span>
                  <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Department Related Clinical Symptoms & Guidance */}
        <DepartmentRelatedSymptoms
          symptoms={deptSymptoms}
          departmentNameBn={deptSeo.nameBn}
        />

        {/* Department-Curated FAQ Section (AEO & Speakable Featured Snippets) */}
        {departmentFaqs && departmentFaqs.length > 0 && (
          <div className="max-w-4xl mx-auto space-y-4 pt-4">
            <div className="flex items-center gap-2 text-foreground font-bold text-lg sm:text-xl">
              <HelpCircle className="h-5 w-5 text-primary" />
              <h2 id="dept-heading">
                {deptSeo.nameBn} সংক্রান্ত সাধারণ জিজ্ঞাসা ও উত্তর
                {deptSeo.nameEn && (
                  <span className="block text-xs sm:text-sm font-normal text-muted-foreground mt-0.5">
                    Frequently Asked Questions (FAQ) about {deptSeo.nameEn} in Feni
                  </span>
                )}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {departmentFaqs.map((faq, i) => (
                <div key={i} className="p-4 rounded-2xl bg-card border border-border/80 shadow-xs space-y-2">
                  <h3 className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                    {faq.question}
                  </h3>
                  <p className="faq-answer text-[11px] sm:text-xs text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other Medical Departments in Feni (Internal Linking Hub) */}
        <div className="max-w-5xl mx-auto space-y-3 pt-6 border-t border-border/80">
          <div className="text-center sm:text-left">
            <h3 className="text-sm font-bold text-foreground">ফেনীর অন্যান্য বিশেষজ্ঞ বিভাগসমূহ</h3>
            <p className="text-xs text-muted-foreground">প্রয়োজনীয় বিশেষজ্ঞ ডাক্তার খুঁজে নিতে বিভাগ নির্বাচন করুন</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {relatedDepartments.map((dept) => (
              <Link
                key={dept.slug}
                href={`/consultants/department/${dept.slug}`}
                prefetch={false}
                className="px-3 py-1.5 rounded-xl bg-card hover:bg-primary/10 hover:text-primary hover:border-primary/40 border border-border/80 text-xs font-medium text-foreground transition-all duration-200"
              >
                {dept.nameBn}
              </Link>
            ))}
            <Link
              prefetch={false}
              href="/consultants"
              className="px-3 py-1.5 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary/90 transition-colors shadow-xs"
            >
              সকল ডাক্তার দেখুন →
            </Link>
          </div>
        </div>

        {/* Community Collaboration CTA */}
        <CommunityNetworkCTA />
      </div>
    </div>
  );
}
