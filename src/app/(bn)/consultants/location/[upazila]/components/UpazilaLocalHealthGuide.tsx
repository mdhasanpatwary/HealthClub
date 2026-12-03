import Link from "next/link";
import {
  AlertTriangle,
  Ambulance,
  ArrowRight,
  Building2,
  Clock,
  Info,
  Navigation,
  PhoneCall,
} from "lucide-react";
import type { UpazilaSeoConfig } from "@/data/feniLocations";

interface UpazilaLocalHealthGuideProps {
  seo: UpazilaSeoConfig;
  isReferralFallback: boolean;
}

export function UpazilaLocalHealthGuide({
  seo,
  isReferralFallback,
}: UpazilaLocalHealthGuideProps) {
  const { localHealthProfile } = seo;
  const isSubDistrict = seo.id !== "feni-sadar";

  return (
    <section aria-labelledby="local-health-guide-heading" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <h2
          id="local-health-guide-heading"
          className="font-heading text-base sm:text-xl font-bold text-foreground flex items-center gap-2"
        >
          <Building2 className="h-5 w-5 text-primary shrink-0" />
          <span>{seo.nameBn} সরকারি স্বাস্থ্য কমপ্লেক্স, অ্যাম্বুলেন্স ও যাতায়াত নির্দেশিকা</span>
        </h2>
        <Link
          prefetch={false}
          href={`/blog/${localHealthProfile.relatedGuideSlug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
        >
          <span>{localHealthProfile.relatedGuideTitleBn}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Explicit geographic boundary notice for sub-districts */}
      {isSubDistrict && (
        <div
          role="note"
          className="rounded-2xl border border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 p-3.5 sm:p-4 text-xs sm:text-sm text-foreground"
        >
          <div className="flex items-start gap-2.5">
            <Info className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1 leading-relaxed">
              <p className="font-bold text-amber-900 dark:text-amber-300">
                পার্টনার ডিসকাউন্ট সীমাবদ্ধতা ও রেফারেল তথ্য ({seo.nameBn})
              </p>
              <p className="text-muted-foreground">
                {seo.nameBn} উপজেলায় বর্তমানে Health Club-এর কোনো চুক্তিবদ্ধ পার্টনার হাসপাতাল,
                ক্লিনিক বা ডায়াগনস্টিক সেন্টার নেই।{" "}
                <strong className="text-foreground">
                  Health Club-এর ১০-৩০% মেম্বার ছাড় কেবল ফেনী সদরের ভেরিফায়েড পার্টনার হাসপাতালে প্রযোজ্য।
                </strong>{" "}
                {isReferralFallback
                  ? `ডাটাবেজে ${seo.nameBn}-এ সরাসরি তালিকাভুক্ত চেম্বার না থাকায় নিচে নিকটস্থ ফেনী সদর রেফারেল বিশেষজ্ঞদের তালিকা দেওয়া হয়েছে।`
                  : `${seo.nameBn}-এর রোগীরা জটিল পরীক্ষা ও বিশেষজ্ঞ চিকিৎসার জন্য ফেনী সদর পার্টনার সেন্টারে এই ছাড় পাবেন।`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 2-Column Unique Local Infrastructure & Transport Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-start gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Building2 className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-foreground">
                {localHealthProfile.govtFacilityNameBn}
              </h3>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium mt-0.5 flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>{localHealthProfile.opdHoursBn}</span>
              </p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {localHealthProfile.govtFacilityDetailsBn}
          </p>
          <div className="rounded-xl bg-muted/40 border border-border/60 p-3 text-xs space-y-1.5">
            <p className="font-semibold text-foreground flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>তাৎক্ষণিক স্থানীয় জরুরি সেবা:</span>
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {localHealthProfile.emergencyPriorityBn}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border/80 bg-card p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-start gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Navigation className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-foreground">
                ফেনী সদর রেফারেল রুট ও অ্যাম্বুলেন্স নির্দেশিকা
              </h3>
              <p className="text-xs text-primary font-semibold mt-0.5">
                গড় সময়: {localHealthProfile.travelTimeBn}
              </p>
            </div>
          </div>
          <div className="text-xs sm:text-sm text-muted-foreground space-y-2 leading-relaxed">
            <p>
              <strong className="text-foreground">যাতায়াত পথ:</strong>{" "}
              {localHealthProfile.distanceRouteBn}
            </p>
            <p>
              <strong className="text-foreground">কখন ফেনী সদরে রেফার করবেন:</strong>{" "}
              {localHealthProfile.referralTriggerBn}
            </p>
          </div>
          <div className="rounded-xl bg-muted/40 border border-border/60 p-3 text-xs space-y-2">
            <p className="font-semibold text-foreground flex items-center gap-1.5">
              <Ambulance className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>অ্যাম্বুলেন্স ও জরুরি হটলাইন:</span>
            </p>
            <p className="text-muted-foreground leading-relaxed">
              {localHealthProfile.ambulanceGuideBn}
            </p>
            <div className="flex flex-wrap gap-2 pt-0.5">
              <a
                href="tel:999"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 text-white font-semibold hover:bg-rose-700 transition-colors"
              >
                <PhoneCall className="h-3 w-3" />
                <span>৯৯৯ (জাতীয় জরুরি সেবা)</span>
              </a>
              <a
                href="tel:16263"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary text-secondary-foreground font-semibold hover:opacity-90 transition-opacity"
              >
                <PhoneCall className="h-3 w-3" />
                <span>১৬২৬৩ (স্বাস্থ্য বাতায়ন)</span>
              </a>
              <Link
                prefetch={false}
                href="/emergency/ambulances"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border bg-background text-foreground font-semibold hover:bg-accent transition-colors"
              >
                <Ambulance className="h-3 w-3" />
                <span>জেলা অ্যাম্বুলেন্স তালিকা</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
