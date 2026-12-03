"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Heart, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import MemberCard from "@/components/ui/MemberCard";
import type { Member } from "@/services/db";
import { trackEvent } from "@/lib/analytics";

interface LandingHeroProps {
  sampleMember: Member;
  locale?: "bn" | "en";
  t?: (key: string) => string;
}

export function LandingHero({ sampleMember, locale = "bn" }: LandingHeroProps) {
  const isEn = locale === "en";
  const partnerHref = isEn ? "/en/partner-hospitals" : "/partner-hospitals";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-light/60 via-emerald-50/30 to-background dark:from-slate-950 dark:via-slate-900 dark:to-background py-8 sm:py-16 lg:py-24">
      {/* Background orbs (optimized for mobile paint & compositor performance) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10" aria-hidden="true">
        <div
          className="absolute -top-32 sm:-top-48 -right-32 sm:-right-48 w-[280px] h-[280px] sm:w-[500px] sm:h-[500px] rounded-full sm:animate-gradient sm:will-change-transform"
          style={{
            background: "radial-gradient(circle, rgba(22, 163, 74, 0.18) 0%, rgba(22, 163, 74, 0.04) 50%, transparent 70%)",
          }}
        />
        <div className="hidden sm:block absolute top-36 sm:top-48 -left-32 sm:-left-48 w-[240px] h-[240px] sm:w-[420px] sm:h-[420px] bg-emerald-200/40 dark:bg-emerald-900/20 rounded-full blur-2xl sm:will-change-transform" />
        <div className="hidden sm:block absolute bottom-0 right-1/3 w-80 h-80 bg-emerald-100/60 dark:bg-emerald-950/30 rounded-full blur-2xl" />
      </div>

      {/* Dot-grid pattern overlay */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(circle, #16a34a 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Left Content Column */}
          <div className="space-y-4 sm:space-y-7 lg:col-span-7 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-primary/10 text-emerald-800 dark:text-emerald-300 border border-primary/20 shadow-sm">
              <Heart className="h-3.5 w-3.5 fill-primary" aria-hidden="true" />
              {isEn
                ? "Feni Sadar Digital Healthcare & Medical Network"
                : "ফেনী সদর ডিজিটাল স্বাস্থ্য ও মেডিকেল সেবা"}
            </span>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-secondary dark:text-white leading-[1.25] tracking-tight">
              {isEn ? (
                <>
                  Health Club Feni — Doctors, Hospitals &amp;{" "}
                  <span className="gradient-text">10-30% Member Discounts</span>
                </>
              ) : (
                <>
                  হেলথ ক্লাব ফেনী — ডাক্তার, হাসপাতাল ও টেস্টে{" "}
                  <span className="gradient-text">১০-৩০% মেম্বার ছাড়</span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {isEn
                ? "Find specialist doctor chamber schedules and serials in Feni, browse our hospital directory, and enjoy guaranteed 10-30% member discounts on partner diagnostics and lab tests with your digital card."
                : "ফেনীর বিশেষজ্ঞ ডাক্তারদের চেম্বার শিডিউল ও সিরিয়াল, হাসপাতাল ডিরেক্টরি এবং ডিজিটাল মেম্বার কার্ড দেখিয়ে পার্টনার ডায়াগনস্টিক ও ল্যাব টেস্টে উপভোগ করুন নিশ্চিত ১০-৩০% মেম্বার ছাড়।"}
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                prefetch={false}
                href="/register?plan=free"
                onClick={() =>
                  trackEvent("cta_click", {
                    cta_name: "get_free_card",
                    cta_location: "hero",
                    destination_url: "/register?plan=free",
                  })
                }
                className={buttonVariants({
                  size: "xl",
                  className: "w-full sm:w-auto",
                })}
              >
                <span>{isEn ? "Get Free Member Card" : "ফ্রি মেম্বার কার্ড নিন"}</span>
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                prefetch={false}
                href={partnerHref}
                onClick={() =>
                  trackEvent("cta_click", {
                    cta_name: "view_partner_hospitals",
                    cta_location: "hero",
                    destination_url: partnerHref,
                  })
                }
                className={cn(
                  buttonVariants({
                    variant: "outline",
                    size: "xl",
                  }),
                  "w-full sm:w-auto bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-secondary dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm hover:shadow transition-all"
                )}
              >
                <span>{isEn ? "Partner Hospitals" : "পার্টনার হাসপাতাল"}</span>
              </Link>
            </div>

            {/* Feature Highlights (distinct from Stats grid below) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 border-t border-border/80 text-left">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold text-secondary dark:text-white">
                  {isEn ? "100% Free Membership" : "১০০% ফ্রি মেম্বারশিপ"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold text-secondary dark:text-white">
                  {isEn ? "Instant Digital Verification" : "তাৎক্ষণিক ডিজিটাল যাচাই"}
                </span>
              </div>

              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span className="text-xs font-bold text-secondary dark:text-white">
                  {isEn
                    ? "15-30% Off & Priority in Premium"
                    : "প্রিমিয়ামে ১৫-৩০% ছাড় ও প্রায়োরিটি"}
                </span>
              </div>
            </div>
          </div>

          {/* Right Digital Card Visual Column */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <MemberCard member={sampleMember} priority={true} />
          </div>
        </div>
      </div>
    </section>
  );
}
