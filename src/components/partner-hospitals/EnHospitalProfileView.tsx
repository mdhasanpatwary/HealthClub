import Link from "next/link";
import {
  MapPin,
  Clock,
  PhoneCall,
  ShieldCheck,
  Building2,
  Stethoscope,
  ArrowRight,
  Star,
  HelpCircle,
  CheckCircle2,
} from "lucide-react";
import type { Partner, Doctor } from "@/services/db";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { PartnerCallButton } from "@/components/ui/PartnerCallButton";
import PartnerCardBanner from "@/components/ui/PartnerCardBanner";
import AdSenseUnit from "@/components/ads/AdSenseUnit";
import { FENI_HOSPITALS_DIRECTORY } from "@/data/feniHospitalsData";
import {
  resolvePartnerEnglishName,
  translateBengaliProfileTextToEn,
  toAsciiDigits,
} from "@/lib/seo/bilingualProfileHelper";
import { toEnDoctorCardItem } from "@/lib/seo/enConsultantsSeo";
import { formatBdPhoneE164 } from "@/lib/siteConfig";

interface EnHospitalProfileViewProps {
  partner: Partner;
  doctors: Doctor[];
  relatedPartners: Partner[];
  reviewCount?: number;
  averageRating?: number;
}

function getCategoryLabelEn(category: string): string {
  switch (category) {
    case "hospital":
      return "Partner Hospital";
    case "diagnostic":
      return "Partner Diagnostic Center";
    case "pharmacy":
      return "Partner Pharmacy";
    default:
      return "Partner Healthcare Center";
  }
}

