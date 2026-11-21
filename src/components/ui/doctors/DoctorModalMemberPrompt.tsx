"use client";

import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface DoctorModalMemberPromptProps {
  doctorId: string;
  onClose: () => void;
}

export function DoctorModalMemberPrompt({
  doctorId,
  onClose,
}: DoctorModalMemberPromptProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-primary/5 to-teal-500/10 p-3.5 space-y-2.5">
      <div className="flex items-start gap-2.5">
        <div className="h-7 w-7 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
          <Sparkles className="h-4 w-4" />
        </div>
        <div className="space-y-1 min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
              মেম্বারশিপ সুবিধা
            </span>
            <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 rounded-full">
              ১০০% ফ্রি কার্ড
            </span>
          </div>
          <h5 className="font-heading font-bold text-xs sm:text-sm text-foreground leading-snug">
            ডাক্তারের টেস্টে ১০-৩০% মেম্বার ছাড় চান?
          </h5>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            ডাক্তার দেখানোর পর প্রেসক্রিপশনের টেস্টে ফেনী সদরের পার্টনার হাসপাতালে{" "}
            <strong className="text-foreground font-semibold">১০-৩০% নিশ্চিত ছাড়</strong> পেতে এখনই ফ্রি ডিজিটাল কার্ড সাথে রাখুন।
          </p>
        </div>
      </div>

      <Link
        prefetch={false}
        href="/membership"
        onClick={() => {
          trackEvent("membership_funnel", {
            step: "serial_cta_click",
            source: `doctor_serial_modal_${doctorId}`,
          });
          onClose();
        }}
        className="flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-all shadow-md shadow-primary/20 hover:shadow-primary/30"
      >
        <span>১ মিনিটে ফ্রি মেম্বার কার্ড নিন</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </div>
  );
}
