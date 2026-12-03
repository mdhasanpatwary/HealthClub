import Link from "next/link";
import {
  MapPin,
  Clock,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
  ArrowRight,
  Star,
  CalendarCheck,
  Building2,
  HelpCircle,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import type { Doctor } from "@/services/db";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { DoctorAvatar } from "@/components/ui/doctors/DoctorAvatar";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { toEnDoctorCardItem } from "@/lib/seo/enConsultantsSeo";
import { translateBengaliProfileTextToEn, toAsciiDigits } from "@/lib/seo/bilingualProfileHelper";
import { getDoctorChambers, parseChamberPhones } from "@/lib/doctorChamberUtils";
import { getDoctorBmdcRegistrationNumber } from "@/lib/seo/doctorSchemaHelpers";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";
import { SITE_NAP, formatBdPhoneE164 } from "@/lib/siteConfig";
import type { DoctorRatingStats } from "@/lib/seo/doctorRatingUtils";

interface EnDoctorProfileViewProps {
  doctor: Doctor;
  relatedDoctors: Doctor[];
  deptDoctorCount: number;
  reviewStats?: DoctorRatingStats | null;
}

export default function EnDoctorProfileView({
  doctor,
  relatedDoctors,
  deptDoctorCount,
  reviewStats,
}: EnDoctorProfileViewProps) {
  const enDoc = toEnDoctorCardItem(doctor);
  const chambers = getDoctorChambers(doctor);
  const bmdcNumber = getDoctorBmdcRegistrationNumber(doctor);
  const bnSlug = encodeURIComponent(doctor.slug || doctor.id);
  const whatsappUrl = getWhatsAppUniversalUrl(
    SITE_NAP.whatsappLocal,
    `Hello Health Club, I want to book a serial for ${enDoc.nameEn} (${enDoc.departmentNameEn}) at ${enDoc.chamberNameEn}.`
  );

  const feeDisplay = doctor.consultationFee
    ? `BDT ${toAsciiDigits(String(doctor.consultationFee))}`
    : "Confirm via serial desk";

  const enFaqs = [
    {
      q: `How do I book an appointment serial for ${enDoc.nameEn} in Feni?`,
      a: `Call the chamber serial phone number listed above or message Health Club on WhatsApp for free serial coordination at ${enDoc.chamberNameEn}.`,
    },
    {
      q: `What are the visiting days and hours for ${enDoc.nameEn}?`,
      a: `${enDoc.nameEn} sees patients on ${enDoc.visitingDaysEn} (${enDoc.visitingHoursEn}) at ${enDoc.chamberNameEn}, ${enDoc.chamberAddressEn || "Feni Sadar"}.`,
    },
    {
      q: "Do Health Club members get discounts on tests prescribed here?",
      a: doctor.partnerId
        ? `Yes. ${enDoc.chamberNameEn} is a contracted partner center in Feni Sadar—present your digital Health Club card at billing for 10-30% member discounts on prescribed lab tests.`
        : "Health Club members receive 10-30% discounts on prescribed lab tests at any contracted partner diagnostic center in Feni Sadar.",
    },
  ];

  return (
    <div className="min-h-screen bg-background py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumbs & Language Link */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/en" },
              { label: "Doctors in Feni", href: "/en/consultants" },
              {
                label: enDoc.departmentNameEn,
                href: `/en/consultants/department/${enDoc.department}`,
              },
              { label: enDoc.nameEn },
            ]}
          />
          <InlineLanguageLink href={`/consultants/${bnSlug}`} targetLocale="bn" />
        </div>

        {/* Hero Profile Card */}
        <section className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <DoctorAvatar
                src={doctor.imageUrl}
                alt={`${enDoc.nameEn} - ${enDoc.departmentNameEn} Specialist in Feni`}
                className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl shadow-sm shrink-0"
              />
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/en/consultants/department/${enDoc.department}`}
                    prefetch={false}
                    className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold hover:bg-primary/20 transition-colors"
                  >
                    {enDoc.departmentNameEn}
                  </Link>
                  {doctor.partnerId && (
                    <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                      <ShieldCheck className="h-3.5 w-3.5 mr-1" />
                      Partner Chamber • 10-30% Lab Discount
                    </Badge>
                  )}
                  {bmdcNumber && (
                    <Badge variant="outline" className="text-xs font-mono">
                      BMDC: {toAsciiDigits(bmdcNumber)}
                    </Badge>
                  )}
                </div>

                <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                  {enDoc.nameEn}
                </h1>
                <p className="text-sm font-medium text-muted-foreground">
                  {doctor.degrees || "MBBS, Specialist Consultant"}
                </p>
                <p className="text-sm text-foreground/85">{enDoc.designationEn}</p>

                {reviewStats && reviewStats.reviewCount > 0 && (
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                    <span>{toAsciiDigits(reviewStats.ratingFormattedBn)} / 5</span>
                    <span className="text-muted-foreground">
                      ({toAsciiDigits(String(reviewStats.reviewCount))} verified reviews)
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Serial Actions */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0 md:min-w-[230px]">
              {enDoc.serialPhone && (
                <a
                  href={`tel:${formatBdPhoneE164(enDoc.serialPhone.split(/[,/|]+/)[0] || "")}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow-sm transition-colors"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Call Serial: {enDoc.serialPhone.split(/[,/|]+/)[0]?.trim()}</span>
                </a>
              )}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-emerald-600/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold text-sm transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Free Serial</span>
              </a>
              <Link
                href="/en/appointment"
                prefetch={false}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-background hover:bg-muted text-foreground font-semibold text-xs transition-colors"
              >
                <CalendarCheck className="h-4 w-4 text-primary" />
                <span>3-Step Appointment Wizard</span>
              </Link>
            </div>
          </div>

          {/* Key Info Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-border/60 text-sm">
            <div className="rounded-2xl bg-muted/30 p-4 space-y-1">
              <p className="text-xs font-semibold text-muted-foreground uppercase">Primary Chamber</p>
              <p className="font-bold text-foreground">{enDoc.chamberNameEn}</p>
              <p className="text-xs text-muted-foreground">{enDoc.chamberAddressEn}</p>
            </div>
            <div className="rounded-2xl bg-muted/30 p-4 space-y-1">
              <p className="text-xs font-semibold text-muted-foreground uppercase">Visiting Schedule</p>
              <p className="font-bold text-foreground">{enDoc.visitingDaysEn}</p>
              <p className="text-xs text-muted-foreground">{enDoc.visitingHoursEn}</p>
            </div>
            <div className="rounded-2xl bg-muted/30 p-4 space-y-1">
              <p className="text-xs font-semibold text-muted-foreground uppercase">Consultation Fee</p>
              <p className="font-bold text-emerald-700 dark:text-emerald-400">{feeDisplay}</p>
              <p className="text-xs text-muted-foreground">10-30% off prescribed tests at Feni Sadar partners</p>
            </div>
          </div>
        </section>

        {/* Chamber Schedules */}
        <section className="space-y-4">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" />
            <span>Chamber Locations &amp; Serial Numbers</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {chambers.map((chamber, idx) => {
              const chamberNameEn =
                translateBengaliProfileTextToEn(chamber.chamberName) || chamber.chamberName;
              const chamberAddrEn =
                translateBengaliProfileTextToEn(chamber.chamberAddress) || "Feni Sadar, Bangladesh";
              const daysEn =
                translateBengaliProfileTextToEn(chamber.visitingDays) || chamber.visitingDays;
              const hoursEn =
                translateBengaliProfileTextToEn(chamber.visitingHours) || chamber.visitingHours;
              const phones = parseChamberPhones(chamber.serialPhone);

              return (
                <div
                  key={`${chamber.chamberName}-${idx}`}
                  className="rounded-2xl border border-border/80 bg-card p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading text-base font-bold text-foreground">
                      {chamberNameEn}
                    </h3>
                    {chamber.roomNo && (
                      <Badge variant="outline" className="text-xs font-mono shrink-0">
                        Room #{toAsciiDigits(chamber.roomNo)}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{chamberAddrEn}</span>
                  </p>
                  <p className="text-xs text-muted-foreground flex items-start gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                    <span>
                      {daysEn} • {hoursEn}
                    </span>
                  </p>
                  {phones.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-border/50">
                      {phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${formatBdPhoneE164(phone)}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 text-primary font-bold text-xs hover:bg-primary hover:text-white transition-colors"
                        >
                          <PhoneCall className="h-3.5 w-3.5" />
                          <span>{toAsciiDigits(phone)}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Health Club Member Discount Banner */}
        <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>Health Club Member Benefit (Feni Sadar)</span>
            </div>
            <p className="text-sm text-foreground/90">
              Show your free Health Club digital QR card at contracted Feni Sadar partner labs for{" "}
              <strong>10-30% member discounts</strong> on blood tests, X-ray, ultrasound, and imaging.
            </p>
          </div>
          <Link
            href="/en/membership"
            prefetch={false}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark transition-colors"
          >
            <span>Get Free Member Card</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Related Doctors */}
        {relatedDoctors.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-heading text-xl font-bold text-foreground flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-primary" />
                <span>
                  More {enDoc.departmentNameEn} Specialists ({deptDoctorCount}+)
                </span>
              </h2>
              <Link
                href={`/en/consultants/department/${enDoc.department}`}
                prefetch={false}
                className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedDoctors.map((rel) => {
                const relEn = toEnDoctorCardItem(rel);
                return (
                  <Link
                    key={rel.id}
                    href={`/en/consultants/${encodeURIComponent(relEn.slug)}`}
                    prefetch={false}
                    className="rounded-2xl border border-border/80 bg-card hover:border-primary/40 p-4 space-y-2 transition-all"
                  >
                    <h3 className="font-bold text-sm text-foreground line-clamp-1">
                      {relEn.nameEn}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-1">
                      {relEn.designationEn}
                    </p>
                    <p className="text-xs text-primary font-medium line-clamp-1">
                      {relEn.chamberNameEn}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* FAQs */}
        <section id="faq-section" className="rounded-3xl border border-border bg-muted/20 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {enFaqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl border border-border bg-card p-4 space-y-1.5">
                <h3 className="font-bold text-sm text-foreground">{faq.q}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
