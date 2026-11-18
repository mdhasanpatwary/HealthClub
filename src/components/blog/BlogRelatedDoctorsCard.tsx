import Link from "next/link";
import {
  Stethoscope,
  PhoneCall,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  BadgePercent,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Doctor } from "@/services/db";
import { toBanglaNums } from "@/lib/utils";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";
import { getDiagnosticDoctorReferral } from "@/data/blog/departmentBlogMapping";
import { DOCTOR_DEPARTMENTS_SEO } from "@/data/doctorSeoData";
import { ClickToCallButton } from "@/components/common/ClickToCallButton";

export interface BlogRelatedDoctorsCardProps {
  postSlug: string;
  postTitleBn?: string;
  liveDoctors?: Doctor[];
  departmentId?: string;
  className?: string;
}

/**
 * Diagnostic-to-Consultant Cross-Linking & Reverse Traffic Funnel Component (TODO-349).
 * Contextually connects diagnostic test and clinical guide readers directly to relevant
 * BMDC-registered specialist doctors in Feni Sadar, providing 1-click serial assistance,
 * curated pillar guide links, and live active chamber schedules.
 */
export function BlogRelatedDoctorsCard({
  postSlug,
  postTitleBn,
  liveDoctors = [],
  departmentId,
  className = "",
}: BlogRelatedDoctorsCardProps) {
  const referral = getDiagnosticDoctorReferral(postSlug, departmentId);
  const deptSeo = DOCTOR_DEPARTMENTS_SEO[referral.departmentId];
  const deptNameEn = deptSeo?.nameEn || "Specialist";

  // Deduplicate doctors by normalized name to guarantee distinct doctor cards
  const uniqueDoctors: Doctor[] = [];
  const seenDoctorKeys = new Set<string>();

  for (const doc of liveDoctors) {
    const cleanKey = (doc.name || "")
      .replace(
        /^(ডাঃ|ডা\.|ডাক্তার|সহকারী অধ্যাপক ডা\.|সহকারী অধ্যাপক ডাঃ|অধ্যাপক ডা\.|অধ্যাপক ডাঃ)\s*/i,
        ""
      )
      .replace(/\s+/g, "")
      .toLowerCase();

    if (!cleanKey || !seenDoctorKeys.has(cleanKey)) {
      if (cleanKey) seenDoctorKeys.add(cleanKey);
      uniqueDoctors.push(doc);
    }
  }

  const displayDoctors = uniqueDoctors.slice(0, 3);
  const remainingCount = uniqueDoctors.length - displayDoctors.length;

  // Pre-configured WhatsApp referral message
  const whatsappMsg = `আসসালামু আলাইকুম, আমি হেলথ ক্লাব ওয়েবসাইট থেকে '${postTitleBn || "টেস্ট গাইড"
    }' পড়ে ${referral.departmentNameBn} বিশেষজ্ঞ ডাক্তারের সিরিয়াল ও পরামর্শের বিষয়ে জানতে চাই।`;
  const whatsappUrl = getWhatsAppUniversalUrl("01886763849", whatsappMsg);

  return (
    <aside
      id="specialist-doctors"
      aria-labelledby="related-doctors-heading"
      className={`scroll-mt-24 rounded-3xl border-2 border-emerald-500/25 bg-gradient-to-br from-emerald-500/[0.04] via-card to-card p-5 sm:p-7 shadow-xs space-y-6 relative overflow-hidden ${className}`}
    >
      {/* Background Accent Decorative Radial */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-44 h-44 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

      {/* Header Badges & Topic Headline */}
      <div className="space-y-3 relative z-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 text-xs font-bold border border-emerald-500/30 shadow-2xs">
            <Stethoscope className="h-3.5 w-3.5 text-primary" />
            <span>{referral.badgeBn} • {deptNameEn} Specialists</span>
          </span>

          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-muted/80 text-[11px] font-semibold text-muted-foreground border border-border/60">
            <ShieldCheck className="h-3 w-3 text-primary" />
            <span>BMDC নিবন্ধিত বিশেষজ্ঞ ডাক্তার</span>
          </span>

          {uniqueDoctors.length > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold border border-primary/20">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>লাইভ চেম্বার শিডিউল</span>
            </span>
          )}
        </div>

        <div>
          <h2
            id="related-doctors-heading"
            className="font-heading text-xl sm:text-2xl font-bold text-foreground tracking-tight"
          >
            {referral.headingBn}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1.5">
            <span className="font-semibold text-foreground/90">Looking for a specialist? View {deptNameEn} Doctors in Feni.</span>{" "}
            {referral.subheadingBn}
          </p>
        </div>
      </div>

      {/* Clinical Indications Checklist (When to Consult) */}
      {referral.keyIndicationsBn && referral.keyIndicationsBn.length > 0 && (
        <div className="rounded-2xl border border-border/80 bg-background/70 p-4 space-y-2.5 relative z-10">
          <div className="flex items-center gap-2 text-xs font-bold text-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>রিপোর্টে যেসব লক্ষণ বা সমস্যা থাকলে জরুরি পরামর্শ নিবেন:</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
            {referral.keyIndicationsBn.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-foreground/90 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* High-Intent Reverse Funnel Action Buttons */}
      <div className="grid grid-cols-1 gap-3 relative z-10">
        <Link
          href={referral.departmentUrl}
          prefetch={false}
          className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-primary text-primary-foreground font-bold shadow-xs hover:bg-primary/90 transition-all duration-200"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-xl bg-white/20 text-white shrink-0">
              <UserCheck className="h-4 w-4" />
            </div>
            <div className="text-left min-w-0">
              <span className="block text-xs uppercase tracking-wider text-primary-foreground/90 font-medium truncate">
                View {deptNameEn} Doctors in Feni
              </span>
              <span className="block text-xs sm:text-sm font-bold truncate">
                সকল {referral.departmentNameBn} ডাক্তার (
                {toBanglaNums(uniqueDoctors.length > 0 ? uniqueDoctors.length : 12)}
                + জন)
              </span>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>

        <Link
          href={`/blog/${referral.guideSlug}`}
          prefetch={false}
          className="group flex items-center justify-between gap-3 p-4 rounded-2xl border border-primary/30 bg-primary/5 hover:bg-primary/10 text-primary font-bold transition-all duration-200"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-xl bg-primary/10 text-primary shrink-0">
              <FileText className="h-4 w-4" />
            </div>
            <div className="text-left min-w-0">
              <span className="block text-xs uppercase tracking-wider text-muted-foreground font-medium">
                বিস্তারিত পরামর্শ গাইড
              </span>
              <span className="block text-xs sm:text-sm font-bold text-foreground group-hover:text-primary truncate">
                {referral.guideTitleBn}
              </span>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 text-primary" />
        </Link>
      </div>

      {/* Active Verified Doctors Preview Grid */}
      {displayDoctors.length > 0 && (
        <div className="space-y-3 pt-1 relative z-10">
          <div className="flex items-center justify-between text-xs font-bold text-foreground">
            <span className="flex items-center gap-1.5">
              <Stethoscope className="h-3.5 w-3.5 text-primary" />
              <span>ফেনীর শীর্ষ সক্রিয় {referral.departmentNameBn} বিশেষজ্ঞ:</span>
            </span>

            <Link
              href={referral.departmentUrl}
              prefetch={false}
              className="text-primary hover:underline font-semibold"
            >
              সকল দেখুন ({toBanglaNums(uniqueDoctors.length)}) →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {displayDoctors.map((doc) => {
              const cleanSerial = (doc.serialPhone || "01886763849").replace(
                /[^0-9]/g,
                ""
              );
              return (
                <div
                  key={doc.id || doc.slug}
                  className="rounded-2xl border border-border/80 bg-card p-3.5 flex flex-col justify-between space-y-3 hover:border-primary/50 transition-colors shadow-2xs"
                >
                  <div className="space-y-1">
                    <Link
                      href={`/consultants/${doc.slug}`}
                      prefetch={false}
                      className="font-bold text-xs sm:text-sm text-foreground hover:text-primary transition-colors block leading-snug line-clamp-1"
                    >
                      {doc.name}
                    </Link>

                    <p className="text-[11px] text-muted-foreground line-clamp-1">
                      {doc.degrees || doc.specialty || referral.specialistTitleBn}
                    </p>

                    <div className="text-[11px] text-muted-foreground flex items-center gap-1 pt-1">
                      <MapPin className="h-3 w-3 text-primary shrink-0" />
                      <span className="truncate">
                        {doc.chamberName || "ফেনী সদর"}
                      </span>
                    </div>

                    {doc.visitingHours && (
                      <div className="text-[10px] text-muted-foreground/90 flex items-center gap-1">
                        <Clock className="h-3 w-3 text-muted-foreground shrink-0" />
                        <span className="truncate">{doc.visitingHours}</span>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-border/60 flex items-center gap-2">
                    <ClickToCallButton
                      entityType="doctor"
                      entityId={doc.id}
                      entityName={doc.name}
                      entitySlug={doc.slug}
                      phoneNumber={cleanSerial}
                      phoneType="serial"
                      sourceComponent="BlogRelatedDoctorsCard"
                      className="inline-flex items-center justify-center gap-1 flex-1 py-1.5 px-2 rounded-xl bg-primary text-primary-foreground text-[11px] font-bold shadow-2xs hover:bg-primary/90 transition-colors"
                    >
                      <PhoneCall className="h-3 w-3" />
                      <span>সিরিয়াল কল</span>
                    </ClickToCallButton>

                    <Link
                      href={`/consultants/${doc.slug}`}
                      prefetch={false}
                      className="inline-flex items-center justify-center py-1.5 px-2 rounded-xl border border-border/80 text-[11px] font-medium text-foreground hover:bg-muted transition-colors shrink-0"
                    >
                      <span>প্রোফাইল</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {remainingCount > 0 && (
            <div className="text-center pt-1">
              <Link
                href={referral.departmentUrl}
                prefetch={false}
                className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
              >
                <span>
                  ফেনীর আরও {toBanglaNums(remainingCount)} জন{" "}
                  {referral.departmentNameBn} বিশেষজ্ঞের চেম্বার ও সিরিয়াল দেখুন
                </span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Actionable 1-Click Serial Assistance Banner */}
      <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
            <h3 className="font-heading font-bold text-sm sm:text-base text-foreground">
              সিরিয়াল পেতে হেলথ ক্লাবের বিনামূল্যে সহায়তা
            </h3>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed max-w-xl">
            {referral.ctaPromptBn ||
              "চেম্বারে সিরিয়াল পেতে সমস্যা হলে বা কোন ডাক্তার আপনার জন্য সেরা তা জানতে আমাদের হেল্পডেস্কে সরাসরি যোগাযোগ করুন।"}
          </p>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold pt-0.5">
            <BadgePercent className="h-3.5 w-3.5 shrink-0" />
            <span>
              হেলথ ক্লাব মেম্বারদের জন্য ফেনী সদরের পার্টনার ল্যাবে ডায়াগনস্টিক টেস্টে
              ১০-৩০% মেম্বার ছাড় প্রযোজ্য।
            </span>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
          <a
            href="tel:01886763849"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-foreground text-background text-xs font-bold shadow-xs hover:bg-foreground/90 transition-colors w-full sm:w-auto"
          >
            <PhoneCall className="h-3.5 w-3.5 text-primary" />
            <span>০১88৬-৭৬৩৮৪৯</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors w-full sm:w-auto"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span>হোয়াটসঅ্যাপে সিরিয়াল</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
