import Link from "next/link";
import {
  Car,
  MapPin,
  Clock,
  ShieldCheck,
  PhoneCall,
  CalendarCheck,
  ChevronRight,
  ExternalLink,
  Building2,
  Stethoscope,
} from "lucide-react";
import {
  RegionalCorridorItem,
  getRelatedRegionalCorridors,
} from "@/data/regionalCorridorGuidesData";
import { Badge } from "@/components/ui/badge";

interface RegionalCorridorSectionProps {
  corridor: RegionalCorridorItem;
  currentSlug: string;
}

export function RegionalCorridorSection({
  corridor,
  currentSlug,
}: RegionalCorridorSectionProps) {
  const relatedCorridors = getRelatedRegionalCorridors(currentSlug);

  return (
    <div id="regional-transit-hub" className="scroll-mt-24 space-y-8 my-8">
      {/* 1. Corridor Identity & Quick Transit Hero Banner */}
      <div className="rounded-2xl border border-primary/20 bg-linear-to-br from-primary/5 via-background to-primary/10 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="outline" className="border-primary/40 text-primary bg-primary/10 font-bold px-2.5 py-0.5">
            {corridor.regionBn}
          </Badge>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
            {corridor.originHubsBn.join(" • ")} ⇄ {corridor.destinationHubBn}
          </span>
        </div>

        <h2 className="text-lg sm:text-2xl font-bold font-heading text-foreground mb-3">
          {corridor.corridorNameBn}
        </h2>

        {/* Quick Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-border/60">
          <div className="bg-card/70 border border-border/50 rounded-xl p-3">
            <span className="text-[11px] text-muted-foreground block">প্রধান মহাসড়ক</span>
            <span className="text-xs sm:text-sm font-bold text-foreground leading-tight block mt-0.5">
              {corridor.primaryHighwayBn}
            </span>
          </div>
          <div className="bg-card/70 border border-border/50 rounded-xl p-3">
            <span className="text-[11px] text-muted-foreground block">মোট দূরত্ব</span>
            <span className="text-xs sm:text-sm font-bold text-primary leading-tight block mt-0.5">
              {corridor.distanceKmBn}
            </span>
          </div>
          <div className="bg-card/70 border border-border/50 rounded-xl p-3">
            <span className="text-[11px] text-muted-foreground block">আনুমানিক যাতায়াত সময়</span>
            <span className="text-xs sm:text-sm font-bold text-foreground leading-tight block mt-0.5">
              {corridor.travelTimeBn}
            </span>
          </div>
          <div className="bg-card/70 border border-border/50 rounded-xl p-3">
            <span className="text-[11px] text-muted-foreground block">সদরে পার্টনার সুবিধা</span>
            <span className="text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400 leading-tight block mt-0.5">
              ১০-৩০% মেম্বার ছাড়
            </span>
          </div>
        </div>
      </div>

      {/* 2. BLUF Direct Answer Capsule for AI Answer Engines */}
      <div className="rounded-xl border-l-4 border-primary bg-primary/5 p-4 sm:p-5">
        <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4" />
          <span>আঞ্চলিক যাতায়াত ও চিকিৎসা তথ্য সংক্ষেপ (BLUF)</span>
        </h3>
        <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium">
          {corridor.blufDirectAnswerBn}
        </p>
      </div>

      {/* 3. Transit Routes, Estimated Commute Time & Fare Table */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
            <Car className="h-5 w-5 text-primary" />
            <span>যাতায়াত মাধ্যম, সম্ভাব্য সময় ও ভাড়া তালিকা</span>
          </h3>
          <span className="text-[11px] text-muted-foreground">সরাসরি সংযোগ</span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-muted/70 text-muted-foreground font-semibold border-b border-border">
              <tr>
                <th className="py-3 px-3 sm:px-4">বাহনের ধরণ</th>
                <th className="py-3 px-3 sm:px-4">যাতায়াত সময়</th>
                <th className="py-3 px-3 sm:px-4">আনুমানিক ভাড়া</th>
                <th className="py-3 px-3 sm:px-4">রুট ও প্রাপ্যতা</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {corridor.transitOptions.map((opt, idx) => (
                <tr key={idx} className="hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-3 sm:px-4 font-bold text-foreground">
                    <div>{opt.vehicleBn}</div>
                    <div className="text-[11px] text-muted-foreground font-normal">{opt.vehicleEn}</div>
                  </td>
                  <td className="py-3 px-3 sm:px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-primary font-medium">
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      {opt.durationBn}
                    </span>
                  </td>
                  <td className="py-3 px-3 sm:px-4 font-semibold text-foreground whitespace-nowrap">
                    {opt.fareRangeBn}
                  </td>
                  <td className="py-3 px-3 sm:px-4">
                    <div className="text-foreground/90">{opt.routeDescBn}</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{opt.availabilityBn}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Feni Sadar Key Hospitals & Clinics */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
          <Building2 className="h-5 w-5 text-primary" />
          <span>ফেনী সদরে প্রধান গন্তব্য ও বিশেষায়িত চিকিৎসাকেন্দ্র</span>
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground">
          ফেনী ট্রাঙ্ক রোড ও এসএসকে রোড ক্লাস্টারে অবস্থিত প্রধান হাসপাতাল ও চুক্তিবদ্ধ পার্টনার ডায়াগনস্টিক প্রতিষ্ঠানসমূহ:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {corridor.topHospitalsInFeni.map((hosp, idx) => (
            <div
              key={idx}
              className={`rounded-xl border p-4 transition-all ${
                hosp.isPartner
                  ? "border-primary/40 bg-linear-to-b from-primary/5 to-card"
                  : "border-border bg-card"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h4 className="font-bold text-sm sm:text-base text-foreground">
                  {hosp.nameBn}
                </h4>
                {hosp.benefitBadgeBn && (
                  <Badge variant="outline" className="border-primary text-primary bg-primary/10 text-[11px] shrink-0 font-bold">
                    {hosp.benefitBadgeBn}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                <MapPin className="h-3 w-3 shrink-0 text-muted-foreground" />
                <span>{hosp.locationBn}</span>
              </p>
              <p className="text-xs text-foreground/80 leading-relaxed mb-3">
                {hosp.specialtyBn}
              </p>
              {hosp.slug && (
                <Link
                  href={`/blog/${hosp.slug}`}
                  prefetch={false}
                  className="text-xs font-semibold text-primary inline-flex items-center gap-1 hover:underline"
                >
                  <span>হাসপাতাল বিস্তারিত গাইড</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 5. Priority Diagnostic Scans in Feni Sadar */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
          <Stethoscope className="h-5 w-5 text-primary" />
          <span>ফেনী সদরের আধুনিক ডায়াগনস্টিক পরীক্ষা ও মেম্বার সুবিধা</span>
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground">
          যেসব আধুনিক পরীক্ষার জন্য স্থানীয় উপজেলার রোগীরা ফেনী সদরের আধুনিক ডায়াগনস্টিক কমপ্লেক্স বেছে নেন:
        </p>

        <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-muted/70 text-muted-foreground font-semibold border-b border-border">
              <tr>
                <th className="py-3 px-3 sm:px-4">পরীক্ষার নাম</th>
                <th className="py-3 px-3 sm:px-4">সদরে আসার মূল সুবিধা</th>
                <th className="py-3 px-3 sm:px-4">রিপোর্ট সময়</th>
                <th className="py-3 px-3 sm:px-4">মেম্বার সুবিধা</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {corridor.priorityDiagnosticServices.map((diag, idx) => (
                <tr key={idx} className="hover:bg-muted/30 transition-colors">
                  <td className="py-3 px-3 sm:px-4 font-bold text-foreground">
                    <div>{diag.testNameBn}</div>
                    <div className="text-[11px] text-muted-foreground font-normal">{diag.testNameEn}</div>
                  </td>
                  <td className="py-3 px-3 sm:px-4 text-foreground/90">
                    {diag.reasonToFeniBn}
                  </td>
                  <td className="py-3 px-3 sm:px-4 whitespace-nowrap text-muted-foreground">
                    {diag.turnaroundBn}
                  </td>
                  <td className="py-3 px-3 sm:px-4 whitespace-nowrap">
                    <Badge variant="outline" className="border-emerald-600/40 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 text-[11px] font-bold">
                      {diag.discountBadgeBn}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. Emergency Referral Protocols */}
      <section className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-amber-500" />
          <span>রেফারেল নির্দেশিকা: কখন স্থানীয় ক্লিনিকে কালক্ষেপণ না করে দ্রুত সদরে আসবেন?</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {corridor.referralProtocols.map((proto, idx) => (
            <div key={idx} className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-700 dark:text-amber-400">
                  {proto.urgencyLevelBn}
                </span>
              </div>
              <h4 className="text-sm font-bold text-foreground leading-snug">
                {proto.conditionBn}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <strong className="text-foreground">উপজেলায় সীমাবদ্ধতা:</strong> {proto.localLimitationsBn}
              </p>
              <p className="text-xs text-primary font-medium leading-relaxed">
                <strong>করণীয়:</strong> {proto.feniActionBn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Friday & Weekend Specialist Doctor Chamber Schedule */}
      <div className="rounded-2xl border border-primary/30 bg-card p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarCheck className="h-5 w-5 text-primary" />
            <h3 className="font-bold text-base sm:text-lg text-foreground">
              {corridor.fridaySpecialistGuideBn.titleBn}
            </h3>
          </div>
          <Badge className="bg-primary text-primary-foreground text-xs font-bold">
            শুক্রবার ও ছুটির দিন
          </Badge>
        </div>

        <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
          {corridor.fridaySpecialistGuideBn.descriptionBn}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold text-muted-foreground">প্রধান বিশেষজ্ঞ বিভাগসমূহ:</span>
          {corridor.fridaySpecialistGuideBn.keySpecialtiesBn.map((spec, i) => (
            <Badge key={i} variant="secondary" className="text-xs py-0.5">
              {spec}
            </Badge>
          ))}
        </div>

        <div className="pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">
            অগ্রিম সিরিয়াল বুকিং ও ডাক্তারের চেম্বার শিডিউল জানতে:
          </span>
          <a
            href={`tel:${corridor.fridaySpecialistGuideBn.bookingHotline}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-xs sm:text-sm shadow-xs hover:bg-primary/90 transition-colors"
          >
            <PhoneCall className="h-4 w-4" />
            <span>সিরিয়াল হটলাইন: {corridor.fridaySpecialistGuideBn.bookingHotline}</span>
          </a>
        </div>
      </div>

      {/* 8. Mandatory Geographic Scope & Partner Discount Notice */}
      <div className="rounded-xl border border-emerald-600/30 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-emerald-900 dark:text-emerald-300">
              অফিশিয়াল পার্টনার ও ভৌগোলিক পরিধি সংক্রান্ত স্পষ্টীকরণ
            </h4>
            <p className="text-xs text-emerald-800 dark:text-emerald-400 leading-relaxed">
              {corridor.verifiedPartnerNoticeBn}
            </p>
            <div className="pt-2">
              <Link
                href="/membership"
                prefetch={false}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline"
              >
                <span>হেলথ ক্লাব মেম্বারশিপের সুবিধা ও আবেদন নিয়ম দেখুন</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 9. Cross-District Corridor Navigator */}
      {relatedCorridors.length > 0 && (
        <div className="space-y-3 pt-4 border-t border-border/60">
          <div className="flex items-center justify-between">
            <h4 className="text-sm sm:text-base font-bold text-foreground">
              পার্শ্ববর্তী অন্যান্য আঞ্চলিক স্বাস্থ্যসেবা করিডোর গাইড
            </h4>
            <span className="text-xs text-muted-foreground">ফেনী সদর রেফারেল</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {relatedCorridors.map((rc) => (
              <Link
                key={rc.slug}
                href={`/blog/${rc.slug}`}
                prefetch={false}
                className="group rounded-xl border border-border bg-card p-3 hover:border-primary/50 hover:bg-primary/5 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold text-primary block mb-1">
                    {rc.regionBn}
                  </span>
                  <h5 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                    {rc.corridorNameBn}
                  </h5>
                </div>
                <div className="flex items-center justify-between text-[11px] text-muted-foreground mt-2 pt-2 border-t border-border/40">
                  <span>{rc.travelTimeBn}</span>
                  <span className="inline-flex items-center text-primary font-medium group-hover:translate-x-0.5 transition-transform">
                    গাইড দেখুন <ChevronRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

