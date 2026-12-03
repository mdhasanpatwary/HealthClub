import { Suspense } from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import DoctorDirectory from "@/components/ui/DoctorDirectory";
import DepartmentSpecialtyGrid from "@/components/consultants/DepartmentSpecialtyGrid";
import ConsultantsFAQ from "@/components/consultants/ConsultantsFAQ";
import HospitalDoctorQuickLinks from "@/components/consultants/HospitalDoctorQuickLinks";
import AllDoctorsCrawlableIndex from "@/components/consultants/AllDoctorsCrawlableIndex";
import CommunityNetworkCTA from "@/components/common/CommunityNetworkCTA";
import { getDoctors } from "@/dal/doctorQueries";
import { toDoctorCardItem } from "@/lib/doctorFormat";
import { detectUpazilaFromText } from "@/data/feniLocations";
import {
  isDoctorAvailableToday,
  isAvailableOnDay,
  getBangladeshDayInfo,
} from "@/lib/doctorAvailability";
import Link from "next/link";
import { Stethoscope, ShieldCheck, HeartHandshake, PhoneCall, UserPlus, ArrowRight, Sparkles, CalendarCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SITE_URL, DEFAULT_OG_IMAGES, DEFAULT_TWITTER_IMAGES } from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

import { generateConsultantsDirectoryJsonLd } from "./utils/consultantJsonLd";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG (on-demand revalidated on doctor updates)

