import Link from "next/link";
import { PhoneCall, Siren, HeartPulse, Truck, PhoneForwarded } from "lucide-react";

export function EmergencyHotlineQuickBar({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";
  return (
    <div
      id="emergency-hotlines-quick-strip"
      className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-4 sm:p-5 shadow-xs"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-rose-600 dark:text-rose-400">
            <Siren className="h-4 w-4 animate-pulse text-rose-600" />
            <span>
              {isEn ? "Life-Saving Emergency Direct Call Strip" : "জীবনরক্ষাকারী জরুরি ডিরেক্ট কল স্ট্রিপ"}
            </span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-foreground font-heading">
            {isEn
              ? "Instant Emergency Medical Hotlines & Ambulances"
              : "তাৎক্ষণিক জরুরি মেডিকেল হটলাইন ও অ্যাম্বুলেন্স"}
          </h2>
          <p className="text-xs text-muted-foreground">
            {isEn
              ? "Call National 999, Shastho Batayon 16263, or Feni Sadar Hospital ER in one tap."
              : "জীবন বাঁচাতে এক ক্লিকেই জাতীয় ৯৯৯, স্বাস্থ্য বাতায়ন ১৬২৬৩ ও ফেনী সদর হাসপাতালের জরুরি বিভাগে ফোন দিন।"}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full md:w-auto">
          {/* National 999 */}
          <a
            href="tel:999"
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-xs active:scale-95"
            aria-label={isEn ? "Call National Emergency 999" : "জাতীয় জরুরি সেবা ৯৯৯ নম্বরে কল করুন"}
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0" />
            <span>{isEn ? "Call 999" : "৯৯৯ কল দিন"}</span>
          </a>

          {/* Health 16263 */}
          <a
            href="tel:16263"
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs active:scale-95"
            aria-label={isEn ? "Call Shastho Batayon 16263" : "স্বাস্থ্য বাতায়ন ১৬২৬৩ নম্বরে কল করুন"}
          >
            <HeartPulse className="h-3.5 w-3.5 shrink-0" />
            <span>{isEn ? "16263 Doctor" : "১৬২৬৩ ডাক্তার"}</span>
          </a>

          {/* Feni Sadar Emergency */}
          <a
            href="tel:033174011"
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-card border border-border/80 hover:bg-muted text-foreground text-xs font-bold transition-all shadow-2xs active:scale-95"
            aria-label={
              isEn
                ? "Call Feni Sadar Hospital ER 0331-74011"
                : "ফেনী সদর হাসপাতাল জরুরি বিভাগ 0331-74011 নম্বরে কল করুন"
            }
          >
            <PhoneForwarded className="h-3.5 w-3.5 text-rose-600 shrink-0" />
            <span>{isEn ? "Sadar Hospital" : "সদর হাসপাতাল"}</span>
          </a>

          {/* Ambulance Hub Link */}
          <Link
            prefetch={false}
            href={isEn ? "/en/emergency/ambulances" : "/emergency/ambulances"}
            className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-card border border-border/80 hover:bg-muted text-foreground text-xs font-bold transition-all shadow-2xs active:scale-95"
          >
            <Truck className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>{isEn ? "ICU Ambulance" : "আইসিইউ অ্যাম্বুলেন্স"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
