"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Hospital,
  ShieldAlert,
  Pill,
  HeartHandshake,
  MapPin,
  ArrowLeft,
  CheckCircle2,
  Tag,
  Image as ImageIcon,
  Star,
} from "lucide-react";
import { Doctor, Partner, Review, PartnerReviewStats } from "@/services/db";
import { Button } from "@/components/ui/button";
import { formatDiscount } from "@/lib/utils";
import { toBanglaNums } from "@/lib/utils";
import HospitalFacilityBadges from "./HospitalFacilityBadges";
import HospitalDiscountsSection from "./HospitalDiscountsSection";
import HospitalDoctorRoster from "./HospitalDoctorRoster";
import HospitalSpecialtyCrossLinks from "./HospitalSpecialtyCrossLinks";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FENI_HOSPITALS_DIRECTORY } from "@/data/feniHospitalsData";
import {
  resolvePartnerEnglishName,
  generateHospitalQuickSummaryEn,
  translateBengaliProfileTextToEn,
  toAsciiDigits,
} from "@/lib/seo/bilingualProfileHelper";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import HospitalContactSidebar from "./HospitalContactSidebar";
import HospitalGalleryModal from "./HospitalGalleryModal";
import HospitalSocialLinks from "./HospitalSocialLinks";
import HospitalFaqSection from "./HospitalFaqSection";
import ReviewSection from "@/components/reviews/ReviewSection";
import AdSenseUnit from "@/components/ads/AdSenseUnit";

interface HospitalProfileViewProps {
  partner: Partner;
  doctors: Doctor[];
  relatedPartners?: Partner[];
  initialStats?: PartnerReviewStats;
  initialReviews?: Review[];
  locale?: "bn" | "en";
}

