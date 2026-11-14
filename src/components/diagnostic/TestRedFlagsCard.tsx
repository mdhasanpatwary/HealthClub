import React from "react";
import Link from "next/link";
import {
  PhoneCall,
  Stethoscope,
  Building2,
  CreditCard,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";

interface TestRedFlagsCardProps {
  redFlags: {
    warningTitleBn: string;
    symptoms: string[];
    emergencyAdviceBn: string;
  };
  departmentSlug: string;
  departmentNameBn: string;
  testNameBn: string;
}

export function TestRedFlagsCard({
  redFlags,
  departmentSlug,
  departmentNameBn,
  testNameBn,
}: TestRedFlagsCardProps) {
  return (
    <div className="space-y-6">
      {/* Red Flags Alert Card */}
      <div className="rounded-3xl border border-red-500/30 bg-red-500/5 dark:bg-red-950/20 p-5 sm:p-7 space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-red-900 dark:text-red-200">
              {redFlags.warningTitleBn}
            </h3>
            <p className="text-xs text-red-700/80 dark:text-red-300/80">
              {testNameBn} টেস্টে নিচের লক্ষণগুলো দেখা দিলে অবহেলা না করে অবিলম্বে জরুরি চিকিৎসকের শরণাপন্ন হোন
            </p>
          </div>
        </div>

        {/* Symptoms Bullet List */}
        <ul className="space-y-2.5">
          {redFlags.symptoms.map((symptom, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-700 dark:text-red-300 text-xs font-bold mt-0.5">
                !
              </span>
              <span>{symptom}</span>
            </li>
          ))}
        </ul>

        {/* Emergency Advice & Fast Action */}
        <div className="pt-2 border-t border-red-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <p className="text-red-800 dark:text-red-300 font-medium">
            {redFlags.emergencyAdviceBn}
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="tel:01886763849"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600 text-white font-bold hover:bg-red-700 transition-colors shadow-2xs"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              <span>জরুরি হটলাইন: 01886-763849</span>
            </a>
          </div>
        </div>
      </div>

      {/* Specialist Doctor & Partner Lab Action Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Doctor Consultation CTA */}
        <div className="rounded-2xl border border-border/80 bg-card p-5 space-y-3 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-primary font-bold text-xs">
              <Stethoscope className="h-4 w-4" />
              <span>ফেনীতে বিশেষজ্ঞ ডাক্তার কনসালটেশন</span>
            </div>
            <h4 className="text-sm sm:text-base font-bold text-foreground">
              ফেনী সদরে {departmentNameBn} বিশেষজ্ঞ ডাক্তার খুঁজছেন?
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              রিপোর্টে কোনো অস্বাভাবিকতা থাকলে ফেনীর অভিজ্ঞ {departmentNameBn} কনসালট্যান্টদের চেম্বার শিডিউল, ভিজিট ফি ও সিরিয়াল নম্বর দেখে অ্যাপয়েন্টমেন্ট নিন।
            </p>
          </div>

          <Link
            prefetch={false}
            href={`/consultants?department=${departmentSlug}`}
            className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary/90 transition-colors group"
          >
            <span>{departmentNameBn} ডাক্তারদের তালিকা দেখুন</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Feni Sadar Partner Lab Discount Notice */}
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/20 p-5 space-y-3 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs">
              <Building2 className="h-4 w-4" />
              <span>ফেনী সদর পার্টনার ডায়াগনস্টিক সুবিধা</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm sm:text-base font-bold text-foreground">
                ১০-৩০% মেম্বার ছাড়ে টেস্ট করান
              </h4>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-black bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30">
                ১০-৩০% মেম্বার ছাড়
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              হেলথ ক্লাব মেম্বারশিপ কার্ড দেখালেই ফেনী সদরের চুক্তিভুক্ত সেরা ডায়াগনস্টিক সেন্টারে (লাইফ কেয়ার, প্যাসিফিক, ডিডি ল্যাব) প্যাথলজি ও বায়োকেমিস্ট্রি পরীক্ষায় পাবেন ১০-৩০% বিশেষ ছাড়।
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <Link
              prefetch={false}
              href="/partner-hospitals"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-border/80 bg-background text-foreground font-semibold text-xs hover:bg-muted transition-colors text-center"
            >
              <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
              <span>পার্টনার ল্যাব সমূহ</span>
            </Link>

            <Link
              prefetch={false}
              href="/membership"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors text-center shadow-2xs"
            >
              <CreditCard className="h-3.5 w-3.5" />
              <span>মেম্বার কার্ড নিন</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
