import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Stethoscope,
  ShieldCheck,
  ArrowRight,
  HelpCircle,
  CalendarCheck,
  Sparkles,
  UserPlus,
  PhoneCall,
  HeartHandshake,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import HospitalDoctorQuickLinks from "@/components/consultants/HospitalDoctorQuickLinks";
import { getDoctors } from "@/dal/doctorQueries";
import { toDoctorCardItem } from "@/lib/doctorFormat";
import { detectUpazilaFromText } from "@/data/feniLocations";
import {
  isDoctorAvailableToday,
  isAvailableOnDay,
  getBangladeshDayInfo,
} from "@/lib/doctorAvailability";
import DoctorDirectory from "@/components/ui/DoctorDirectory";
import { DEPARTMENTS } from "@/components/consultants/consultantData";
import { DOCTOR_DEPARTMENTS_SEO } from "@/data/doctorSeoData";
import {
  toEnDoctorCardItem,
  EN_CONSULTANTS_HUB_FAQS,
  getEnConsultantsHubMetadata,
  generateEnConsultantsHubJsonLd,
} from "@/lib/seo/enConsultantsSeo";

export const dynamic = "force-static";
export const revalidate = false;

export const metadata: Metadata = getEnConsultantsHubMetadata();

export default async function EnglishConsultantsHubPage() {
  const doctors = await getDoctors();
  const doctorCards = doctors.map(toDoctorCardItem);
  const enDoctors = doctors.map(toEnDoctorCardItem);

  const todayInfo = getBangladeshDayInfo();
  const departmentCounts: Record<string, number> = { all: doctorCards.length };
  const upazilaCounts: Record<string, number> = { all: doctorCards.length };
  const dayCounts: Record<string, number> = {
    all: doctorCards.length,
    today: 0,
    "0": 0, "1": 0, "2": 0, "3": 0, "4": 0, "5": 0, "6": 0,
  };
  let availableTodayCount = 0;

  for (const doc of doctorCards) {
    const dept = doc.department || "other";
    departmentCounts[dept] = (departmentCounts[dept] || 0) + 1;
    const upazila = doc.upazila || detectUpazilaFromText(`${doc.chamberName} ${doc.chamberAddress}`);
    upazilaCounts[upazila] = (upazilaCounts[upazila] || 0) + 1;
    const availToday =
      isDoctorAvailableToday(doc) ||
      Boolean(
        doc.availableToday !== false &&
          doc.chambers?.some((c) => isAvailableOnDay(c.visitingDays, todayInfo.index))
      );
    if (availToday) {
      availableTodayCount += 1;
      dayCounts.today += 1;
    }
    for (let d = 0; d <= 6; d++) {
      if (
        isAvailableOnDay(doc.visitingDays, d) ||
        Boolean(doc.chambers?.some((c) => isAvailableOnDay(c.visitingDays, d)))
      ) {
        dayCounts[String(d)] += 1;
      }
    }
  }

  const departments = DEPARTMENTS.filter((d) => d.id !== "all").map((d) => ({
    id: d.id,
    labelEn: DOCTOR_DEPARTMENTS_SEO[d.id]?.nameEn || d.id,
    slug: d.id,
  }));
  const jsonLd = generateEnConsultantsHubJsonLd(enDoctors);

  return (
    <div className="bg-background min-h-screen py-6 sm:py-12">
      <JsonLd data={jsonLd} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-8">
        {/* Breadcrumbs & Language Link */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Specialist Doctors in Feni" },
            ]}
          />
          <InlineLanguageLink href="/consultants" targetLocale="bn" />
        </div>

        {/* Hero Header (1:1 parity with /consultants) */}
        <div className="text-center space-y-2 sm:space-y-3.5 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 sm:py-1 rounded-full bg-primary/10 text-emerald-800 dark:text-emerald-300 border border-primary/20 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            <Stethoscope className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>Feni Doctor List &amp; Chamber Directory</span>
          </div>
          <h1 className="font-heading text-xl sm:text-4xl md:text-5xl font-bold text-secondary dark:text-white tracking-tight">
            Specialist Doctors &amp; Chamber Directory in Feni{" "}
            <span className="block text-base sm:text-2xl md:text-3xl text-primary font-bold mt-0.5 sm:mt-1">
              ({enDoctors.length}+ BMDC-Verified Consultants)
            </span>
          </h1>
          <p className="text-[11px] sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Browse Feni specialist doctors across Medicine, Cardiology, Gynecology, Pediatrics, Orthopedics, ENT, Eye &amp; Surgery with chamber schedules, visiting hours, and direct serial hotlines.
          </p>
          <div className="pt-0.5 sm:pt-1 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <Link
              prefetch={false}
              href="/appointment"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-600 text-xs sm:text-sm font-bold transition-all shadow-xs hover:shadow-sm group cursor-pointer"
            >
              <CalendarCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:scale-110" />
              <span>3-Step Appointment Desk</span>
              <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              prefetch={false}
              href="/consultants/friday"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 text-xs sm:text-sm font-bold transition-all shadow-2xs hover:shadow-xs group cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary transition-transform group-hover:scale-110" />
              <span>Friday Specialists</span>
              <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-primary transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              prefetch={false}
              href="/doctor-registration"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-primary/10 hover:bg-primary/20 text-emerald-800 dark:text-emerald-300 border border-primary/30 text-xs sm:text-sm font-bold transition-all shadow-2xs hover:shadow-xs group cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary transition-transform group-hover:scale-110" />
              <span>Add Doctor or Chamber (Free)</span>
              <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-primary transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Sleek Trust & Feature Highlights Ribbon */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3.5 sm:py-2 rounded-full sm:rounded-2xl bg-card border border-border/80 shadow-2xs text-[11px] sm:text-xs">
            <div className="h-4 w-4 sm:h-7 sm:w-7 rounded-full sm:rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <ShieldCheck className="h-2.5 w-2.5 sm:h-4 sm:w-4" />
            </div>
            <div>
              <span className="font-bold text-foreground">Verified Specialists</span>
              <span className="text-muted-foreground text-[11px] hidden sm:inline ml-1.5">• Top Hospitals &amp; Experienced Doctors</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3.5 sm:py-2 rounded-full sm:rounded-2xl bg-card border border-border/80 shadow-2xs text-[11px] sm:text-xs">
            <div className="h-4 w-4 sm:h-7 sm:w-7 rounded-full sm:rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <PhoneCall className="h-2.5 w-2.5 sm:h-4 sm:w-4" />
            </div>
            <div>
              <span className="font-bold text-foreground">Direct Serial<span className="hidden sm:inline"> Support</span></span>
              <span className="text-muted-foreground text-[11px] hidden sm:inline ml-1.5">• Instant Hotline Call</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3.5 sm:py-2 rounded-full sm:rounded-2xl bg-card border border-border/80 shadow-2xs text-[11px] sm:text-xs">
            <div className="h-4 w-4 sm:h-7 sm:w-7 rounded-full sm:rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <HeartHandshake className="h-2.5 w-2.5 sm:h-4 sm:w-4" />
            </div>
            <div>
              <span className="font-bold text-foreground">10-30% Member Discount</span>
              <span className="text-muted-foreground text-[11px] hidden sm:inline ml-1.5">• Savings on Prescribed Tests</span>
            </div>
          </div>
        </div>

        {/* Interactive Searchable English Doctor Directory */}
        <section aria-label="Doctor directory and search">
          <Suspense fallback={<div className="h-96 animate-pulse bg-muted/20 rounded-3xl" />}>
            <DoctorDirectory
              doctors={doctorCards.slice(0, 12)}
              lazyFetchUrl="/api/doctors-cards"
              initialTotalDoctorsCount={doctorCards.length}
              initialDepartmentCounts={departmentCounts}
              initialUpazilaCounts={upazilaCounts}
              initialDayCounts={dayCounts}
              initialAvailableTodayCount={availableTodayCount}
              initialDept="all"
              initialUpazila="all"
              locale="en"
            />
          </Suspense>
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Department Pillar Hub Links */}
        <section aria-label="Medical departments" className="rounded-3xl border border-border/80 bg-card p-5 sm:p-7 space-y-4">
          <h2 className="font-heading text-lg sm:text-xl font-bold text-foreground">
            Browse Specialists by Medical Department
          </h2>
          <nav className="flex flex-wrap gap-2">
            {departments.map((dept) => (
              <Link
                key={dept.id}
                href={`/en/consultants/department/${dept.slug}`}
                prefetch={false}
                className="px-3.5 py-2 rounded-xl border border-border/80 bg-background hover:border-primary/40 hover:text-primary text-xs font-semibold text-foreground transition-colors"
              >
                {dept.labelEn}
              </Link>
            ))}
          </nav>
        </section>

        {/* Hospital-wise Quick Links */}
        <HospitalDoctorQuickLinks variant="grid" limit={6} locale="en" />

        {/* FAQs */}
        <section className="space-y-4 pt-4">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground inline-flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
            <span>Doctor Appointment &amp; Serial FAQs</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {EN_CONSULTANTS_HUB_FAQS.map((faq) => (
              <div
                key={faq.qEn}
                className="rounded-2xl border border-border/80 bg-card p-5 space-y-2"
              >
                <h3 className="text-sm font-bold text-foreground">{faq.qEn}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{faq.aEn}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="pt-6 border-t border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>
              Directory Maintained by{" "}
              <Link href="/about-us" prefetch={false} className="font-bold text-foreground underline">
                Health Club Editorial Team
              </Link>
            </span>
          </div>
          <Link
            href="/en/tests"
            prefetch={false}
            className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
          >
            <span>Explore Diagnostic Tests (10-30% Off)</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </div>
  );
}