export default function EnHospitalProfileView({
  partner,
  doctors,
  relatedPartners,
  reviewCount = 0,
  averageRating = 0,
}: EnHospitalProfileViewProps) {
  const dirMatch = FENI_HOSPITALS_DIRECTORY.find(
    (item) => item.partnerSlug === partner.slug || item.id === partner.id
  );
  const nameEn = resolvePartnerEnglishName(partner, dirMatch?.nameEn);
  const addressEn =
    translateBengaliProfileTextToEn(dirMatch?.addressBn || partner.address) ||
    "Feni Sadar, Feni, Bangladesh";
  const hoursEn =
    translateBengaliProfileTextToEn(partner.workingHours) || partner.workingHours || "Daily 8:00 AM - 10:00 PM";
  const categoryLabelEn = getCategoryLabelEn(partner.category);
  const bnSlug = encodeURIComponent(partner.slug || partner.id);
  const mapUrl =
    partner.mapLink ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${nameEn}, ${addressEn}`)}`;

  const fallbackImg =
    partner.category === "diagnostic"
      ? "/images/placeholders/diagnostic.webp"
      : partner.category === "pharmacy"
        ? "/images/placeholders/pharmacy.webp"
        : "/images/placeholders/hospital.webp";

  const enFaqs = [
    {
      q: `How do I get the 10-30% member discount at ${nameEn}?`,
      a: `Show your active Health Club digital QR membership card at the reception or billing counter of ${nameEn} before paying your diagnostic or service bill.`,
    },
    {
      q: `Where is ${nameEn} located in Feni?`,
      a: `${nameEn} is located at ${addressEn} in Feni Sadar.`,
    },
    {
      q: `Can I book specialist doctor serials at ${nameEn}?`,
      a: `Yes, call ${toAsciiDigits(partner.phone)} or browse the ${doctors.length} specialist profiles listed on this page for direct serial coordination.`,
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
              { label: "Partner Hospitals", href: "/en/partner-hospitals" },
              { label: nameEn },
            ]}
          />
          <InlineLanguageLink href={`/partner-hospitals/${bnSlug}`} targetLocale="bn" />
        </div>

        {/* Hero Card */}
        <section className="rounded-3xl border border-border/80 bg-card overflow-hidden shadow-xs">
          <div className="relative h-48 sm:h-64 w-full bg-slate-900">
            <PartnerCardBanner partner={partner} fallbackImage={fallbackImg} />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="bg-primary text-white border-0">{categoryLabelEn}</Badge>
                  <Badge className="bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">
                    10-30% Member Discount
                  </Badge>
                </div>
                <h1 className="font-heading text-2xl sm:text-3xl font-extrabold leading-tight">
                  {nameEn}
                </h1>
              </div>

              {reviewCount > 0 && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/80 border border-white/20 text-xs font-bold shrink-0">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span>{toAsciiDigits(averageRating.toFixed(1))}</span>
                  <span className="text-white/70">({toAsciiDigits(String(reviewCount))} reviews)</span>
                </div>
              )}
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="rounded-2xl bg-muted/30 p-4 space-y-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  Location
                </p>
                <p className="font-medium text-foreground">{addressEn}</p>
              </div>
              <div className="rounded-2xl bg-muted/30 p-4 space-y-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  Hours
                </p>
                <p className="font-medium text-foreground">{hoursEn}</p>
              </div>
              <div className="rounded-2xl bg-muted/30 p-4 space-y-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  Health Club Benefit
                </p>
                <p className="font-bold text-emerald-700 dark:text-emerald-400">
                  10-30% Member Discount
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border/60">
              <PartnerCallButton
                partnerId={partner.id}
                partnerName={nameEn}
                partnerSlug={partner.slug}
                partnerCategory={partner.category}
                phone={partner.phone}
                locale="en"
                className="min-h-[44px] px-5 text-sm bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl gap-2 shadow-xs cursor-pointer"
              />
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-background hover:bg-muted text-sm font-semibold text-foreground transition-colors"
              >
                <MapPin className="h-4 w-4 text-primary" />
                <span>Google Maps</span>
              </a>
              <Link
                href="/register?plan=free"
                prefetch={false}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 text-sm font-bold transition-colors"
              >
                <span>Get Free Member Card</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              {partner.emergencyPhone && (
                <a
                  href={`tel:${formatBdPhoneE164(partner.emergencyPhone)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 ml-auto"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>Emergency: {toAsciiDigits(partner.emergencyPhone)}</span>
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Doctor Roster */}
        {doctors.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-primary" />
              <span>Specialist Doctors at {nameEn} ({doctors.length})</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {doctors.map((doc) => {
                const enDoc = toEnDoctorCardItem(doc);
                return (
                  <article
                    key={doc.id}
                    className="rounded-2xl border border-border/80 bg-card p-5 flex flex-col justify-between gap-3 hover:border-primary/40 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-bold">
                        {enDoc.departmentNameEn}
                      </span>
                      <h3 className="font-heading text-base font-bold text-foreground">
                        <Link
                          href={`/en/consultants/${encodeURIComponent(enDoc.slug)}`}
                          prefetch={false}
                          className="hover:text-primary transition-colors"
                        >
                          {enDoc.nameEn}
                        </Link>
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {enDoc.designationEn}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {enDoc.visitingDaysEn} • {enDoc.visitingHoursEn}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-border/60 flex items-center justify-between text-xs">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {toAsciiDigits(enDoc.serialPhone.split(/[,/|]+/)[0] || partner.phone)}
                      </span>
                      <Link
                        href={`/en/consultants/${encodeURIComponent(enDoc.slug)}`}
                        prefetch={false}
                        className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
                      >
                        <span>Profile</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Member Discount Notice */}
        <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <span>Verified Feni Sadar Partner</span>
            </div>
            <p className="text-sm text-foreground/90">
              Present your Health Club digital QR card at {nameEn} before billing to unlock{" "}
              <strong>10-30% member discounts</strong> on diagnostic tests and eligible services.
            </p>
          </div>
          <Link
            href="/en/tests"
            prefetch={false}
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark transition-colors"
          >
            <span>Browse Lab Tests</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>

        <AdSenseUnit variant="banner" format="horizontal" />

        {/* Related Partners */}
        {relatedPartners.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-heading text-xl font-bold text-foreground flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              <span>More Partner Facilities in Feni Sadar</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedPartners.map((rel) => {
                const relNameEn = resolvePartnerEnglishName(rel);
                const relAddrEn =
                  translateBengaliProfileTextToEn(rel.address) || "Feni Sadar, Bangladesh";
                return (
                  <Link
                    key={rel.id}
                    href={`/en/partner-hospitals/${encodeURIComponent(rel.slug || rel.id)}`}
                    prefetch={false}
                    className="rounded-2xl border border-border/80 bg-card hover:border-primary/40 p-5 space-y-2 transition-all"
                  >
                    <h3 className="font-bold text-sm text-foreground">{relNameEn}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-1">{relAddrEn}</p>
                    <span className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      10-30% Member Discount →
                    </span>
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
            <h2 className="text-xl font-bold text-foreground">Frequently Asked Questions</h2>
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
