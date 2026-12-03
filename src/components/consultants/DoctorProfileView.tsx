import Link from "next/link";
import {
  Building2, Stethoscope, CheckCircle2,
  ArrowLeft, ShieldCheck, Activity, Star, Sparkles
} from "lucide-react";
import { Doctor, Partner } from "@/services/db";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DoctorAvatar } from "@/components/ui/doctors/DoctorAvatar";
import { DoctorAvailabilityBadge, DoctorNoticeBanner } from "@/components/ui/doctors/DoctorAvailabilityBadge";
import { DEPT_ICONS, CLINICAL_FOCUS_MAP, DEPT_LABEL_MAP } from "./consultantData";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DoctorRelatedGuidesSection } from "./DoctorRelatedGuidesSection";
import { DoctorCategoryKnowledgeCard } from "./DoctorCategoryKnowledgeCard";
import { DoctorQuickSummary } from "./DoctorQuickSummary";
import { DoctorChamberSchedule } from "./DoctorChamberSchedule";
import { DoctorSerialCtaCard } from "./DoctorSerialCtaCard";
import { DoctorClinicalGuidance } from "./DoctorClinicalGuidance";
import { DoctorDepartmentFaq } from "./DoctorDepartmentFaq";
import { DoctorProfileActions } from "./DoctorProfileActions";
import { DoctorMemberBenefitHook } from "./DoctorMemberBenefitHook";
import { DoctorPrescribedInvestigationCard } from "./DoctorPrescribedInvestigationCard";
import { DoctorWhenToConsult } from "./DoctorWhenToConsult";
import { DoctorPatientReviewsCard } from "./DoctorPatientReviewsCard";
import { getDoctorClinicalScope, getDoctorSymptomKeywords } from "@/data/doctorSeoData";
import { isDoctorFridaySpecialist } from "@/lib/doctorChamberUtils";
import { getDoctorBmdcRegistrationNumber } from "@/lib/seo/doctorSchemaHelpers";
import { resolveDoctorEnglishName } from "@/lib/seo/doctorTransliteration";
import { SCHEMA_SPECIALTY_MAP } from "@/lib/seo/medicalEntityGraph";
import {
  translateBengaliProfileTextToEn,
  toAsciiDigits,
} from "@/lib/seo/bilingualProfileHelper";
import { resolveDepartmentEnglishLabel } from "@/data/departments";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import {
  BmdcVerificationBadge,
  BmdcDoctorCredentialCard,
} from "./BmdcVerificationBadge";
import type { DoctorRatingStats } from "@/lib/seo/doctorRatingUtils";
import { BlogPostCardItem } from "@/types/blog";
import AdSenseUnit from "@/components/ads/AdSenseUnit";

interface DoctorProfileViewProps {
  doctor: Doctor & { partner?: Partner | null };
  relatedDoctors?: Doctor[];
  relatedArticles?: BlogPostCardItem[];
  deptDoctorCount?: number;
  reviewStats?: DoctorRatingStats | null;
  locale?: "bn" | "en";
}

