import Link from "next/link";
import {
  Stethoscope, MapPin, ArrowRight
} from "lucide-react";
import {
  DEPARTMENTS,
  CLINICAL_FOCUS_MAP,
} from "./consultantData";
import { FENI_UPAZILAS } from "@/data/feniLocations";
import { toBanglaNums } from "@/lib/utils";

interface DepartmentSpecialtyGridProps {
  departmentCounts?: Record<string, number>;
  upazilaCounts?: Record<string, number>;
}

export default function DepartmentSpecialtyGrid({
  departmentCounts = {},
  upazilaCounts = {},
}: DepartmentSpecialtyGridProps) {
  // Filter out 'all' and 'other' for the main specialty directory listing
  const specialtyDepts = DEPARTMENTS.filter(
    (dept) => dept.id !== "all" && dept.id !== "other"
  );

  return (
    <section
      aria-labelledby="specialty-directory-heading"
      className="space-y-8 pt-4 border-t border-border/80"
    >
      {/* Section Header with BLUF for AI & Voice Engines */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-emerald-800 dark:text-emerald-300 border border-primary/20 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
          <Stethoscope className="h-3.5 w-3.5" />
          <span>মেডিকেল বিভাগ ও বিশেষজ্ঞ সেবা ডিরেক্টরি</span>
        </div>
        <h2
          id="specialty-directory-heading"
          className="font-heading text-lg sm:text-2xl font-bold text-secondary dark:text-white tracking-tight"
        >
          বিভাগ অনুযায়ী ফেনীর বিশেষজ্ঞ ডাক্তার ও চেম্বার তথ্য
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
          ফেনী সদর ও উপজেলার রোগীদের জন্য বিভিন্ন রোগের ধরন অনুযায়ী সংশ্লিষ্ট বিশেষজ্ঞ চিকিৎসকের চেম্বার সময়সূচী, রোগী দেখার বার এবং সরাসরি সিরিয়াল বুকিং সুবিধা। নিচের তালিকা থেকে আপনার প্রয়োজনীয় বিভাগ বা উপজেলা নির্বাচন করুন:
        </p>
      </div>

      {/* 1. All Medical Departments (Semantic Crawlable Links for Googlebot & LLM Bots) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {specialtyDepts.map((dept) => {
          const Icon = dept.icon;
          const count = departmentCounts[dept.id] || 0;
          const focus = CLINICAL_FOCUS_MAP[dept.id];

          return (
            <Link
              key={dept.id}
              href={`/consultants/department/${dept.id}`}
              prefetch={false}
              className="p-3.5 sm:p-4 rounded-2xl border border-border/80 bg-card hover:border-primary/50 hover:shadow-xs transition-all flex flex-col justify-between gap-3 group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  {count > 0 && (
                    <span className="text-[11px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                      {toBanglaNums(count)} জন
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-heading font-bold text-sm text-foreground group-hover:text-primary transition-colors leading-snug">
                    {dept.labelBn}
                  </h3>
                  {focus?.bn && (
                    <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1 leading-relaxed">
                      {focus.bn}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-primary pt-2 border-t border-border/50">
                <span>ডাক্তার তালিকা ও সময়সূচী</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* 2. Upazila-Based Doctor & Chamber Directory (Semantic Crawlable Links) */}
      <div className="space-y-3 pt-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <h3 className="font-heading font-bold text-sm sm:text-base text-foreground">
              উপজেলা ভিত্তিক ডাক্তার ও চেম্বার ডিরেক্টরি
            </h3>
          </div>
          <span className="text-xs text-muted-foreground hidden sm:inline">
            ফেনী জেলার ৬টি উপজেলা
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {FENI_UPAZILAS.filter((u) => u.id !== "all").map((upz) => {
            const count = upazilaCounts[upz.id] || 0;
            return (
              <Link
                key={upz.id}
                href={`/consultants/location/${upz.id}`}
                prefetch={false}
                className="p-3 rounded-2xl border border-border/80 bg-card hover:border-primary/50 hover:bg-muted/40 transition-all flex flex-col justify-between gap-1.5 group text-center"
              >
                <div className="flex items-center justify-center">
                  <div className="h-8 w-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-105 transition-transform">
                    <MapPin className="h-4 w-4" />
                  </div>
                </div>
                <div>
                  <span className="font-heading font-bold text-xs sm:text-sm text-foreground group-hover:text-primary transition-colors block">
                    {upz.nameBn}
                  </span>
                  {count > 0 && (
                    <span className="text-[10px] text-muted-foreground">
                      {toBanglaNums(count)} জন চিকিৎসক
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