export default function HospitalProfileView({
  partner,
  doctors,
  relatedPartners = [],
  initialStats,
  initialReviews,
  locale = "bn",
}: HospitalProfileViewProps) {
  const isEn = locale === "en";
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const fallbackImage =
    partner.category === "hospital"
      ? "/images/placeholders/hospital.webp"
      : partner.category === "diagnostic"
      ? "/images/placeholders/diagnostic.webp"
      : "/images/placeholders/pharmacy.webp";

  const getCategoryLabel = (category: string) => {
    if (isEn) {
      switch (category) {
        case "hospital":
          return "Specialized Hospital";
        case "diagnostic":
          return "Diagnostic & Pathology Center";
        case "pharmacy":
          return "Model Pharmacy";
        default:
          return "Healthcare Partner";
      }
    }
    switch (category) {
      case "hospital":
        return "স্পেশালাইজড হাসপাতাল";
      case "diagnostic":
        return "ডায়াগনস্টিক ও প্যাথলজি সেন্টার";
      case "pharmacy":
        return "মডেল ফার্মেসি";
      default:
        return "স্বাস্থ্যসেবা পার্টনার";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "hospital":
        return <Hospital className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-500" />;
      case "diagnostic":
        return <ShieldAlert className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-indigo-500" />;
      case "pharmacy":
        return <Pill className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-500" />;
      default:
        return <HeartHandshake className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-emerald-500" />;
    }
  };

  const matchedDir = FENI_HOSPITALS_DIRECTORY.find(
    (item) => item.partnerSlug === partner.slug || item.id === partner.id
  );
  const nameEn = resolvePartnerEnglishName(partner, matchedDir?.nameEn);
  const addressEn = translateBengaliProfileTextToEn(partner.address);
  const hoursEn = translateBengaliProfileTextToEn(partner.workingHours);
  const hospitalSummaryEn = generateHospitalQuickSummaryEn(partner, nameEn, doctors.length);

  return (
    <div className="bg-background min-h-screen py-4 sm:py-8 lg:py-10">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        
        {/* Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={
              isEn
                ? [
                    { label: "Home", href: "/en" },
                    { label: "Partner Network", href: "/en/partner-hospitals" },
                    {
                      label: getCategoryLabel(partner.category),
                      href: `/en/partner-hospitals/category/${partner.category}`,
                    },
                    { label: nameEn },
                  ]
                : [
                    { label: "হোম", href: "/" },
                    { label: "পার্টনার নেটওয়ার্ক", href: "/partner-hospitals" },
                    { label: getCategoryLabel(partner.category), href: `/partner-hospitals/category/${partner.category}` },
                    { label: partner.name },
                  ]
            }
          />
          <InlineLanguageLink
            href={
              isEn
                ? `/partner-hospitals/${encodeURIComponent(partner.slug || partner.id)}`
                : `/en/partner-hospitals/${encodeURIComponent(partner.slug || partner.id)}`
            }
            targetLocale={isEn ? "bn" : "en"}
          />
        </div>

        {/* Back Link */}
        <div>
          <Link
            prefetch={false}
            href={isEn ? "/en/partner-hospitals" : "/partner-hospitals"}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-dark transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>
              {isEn ? "Back to All Partner Facilities" : "সকল পার্টনার প্রতিষ্ঠানে ফিরে যান"}
            </span>
          </Link>
        </div>

        {/* Mobile-First Hero Card Banner */}
        <div className="rounded-3xl overflow-hidden border border-border/80 bg-card shadow-sm">
          {/* Top Cover Visual */}
          <div className="relative h-36 sm:h-52 md:h-60 w-full bg-slate-900 overflow-hidden">
            <Image
              src={partner.imageUrl || fallbackImage}
              alt={`${isEn ? nameEn : partner.name} (${nameEn}) - ${getCategoryLabel(partner.category)} Feni`}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover opacity-70 filter brightness-90 hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />

            {/* Floating Badges on Top of Cover */}
            <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2 z-10">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-background/95 text-foreground backdrop-blur-md shadow-xs flex items-center gap-1.5 border border-border/60">
                  {getCategoryIcon(partner.category)}
                  <span>{getCategoryLabel(partner.category)}</span>
                </span>
                <span className="px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold bg-emerald-500/90 text-white backdrop-blur-md shadow-xs flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  <span>{isEn ? "Verified Partner" : "ভেরিফাইড পার্টনার"}</span>
                </span>
                {initialStats && initialStats.totalReviews > 0 && (
                  <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold bg-background/95 text-amber-600 dark:text-amber-400 backdrop-blur-md shadow-xs flex items-center gap-1 border border-border/60">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-500" />
                    <span>
                      {isEn
                        ? toAsciiDigits(String(initialStats.averageRating))
                        : toBanglaNums(initialStats.averageRating)}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-normal">
                      {isEn
                        ? `(${initialStats.totalReviews} Reviews)`
                        : `(${toBanglaNums(initialStats.totalReviews)} টি রিভিউ)`}
                    </span>
                  </span>
                )}
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsGalleryOpen(true)}
                className="h-7 sm:h-8 px-2.5 sm:px-3 rounded-full text-[11px] sm:text-xs bg-background/95 hover:bg-background text-foreground backdrop-blur-md shadow-xs cursor-pointer border border-border/60 shrink-0"
              >
                <ImageIcon className="h-3.5 w-3.5 mr-1 text-primary" />
                <span>{isEn ? "Photo Gallery" : "ছবি গ্যালারি"}</span>
              </Button>
            </div>
          </div>

          {/* Partner Primary Info Bar Below Cover (Mobile-First Layout) */}
          <div className="p-4 sm:p-6 lg:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 bg-card border-t border-border/40">
            <div className="space-y-1.5 min-w-0 flex-1">
              <h1 id="partner-profile-header" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-secondary dark:text-white font-heading tracking-tight leading-snug">
                {isEn ? nameEn : partner.name}
                {!isEn && nameEn && (
                  <span className="block text-sm sm:text-base font-medium text-muted-foreground mt-0.5 sm:mt-1">
                    {nameEn}
                  </span>
                )}
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-primary shrink-0" />
                  <span className="leading-relaxed">
                    {isEn ? (
                      addressEn || partner.address
                    ) : (
                      <>
                        {partner.address}
                        {addressEn && addressEn !== partner.address ? ` (${addressEn})` : ""}
                      </>
                    )}
                  </span>
                </span>
                {partner.workingHours && (
                  <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-muted-foreground/80 font-medium">
                    <span>•</span>
                    <span>
                      {isEn ? (
                        hoursEn || partner.workingHours
                      ) : (
                        <>
                          {partner.workingHours}
                          {hoursEn && hoursEn !== partner.workingHours ? ` (${hoursEn})` : ""}
                        </>
                      )}
                    </span>
                  </span>
                )}
              </div>

              {/* Quick Social & Web Chips */}
              <div className="pt-1">
                <HospitalSocialLinks partner={partner} variant="chips" />
              </div>
            </div>

            {/* Highlight Discount Box */}
            <div className="shrink-0 bg-primary/10 dark:bg-primary/15 border border-primary/25 rounded-2xl p-3 sm:p-4 flex items-center justify-between md:justify-center gap-3 sm:gap-4 shadow-2xs">
              <div className="p-2 sm:p-2.5 rounded-xl bg-primary text-white shadow-xs shrink-0">
                <Tag className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div>
                <p className="text-[10px] sm:text-[11px] uppercase font-bold text-muted-foreground tracking-wider font-mono">
                  {isEn ? "Member Discount" : "মেম্বার ডিসকাউন্ট (Test Discount)"}
                </p>
                <p className="text-base sm:text-xl font-black text-primary font-heading">
                  {isEn
                    ? toAsciiDigits(formatDiscount(partner.discount)).replace(/ছাড়|ডিসকাউন্ট/g, "Discount")
                    : formatDiscount(partner.discount)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8 items-start">
          
          {/* Main Left Column (2 Cols) */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            {/* English Quick Summary Capsule (AEO & Bilingual Partner Overview) */}
            <section
              id="partner-english-summary"
              aria-label="English Partner Overview & Discount Guide"
              className="geo-answer-capsule rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/5 via-card to-emerald-500/5 p-4 sm:p-6 shadow-2xs space-y-2"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  Overview &amp; Member Benefits (EN)
                </span>
                <span className="text-[11px] font-semibold text-muted-foreground">
                  Feni Sadar • 10-30% Member Discount
                </span>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-sans">
                {hospitalSummaryEn}
              </p>
            </section>

            {/* Section 1: Itemized Department Discounts */}
            <div className="p-4 sm:p-6 rounded-3xl border border-border/80 bg-card shadow-2xs">
              <HospitalDiscountsSection partner={partner} />
            </div>

            {/* Section 2: Facility Badges & Infrastructure */}
            <div className="p-4 sm:p-6 rounded-3xl border border-border/80 bg-card shadow-2xs">
              <HospitalFacilityBadges partner={partner} />
            </div>

            {/* Section 3: Resident Consultant Doctors Roster */}
            <div className="p-4 sm:p-6 rounded-3xl border border-border/80 bg-card shadow-2xs">
              <HospitalDoctorRoster doctors={doctors} partner={partner} />
            </div>

            {/* Section 3.5: Specialty Departments & Feni Doctor Roster Cross-Links */}
            <div className="p-4 sm:p-6 rounded-3xl border border-border/80 bg-card shadow-2xs">
              <HospitalSpecialtyCrossLinks partner={partner} doctors={doctors} />
            </div>

            {/* Section 4: Conversational FAQs (AEO & Rich Snippet Accordion) */}
            <div className="p-4 sm:p-6 rounded-3xl border border-border/80 bg-card shadow-2xs">
              <HospitalFaqSection partner={partner} doctors={doctors} />
            </div>

            {/* Section 5: Verified Member Reviews & Rating System */}
            <div className="p-4 sm:p-6 rounded-3xl border border-border/80 bg-card shadow-2xs">
              <ReviewSection
                partner={partner}
                initialStats={initialStats}
                initialReviews={initialReviews}
              />
            </div>

          </div>

          {/* Sidebar Right Column (1 Col) */}
          <div className="lg:col-span-1 sticky top-24 space-y-6">
            <HospitalContactSidebar
              partner={partner}
              relatedPartners={relatedPartners}
            />
            {/* Sponsored Sidebar Ad Unit */}
            <AdSenseUnit variant="sidebar" format="rectangle" />
          </div>

        </div>

      </div>

      {/* Lightbox Gallery Modal */}
      <HospitalGalleryModal
        partner={partner}
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
      />
    </div>
  );
}