export default function DoctorProfileView({
  doctor,
  relatedDoctors = [],
  relatedArticles = [],
  deptDoctorCount = 0,
  reviewStats = null,
  locale = "bn",
}: DoctorProfileViewProps) {
  const isEn = locale === "en";
  const DeptIcon = DEPT_ICONS[doctor.department] || Stethoscope;
  const clinicalFocus = CLINICAL_FOCUS_MAP[doctor.department] || CLINICAL_FOCUS_MAP.other;
  const deptLabel = isEn
    ? resolveDepartmentEnglishLabel(doctor.department)
    : DEPT_LABEL_MAP[doctor.department] || doctor.department || doctor.specialty;
  const displayNameEn = resolveDoctorEnglishName(doctor.name, doctor.nameEn);
  const displayName = isEn ? displayNameEn || doctor.name : doctor.name;
  const specialtyEn = (SCHEMA_SPECIALTY_MAP[doctor.department] || SCHEMA_SPECIALTY_MAP.other).nameEn;
  const chamberNameEn = translateBengaliProfileTextToEn(doctor.chamberName);
  const chamberAddressEn = translateBengaliProfileTextToEn(doctor.chamberAddress);
  const designationEn = translateBengaliProfileTextToEn(doctor.designation);
  const degreesEn = translateBengaliProfileTextToEn(doctor.degrees);
  const clinicalScopeTags = getDoctorClinicalScope(doctor);
  const symptomKeywords = getDoctorSymptomKeywords(doctor);
  const isFridaySpecialist = isDoctorFridaySpecialist(doctor);
  const bmdcNumber = getDoctorBmdcRegistrationNumber(doctor);
  const doctorSlugEncoded = encodeURIComponent(doctor.slug || doctor.id);

  return (
    <div className="bg-background min-h-screen py-4 sm:py-10 pb-20 sm:pb-12">
      {/* Breadcrumb Navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-4 sm:mb-6 flex flex-wrap items-center justify-between gap-3">
        <Breadcrumbs
          items={
            isEn
              ? [
                  { label: "Home", href: "/en" },
                  { label: "Specialist Doctors", href: "/en/consultants" },
                  {
                    label: deptLabel,
                    href:
                      doctor.department && doctor.department !== "other" && doctor.department !== "all"
                        ? `/en/consultants/department/${doctor.department}`
                        : "/en/consultants",
                  },
                  { label: displayName },
                ]
              : [
                  { label: "হোম", href: "/" },
                  { label: "বিশেষজ্ঞ ডাক্তার", href: "/consultants" },
                  {
                    label: deptLabel,
                    href:
                      doctor.department && doctor.department !== "other" && doctor.department !== "all"
                        ? `/consultants/department/${doctor.department}`
                        : "/consultants",
                  },
                  { label: doctor.name },
                ]
          }
        />
        <InlineLanguageLink
          href={isEn ? `/consultants/${doctorSlugEncoded}` : `/en/consultants/${doctorSlugEncoded}`}
          targetLocale={isEn ? "bn" : "en"}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Top Header Card */}
        <Card className="rounded-3xl border-border/80 bg-card p-5 sm:p-8 shadow-xs relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-5 sm:gap-7">
            {/* Avatar */}
            <div className="relative shrink-0 mx-auto md:mx-0">
              <DoctorAvatar
                src={doctor.imageUrl}
                alt={`${doctor.name} (${displayNameEn || "Doctor in Feni"}) - ${doctor.specialty} ফেনী`}
                priority={Boolean(doctor.imageUrl)}
                sizes="(max-width: 640px) 112px, 144px"
                className="h-28 w-28 sm:h-36 sm:w-36 rounded-3xl shadow-sm border-2 border-primary/20"
              />
              <div className="absolute -bottom-2 -right-2 bg-primary text-white p-1.5 rounded-full shadow-md border-2 border-background">
                <CheckCircle2 className="h-5 w-5" />
              </div>
            </div>

            {/* Main Info */}
            <div className="space-y-3 flex-1 text-center md:text-left min-w-0">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                {doctor.department && doctor.department !== "other" && doctor.department !== "all" ? (
                  <Link
                    href={
                      isEn
                        ? `/en/consultants/department/${doctor.department}`
                        : `/consultants/department/${doctor.department}`
                    }
                    prefetch={false}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/25 text-xs font-bold transition-all hover:scale-[1.02] shadow-2xs group"
                    title={
                      isEn
                        ? `View ${deptLabel} specialists in Feni`
                        : `ফেনীর ${deptLabel} বিশেষজ্ঞ ডাক্তার তালিকা দেখুন`
                    }
                  >
                    <DeptIcon className="h-3.5 w-3.5" />
                    <span>{isEn ? `${deptLabel} Dept.` : `${deptLabel} বিভাগ`}</span>
                    <span className="text-[10px] text-primary/70 group-hover:translate-x-0.5 transition-transform">→</span>
                  </Link>
                ) : (
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 text-xs font-bold px-3 py-1 rounded-full gap-1.5">
                    <DeptIcon className="h-3.5 w-3.5" />
                    <span>{deptLabel}</span>
                  </Badge>
                )}
                <DoctorAvailabilityBadge doctor={doctor} size="md" />
                {isFridaySpecialist && (
                  <Badge variant="outline" className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 rounded-full gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    <span>{isEn ? "Friday Specialist" : "শুক্রবার বিশেষজ্ঞ"}</span>
                  </Badge>
                )}
                {bmdcNumber ? (
                  <BmdcVerificationBadge
                    bmdcNumber={bmdcNumber}
                    doctorName={displayName}
                    variant="profile"
                  />
                ) : (
                  <Badge variant="outline" className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/20 px-2.5 py-0.5 rounded-full gap-1">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{isEn ? "Verified Specialist" : "ভেরিফাইড বিশেষজ্ঞ"}</span>
                  </Badge>
                )}
                {reviewStats && reviewStats.reviewCount > 0 && (
                  <div
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/25 text-amber-800 dark:text-amber-300 text-xs font-bold shadow-2xs"
                    title={
                      isEn
                        ? `Patient satisfaction rating: ${toAsciiDigits(reviewStats.ratingFormattedBn)}/5 (${reviewStats.reviewCount} reviews)`
                        : `রোগী সন্তুষ্টি রেটিং: ${reviewStats.ratingFormattedBn}/৫ (${reviewStats.reviewCountFormattedBn} জন রোগীর মতামত)`
                    }
                  >
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500 shrink-0" />
                    <span>{isEn ? toAsciiDigits(reviewStats.ratingFormattedBn) : reviewStats.ratingFormattedBn}</span>
                    <span className="text-muted-foreground/85 font-normal text-[11px]">
                      {isEn
                        ? `(${reviewStats.reviewCount}+ Reviews)`
                        : `(${reviewStats.reviewCountFormattedBn}+ রিভিউ)`}
                    </span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold border-l border-amber-500/30 pl-1.5">
                      {isEn
                        ? `${toAsciiDigits(reviewStats.satisfactionRateBn)} Satisfaction`
                        : `${reviewStats.satisfactionRateBn} সন্তুষ্টি`}
                    </span>
                  </div>
                )}
              </div>

              <h1 id="doctor-profile-header" className="font-heading text-xl sm:text-3xl lg:text-4xl font-extrabold text-secondary dark:text-white tracking-tight leading-tight">
                {displayName}
              </h1>

              {!isEn && displayNameEn && (
                <p className="text-xs sm:text-sm font-semibold text-muted-foreground/85 tracking-wide font-sans -mt-1 sm:-mt-1.5">
                  {displayNameEn}
                </p>
              )}

              <p className="text-sm sm:text-base font-bold text-primary">
                {isEn ? specialtyEn : doctor.specialty}
                <span className="block text-xs font-medium text-muted-foreground mt-0.5">
                  {specialtyEn} • Feni Sadar, Bangladesh
                </span>
              </p>

              {/* Quick Clinical Scope Pills */}
              {clinicalScopeTags.length > 0 && (
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 pt-0.5" aria-label={isEn ? "Primary clinical scope" : "প্রধান চিকিৎসা পরিধি"}>
                  {clinicalScopeTags.slice(0, 4).map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center text-[10px] sm:text-[11px] font-medium bg-muted/60 dark:bg-muted/40 text-foreground/80 px-2 py-0.5 rounded-md border border-border/50"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mr-1.5 shrink-0" aria-hidden="true" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="bg-muted/40 p-3 sm:p-4 rounded-2xl text-xs sm:text-sm text-foreground/90 font-medium leading-relaxed max-w-3xl">
                <span className="font-bold text-muted-foreground block mb-0.5 text-[11px] uppercase tracking-wider">
                  {isEn
                    ? "Degrees & Qualifications"
                    : "শিক্ষাগত যোগ্যতা ও ডিগ্রি (Degrees & Qualifications)"}
                </span>
                {isEn ? degreesEn || doctor.degrees : doctor.degrees}
              </div>

              {doctor.designation && (
                <div className="flex items-center justify-center md:justify-start gap-2 text-xs sm:text-sm text-muted-foreground font-medium">
                  <Building2 className="h-4 w-4 text-primary shrink-0" />
                  <span>{isEn ? designationEn || doctor.designation : doctor.designation}</span>
                </div>
              )}

              {/* Chamber & Consultation Fee Hero Badges */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-0.5 text-xs">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-muted/60 border border-border/50 text-foreground font-semibold">
                  <Building2 className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>
                    {isEn ? chamberNameEn || doctor.chamberName : doctor.chamberName}
                    {!isEn && chamberNameEn && chamberNameEn !== doctor.chamberName
                      ? ` (${chamberNameEn})`
                      : ""}
                    {doctor.roomNo ? ` (${isEn ? toAsciiDigits(doctor.roomNo) : doctor.roomNo})` : ""}
                  </span>
                </span>
                {chamberAddressEn && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-muted/40 border border-border/40 text-muted-foreground font-medium">
                    {chamberAddressEn}
                  </span>
                )}
                {doctor.consultationFee && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-800 dark:text-amber-300 font-bold">
                    <span>{isEn ? "Consultation Fee:" : "ভিজিট ফি (Fee):"}</span>
                    <span>
                      {isEn
                        ? `BDT ${toAsciiDigits(String(doctor.consultationFee))}`
                        : doctor.consultationFee}
                    </span>
                  </span>
                )}
              </div>
            </div>

            {/* Quick Action Buttons (Desktop Sidebar / CTA) */}
            <DoctorProfileActions doctor={doctor} />
          </div>
        </Card>

        {/* In-Context Member Benefit Hook (Prominent Above-the-Fold on Mobile) */}
        <DoctorMemberBenefitHook
          variant="mobile-above-fold"
          doctorName={doctor.name}
          specialty={doctor.specialty}
        />

        {/* Voice/Answer Engine & AI Overview Direct Answer Capsule (BLUF) */}
        <DoctorQuickSummary doctor={doctor} />

        {/* Main Grid: Chamber & Details vs Side Information */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          
          {/* Left Column: Chamber Schedule, Clinical Guidance, FAQs & Pillar Guide */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Notice Callout Banner */}
            {doctor.notice && (
              <DoctorNoticeBanner notice={doctor.notice} />
            )}

            {/* Chamber Schedule Card */}
            <DoctorChamberSchedule doctor={doctor} />

            {/* High-Converting Serial & Member Benefit Concierge Engine (TODO-392) */}
            <DoctorSerialCtaCard doctor={doctor} variant="full" />

            {/* Clinical Focus, Clinical Scope & Symptom Keyword Engine */}
            <section
              aria-labelledby="clinical-expertise-heading"
              className="rounded-3xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-5"
              itemScope
              itemType="https://schema.org/MedicalSpecialty"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-border/60">
                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div>
                  <h2 id="clinical-expertise-heading" className="font-heading font-bold text-base sm:text-lg text-foreground">
                    {isEn
                      ? `Specialized Care & Clinical Expertise (${specialtyEn})`
                      : `বিশেষায়িত চিকিৎসাসেবা ও পারদর্শিতা (${specialtyEn})`}
                  </h2>
                  <p className="text-xs text-muted-foreground" itemProp="name">
                    {isEn ? specialtyEn : doctor.specialty}
                  </p>
                </div>
              </div>

              {/* Direct BLUF Clinical Overview */}
              <div className="space-y-1.5" itemProp="description">
                {!isEn && (
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {clinicalFocus.bn}
                  </p>
                )}
                <p className="text-xs text-muted-foreground/90 leading-relaxed font-sans">
                  {clinicalFocus.en}
                </p>
              </div>

              {/* Structured Clinical Scope Points */}
              {clinicalScopeTags.length > 0 && (
                <div className="space-y-2 pt-1">
                  <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                    <span>চিকিৎসা পরিধি ও বিশেষজ্ঞ সেবা (Clinical Scope)</span>
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted-foreground" role="list">
                    {clinicalScopeTags.map((scope, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/40 border border-border/50 text-foreground/90 font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                        <span>{scope}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Highlighted Long-Tail Symptom Keywords Cloud */}
              {symptomKeywords.length > 0 && (
                <div className="space-y-2.5 pt-3 border-t border-border/60">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground flex items-center gap-2">
                      <Activity className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>যেসব উপসর্গ বা লক্ষণ দেখা দিলে পরামর্শ নেবেন (Symptoms &amp; Conditions)</span>
                    </h3>
                    {doctor.department && doctor.department !== "other" && doctor.department !== "all" && (
                      <Link
                        href={`/consultants/department/${doctor.department}`}
                        prefetch={false}
                        className="text-[11px] font-bold text-primary hover:underline"
                      >
                        {deptLabel} বিভাগ →
                      </Link>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    ফেনীতে যেসব শারীরিক লক্ষণ ও স্বাস্থ্য সমস্যার জন্য রোগীগণ {doctor.name}-এর পরামর্শ নেন:
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1" aria-label="উপসর্গ ও রোগের লক্ষণসমূহ">
                    {symptomKeywords.map((symptom, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center text-[11px] sm:text-xs font-medium bg-primary/10 hover:bg-primary/15 text-emerald-800 dark:text-emerald-300 border border-primary/20 px-2.5 py-1 rounded-xl transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 shrink-0" aria-hidden="true" />
                        {symptom}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* When to Consult This Specialist (Target Symptoms & Clinical Guidance - TODO-337) */}
            <DoctorWhenToConsult doctor={doctor} />

            {/* Chamber Visit Preparation, Serial Protocol & Emergency Warnings */}
            <DoctorClinicalGuidance doctor={doctor} />

            {/* BMDC Live Verification & Official Medical Credential Card (TODO-619) */}
            <BmdcDoctorCredentialCard
              bmdcNumber={bmdcNumber}
              doctorName={doctor.name}
              degrees={doctor.degrees}
              specialty={doctor.specialty}
            />

            {/* Patient Satisfaction, Rating & Verified Reviews (TODO-616) */}
            <DoctorPatientReviewsCard doctor={doctor} reviewStats={reviewStats} />

            {/* Prescribed Lab Investigations & 10-30% Health Club Member Discount Guide */}
            <DoctorPrescribedInvestigationCard doctor={doctor} />

            {/* Department Conversational FAQs */}
            <DoctorDepartmentFaq doctor={doctor} />

            {/* Contextual Department Blog & Clinical Health Guides Section */}
            <DoctorRelatedGuidesSection
              doctor={doctor}
              articles={relatedArticles}
            />
          </div>

          {/* Right Column: Member Discount Callout & Related Doctors */}
          <div className="space-y-6">
            
            {/* Category Specialty Knowledge Desk Callout */}
            <DoctorCategoryKnowledgeCard
              department={doctor.department}
              deptLabel={deptLabel}
              doctorCount={deptDoctorCount}
            />

            {/* Health Club Member Savings Callout (Desktop Sidebar) */}
            <DoctorMemberBenefitHook
              variant="sidebar"
              doctorName={doctor.name}
              specialty={doctor.specialty}
            />

            {/* Related Specialists in same department */}
            {relatedDoctors.length > 0 && (
              <Card className="rounded-3xl border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-border/60">
                  <h3 className="font-heading font-bold text-sm text-foreground">
                    {isEn ? "Other Specialists in This Department" : "এই বিভাগের অন্যান্য বিশেষজ্ঞ ডাক্তার"}
                  </h3>
                  <Link
                    href={isEn ? "/en/consultants" : "/consultants"}
                    prefetch={false}
                    className="text-[11px] font-bold text-primary hover:underline"
                  >
                    {isEn ? "View All" : "সকল দেখুন"}
                  </Link>
                </div>

                <div className="space-y-3">
                  {relatedDoctors.map((relDoc) => {
                    const relName = isEn
                      ? resolveDoctorEnglishName(relDoc.name, relDoc.nameEn) || relDoc.name
                      : relDoc.name;
                    const relChamber = isEn
                      ? translateBengaliProfileTextToEn(relDoc.chamberName) || relDoc.chamberName
                      : relDoc.chamberName;
                    return (
                      <Link
                        key={relDoc.id}
                        href={
                          isEn
                            ? `/en/consultants/${encodeURIComponent(relDoc.slug || relDoc.id)}`
                            : `/consultants/${encodeURIComponent(relDoc.slug || relDoc.id)}`
                        }
                        prefetch={false}
                        className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-muted/60 transition-colors border border-border/50 group"
                      >
                        <DoctorAvatar
                          src={relDoc.imageUrl}
                          alt={`${relName} (${relDoc.nameEn || "Doctor in Feni"}) - ${relDoc.specialty} Feni`}
                          className="h-12 w-12 rounded-xl shrink-0"
                        />
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <h4 className="font-heading font-bold text-xs text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                            {relName}
                          </h4>
                          <p className="text-[11px] font-semibold text-primary line-clamp-2 break-words">
                            {isEn
                              ? resolveDepartmentEnglishLabel(relDoc.department)
                              : relDoc.specialty}
                          </p>
                          <p className="text-[10px] text-muted-foreground line-clamp-1">
                            {relChamber}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </Card>
            )}

            {/* Sponsored Sidebar Ad Unit */}
            <AdSenseUnit variant="sidebar" format="rectangle" className="my-4" />

            {/* Back to Directory Button */}
            <div className="pt-2">
              <Link
                href={isEn ? "/en/consultants" : "/consultants"}
                prefetch={false}
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-2xl border border-border bg-card hover:bg-muted text-xs font-bold text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>{isEn ? "Back to All Doctors" : "সকল ডাক্তার তালিকায় ফিরুন"}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