export async function generateMetadata(): Promise<Metadata> {
  const ogTitle = "ফেনী ডাক্তার তালিকা ২০২৬ | Feni Doctor List [চেম্বার ও ফি]";
  const ogDesc = "ফেনী ডাক্তার তালিকা (Feni Doctor List): মেডিসিন, গাইনী, শিশু ও হৃদরোগ বিশেষজ্ঞ ডাক্তারের চেম্বার শিডিউল ও সরাসরি সিরিয়াল হটলাইন। টেস্টে পান ১০-৩০% মেম্বার ছাড়।";

  return {
    title: ogTitle,
    description: ogDesc,
    alternates: buildCanonicalAlternates(`${SITE_URL}/consultants`, {
      bnUrl: `${SITE_URL}/consultants`,
      enUrl: `${SITE_URL}/en/consultants`,
    }),
    keywords: [
      "feni doctor list",
      "feni doctor serial number",
      "feni doctor appointment",
      "feni doctors info",
      "feni doctor schedule",
      "ফেনী ডাক্তার তালিকা",
      "ফেনী সদর ডাক্তার তালিকা",
      "ফেনী ডাক্তারদের তথ্য",
      "ফেনী ডাক্তার সিরিয়াল",
      "ফেনীর ডাক্তারদের চেম্বার ও সময়সূচী",
      "ফেনীতে আজ কোন ডাক্তার বসেন",
      "ফেনীতে শুক্রবার কোন ডাক্তার বসেন",
      "শুক্রবার বসা ডাক্তার ফেনী",
      "ফেনী শুক্রবার ডাক্তার চেম্বার",
      "friday doctor in feni",
      "ফেনীতে সেরা মেডিসিন বিশেষজ্ঞ",
      "ফেনী সদর ডায়াগনস্টিক টেস্টের খরচ",
      "ফেনী হাসপাতাল সিরিয়াল",
      "feni doctor",
      "feni doctor info",
      "feni specialist doctors",
      "feni doctor phone number",
      "ফেনী ডাক্তার",
      "ফেনীর বিশেষজ্ঞ ডাক্তার",
      "ফেনী ডাক্তার চেম্বার",
      "ফেনী হাসপাতাল ডাক্তার সিরিয়াল",
      "Medicine specialist doctor in Feni",
      "Gynecologist in Feni",
      "Pediatrician in Feni",
      "Psychiatrist in Feni",
      "Orthopedic doctor in Feni",
      "Cardiologist in Feni",
      "Health Club doctor directory",
      "Feni Sadar doctor serial",
      "doctor appointment Feni Bangladesh",
    ],
    openGraph: {
      title: ogTitle,
      description: ogDesc,
      url: `${SITE_URL}/consultants`,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDesc,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export default async function ConsultantsPage() {
  // Fetch doctors server-side via Data Access Layer
  const doctors = await getDoctors();
  const doctorCards = doctors.map(toDoctorCardItem);

  // Precompute department, upazila, today, and weekly day counts server-side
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
    if (
      dept === "diabetes" ||
      ["ডায়াবেটিস", "diabetes", "হরমোন", "hormone", "থাইরয়েড", "thyroid", "endocrin"].some((k) =>
        (doc.specialty || "").toLowerCase().includes(k)
      )
    ) {
      if (dept !== "diabetes") {
        departmentCounts["diabetes"] = (departmentCounts["diabetes"] || 0) + 1;
      }
    }
    const upz = doc.upazila || (doc.chamberAddress ? detectUpazilaFromText(doc.chamberAddress) : "feni-sadar");
    upazilaCounts[upz] = (upazilaCounts[upz] || 0) + 1;

    const availToday =
      isDoctorAvailableToday(doc) ||
      Boolean(
        doc.availableToday !== false &&
          doc.chambers?.some((c) => isAvailableOnDay(c.visitingDays, todayInfo.index))
      );
    if (availToday) {
      availableTodayCount++;
      dayCounts.today++;
    }
    for (let d = 0; d < 7; d++) {
      if (
        isAvailableOnDay(doc.visitingDays, d) ||
        Boolean(doc.chambers?.some((c) => isAvailableOnDay(c.visitingDays, d)))
      ) {
        dayCounts[String(d)]++;
      }
    }
  }

  // Structured Data for Google Rich Snippets & AI Search Engines (AEO & Speakable Specification)
  const jsonLdData = generateConsultantsDirectoryJsonLd({
    pageUrl: `${SITE_URL}/consultants`,
    doctors,
  });

  return (
    <div className="bg-background min-h-screen py-4 sm:py-12">
      <JsonLd data={jsonLdData} />
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 space-y-4 sm:space-y-8">
        {/* Breadcrumbs Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "হোম", labelEn: "Home", href: "/" },
              { label: "ডাক্তার ও কনসালট্যান্টস", labelEn: "Specialist Doctors Feni" },
            ]}
          />
          <InlineLanguageLink href="/en/consultants" targetLocale="en" />
        </div>
        
        {/* Page Header */}
        <div className="text-center space-y-2 sm:space-y-3.5 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 sm:py-1 rounded-full bg-primary/10 text-emerald-800 dark:text-emerald-300 border border-primary/20 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
            <Stethoscope className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>ফেনী ডাক্তার তালিকা ও চেম্বার ডিরেক্টরি</span>
          </div>
          <h1 className="font-heading text-xl sm:text-4xl md:text-5xl font-bold text-secondary dark:text-white tracking-tight">
            ফেনী ডাক্তার তালিকা ও চেম্বার ডিরেক্টরি{" "}
            <span className="block text-base sm:text-2xl md:text-3xl text-primary font-bold mt-0.5 sm:mt-1">
              (Feni Doctor List & Chamber Schedule)
            </span>
          </h1>
          <p className="text-[11px] sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            ফেনীর সকল হাসপাতালের বিশেষজ্ঞ ডাক্তারদের তালিকা, চেম্বার শিডিউল, রোগী দেখার সময়সূচী এবং সরাসরি সিরিয়াল নাম্বার ও অ্যাপয়েন্টমেন্ট তথ্য।
          </p>
          <div className="pt-0.5 sm:pt-1 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <Link
              prefetch={false}
              href="/appointment"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-600 text-xs sm:text-sm font-bold transition-all shadow-xs hover:shadow-sm group cursor-pointer"
            >
              <CalendarCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:scale-110" />
              <span>৩-ধাপে ডাক্তার সিরিয়াল নিন (Appointment Desk)</span>
              <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              prefetch={false}
              href="/consultants/friday"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 text-xs sm:text-sm font-bold transition-all shadow-2xs hover:shadow-xs group cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary transition-transform group-hover:scale-110" />
              <span>শুক্রবার বিশেষজ্ঞ তালিকা (Friday Specialists)</span>
              <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-primary transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              prefetch={false}
              href="/doctor-registration"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-primary/10 hover:bg-primary/20 text-emerald-800 dark:text-emerald-300 border border-primary/30 text-xs sm:text-sm font-bold transition-all shadow-2xs hover:shadow-xs group cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary transition-transform group-hover:scale-110" />
              <span>নতুন ডাক্তার বা চেম্বার যুক্ত করুন (ফ্রি)</span>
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
              <span className="font-bold text-foreground">যাচাইকৃত বিশেষজ্ঞ</span>
              <span className="text-muted-foreground text-[11px] hidden sm:inline ml-1.5">• শীর্ষ হাসপাতাল ও অভিজ্ঞ চিকিৎসক</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3.5 sm:py-2 rounded-full sm:rounded-2xl bg-card border border-border/80 shadow-2xs text-[11px] sm:text-xs">
            <div className="h-4 w-4 sm:h-7 sm:w-7 rounded-full sm:rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <PhoneCall className="h-2.5 w-2.5 sm:h-4 sm:w-4" />
            </div>
            <div>
              <span className="font-bold text-foreground">সরাসরি সিরিয়াল<span className="hidden sm:inline"> সুবিধা</span></span>
              <span className="text-muted-foreground text-[11px] hidden sm:inline ml-1.5">• তাৎক্ষণিক হটলাইন কল</span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3.5 sm:py-2 rounded-full sm:rounded-2xl bg-card border border-border/80 shadow-2xs text-[11px] sm:text-xs">
            <div className="h-4 w-4 sm:h-7 sm:w-7 rounded-full sm:rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <HeartHandshake className="h-2.5 w-2.5 sm:h-4 sm:w-4" />
            </div>
            <div>
              <span className="font-bold text-foreground">১০-৩০% মেম্বার ছাড়</span>
              <span className="text-muted-foreground text-[11px] hidden sm:inline ml-1.5">• প্রেসক্রিপশন টেস্টে সাশ্রয়</span>
            </div>
          </div>
        </div>

        {/* Interactive Directory Component */}
        <section aria-label="ডাক্তার ডিরেক্টরি ও অনুসন্ধান">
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
            />
          </Suspense>
        </section>

        {/* High-Viewability Sponsored Banner Unit */}
        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Complete Crawlable A-Z Accordion Index for All Doctors (Prevents Orphan Pages & Preserves Sleek UX) */}
        <AllDoctorsCrawlableIndex doctors={doctors} />

        {/* Server-Rendered (RSC) Medical Departments & Upazila Directory Links for 100% SEO Crawlability */}
        <DepartmentSpecialtyGrid
          departmentCounts={departmentCounts}
          upazilaCounts={upazilaCounts}
        />

        {/* Dedicated "হাসপাতাল অনুযায়ী ডাক্তার" Navigation Grid (Streamlined to 6 Featured Facilities) */}
        <HospitalDoctorQuickLinks variant="grid" limit={6} />

        {/* Answer Engine Optimization (AEO) FAQ Section */}
        <ConsultantsFAQ />

        {/* Healthcare & Emergency Community Collaboration CTA */}
        <CommunityNetworkCTA />

      </div>
    </div>
  );
}
