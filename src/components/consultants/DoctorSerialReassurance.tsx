"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface DoctorSerialReassuranceProps {
  doctorId: string;
  isPartnerChamber: boolean;
}

/**
 * Modular reassurance blocks for DoctorSerialCtaCard:
 * 1. Member Discount Transparency Reassurance
 * 2. Probashi Special Care Callout
 */
export function DoctorSerialReassurance({
  doctorId,
  isPartnerChamber,
}: DoctorSerialReassuranceProps) {
  return (
    <>
      {/* Member Discount Transparency Reassurance */}
      <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-primary/5 to-teal-500/10 border border-emerald-500/25 space-y-2 relative z-10">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="text-xs font-bold text-foreground">
              প্রেসক্রিপশনের টেস্টে ১০-৩০% মেম্বার ছাড়
            </span>
          </div>
          <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 bg-amber-500/15 px-2 py-0.5 rounded-full">
            ১০০% ফ্রি
          </span>
        </div>

        <p className="text-[11px] text-muted-foreground leading-relaxed">
          {isPartnerChamber
            ? "এই পার্টনার চেম্বারে ও ফেনী সদরের সকল পার্টনার ল্যাবে হেলথ ক্লাব মেম্বাররা সকল প্যাথলজি ও টেস্টে ১০-৩০% নির্ধারিত ছাড় পান।"
            : "ডাক্তার দেখানোর পর যেকোনো টেস্টে ফেনী সদরের অনুমোদিত পার্টনার হাসপাতালে ১০-৩০% ছাড় পেতে ফ্রি হেলথ ক্লাব কার্ড সাথে রাখুন।"}
        </p>

        <Link
          prefetch={false}
          href="/membership"
          onClick={() => {
            trackEvent("membership_funnel", {
              step: "serial_cta_click",
              source: `serial_card_${doctorId}`,
            });
          }}
          className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-dark pt-0.5 hover:underline"
        >
          <span>১ মিনিটে ফ্রি মেম্বার কার্ড নিন</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Probashi Special Care Callout */}
      <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/25 flex items-center justify-between gap-2.5 relative z-10">
        <div className="space-y-0.5">
          <span className="text-xs font-bold text-sky-800 dark:text-sky-300 flex items-center gap-1.5">
            <span>🌍</span>
            <span>প্রবাস থেকে পরিবারের জন্য সিরিয়াল চাইছেন?</span>
          </span>
          <p className="text-[11px] text-muted-foreground leading-snug">
            সৌদি, আমিরাত বা যেকোনো দেশ থেকে যোগাযোগ করলে আমরা সিরিয়াল ও ছাড় সমন্বয় করব।
          </p>
        </div>
        <Link
          href="/probashi"
          prefetch={false}
          className="shrink-0 px-2.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-bold transition-colors"
        >
          প্রবাসী ডেস্ক
        </Link>
      </div>
    </>
  );
}
