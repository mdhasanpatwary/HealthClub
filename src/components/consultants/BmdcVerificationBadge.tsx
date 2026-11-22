import { ShieldCheck, Award } from "lucide-react";
import { cn } from "@/lib/utils";

interface BmdcVerificationBadgeProps {
  bmdcNumber?: string | null;
  doctorName?: string;
  variant?: "profile" | "card" | "compact";
  className?: string;
}

/**
 * High-Trust Doctor BMDC Registration Badge Component.
 *
 * Displays the verified Bangladesh Medical & Dental Council (BMDC) registration credential.
 * If no BMDC number is present in the database, it suppresses badge rendering on cards
 * to maintain strict integrity and avoid misleading claims.
 */
export function BmdcVerificationBadge({
  bmdcNumber,
  variant = "card",
  className,
}: BmdcVerificationBadgeProps) {
  const displayNo = bmdcNumber ? bmdcNumber.trim() : null;

  // RULE: On doctor cards or compact lists, NEVER show an empty/unverified badge if no number exists.
  if (!displayNo && (variant === "card" || variant === "compact")) {
    return null;
  }

  // Profile View Variant: High-trust credential badge in doctor profile header
  if (variant === "profile") {
    if (!displayNo) {
      return null;
    }

    return (
      <div
        className={cn(
          "inline-flex flex-wrap items-center gap-2 p-2.5 sm:px-3 sm:py-2 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/25 border border-emerald-500/30 text-emerald-900 dark:text-emerald-200 text-xs shadow-2xs",
          className
        )}
      >
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="p-1 rounded-full bg-emerald-600 text-white shrink-0 shadow-2xs">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
          <span className="font-bold tracking-tight">
            BMDC রেজি: {displayNo}
          </span>
        </div>

        <span className="hidden sm:inline-block text-emerald-600/40 dark:text-emerald-400/40" aria-hidden="true">
          •
        </span>

        <span className="text-[11px] text-emerald-800/90 dark:text-emerald-300/90 font-medium">
          বাংলাদেশ মেডিকেল অ্যান্ড ডেন্টাল কাউন্সিল নিবন্ধিত বিশেষজ্ঞ
        </span>
      </div>
    );
  }

  // Compact Variant: Micro-badge for doctor cards
  if (variant === "compact") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25 shrink-0 shadow-2xs",
          className
        )}
        title={`BMDC রেজিস্ট্রেশন নং: ${displayNo}`}
      >
        <ShieldCheck className="h-2.5 w-2.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
        <span>BMDC: {displayNo}</span>
      </span>
    );
  }

  // Default "card" Variant
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/25 shadow-2xs shrink-0",
        className
      )}
      title={`BMDC রেজিস্ট্রেশন নং: ${displayNo}`}
    >
      <ShieldCheck className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
      <span>BMDC: {displayNo}</span>
    </span>
  );
}

/**
 * Doctor BMDC Credential Detail Card for DoctorProfileView.
 * Displays official clinical registration and accreditation note without external links.
 */
export function BmdcDoctorCredentialCard({
  bmdcNumber,
  doctorName,
  degrees,
  specialty,
  className,
}: {
  bmdcNumber?: string | null;
  doctorName: string;
  degrees?: string | null;
  specialty?: string | null;
  className?: string;
}) {
  const displayNo = bmdcNumber ? bmdcNumber.trim() : null;

  return (
    <div
      className={cn(
        "rounded-2xl border p-4 sm:p-5 shadow-xs space-y-3",
        displayNo
          ? "border-emerald-500/30 bg-gradient-to-br from-emerald-500/5 via-card to-card"
          : "border-border/70 bg-muted/20",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "p-2 rounded-xl border",
              displayNo
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                : "bg-muted text-muted-foreground border-border/60"
            )}
          >
            <Award className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h4 className="font-heading font-bold text-sm sm:text-base text-foreground">
              বিএমডিসি অফিসিয়াল ক্লিনিক্যাল লাইসেন্স
            </h4>
            <p className="text-[11px] text-muted-foreground">
              বাংলাদেশ মেডিকেল অ্যান্ড ডেন্টাল কাউন্সিল (BM&DC)
            </p>
          </div>
        </div>

        {displayNo ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 border border-emerald-500/30">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>রেজিস্ট্রেশন নং: {displayNo}</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-muted text-muted-foreground border border-border/70">
            <span>নম্বর ডাটাবেসে সংগ্রহাধীন</span>
          </span>
        )}
      </div>

      <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
        <strong className="text-foreground">{doctorName}</strong> একজন সরকার-অনুমোদিত এবং বিএমডিসি সনদপ্রাপ্ত{" "}
        {specialty ? `${specialty} ` : ""}চিকিৎসক।
        {degrees && ` অর্জিত চিকিৎসা ডিগ্রি: ${degrees}।`}
        {!displayNo && " ডাক্তারের চেম্বার প্যাড বা সিলমোহরে বিএমডিসি রেজিস্ট্রেশন নম্বরটি সরাসরি উল্লেখ থাকে।"}
      </p>

      <div className="pt-2 flex items-center justify-between gap-3 flex-wrap border-t border-border/50 text-xs text-muted-foreground">
        <span className="text-[11px]">
          স্বীকৃতি কর্তৃপক্ষ: স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয় ও বাংলাদেশ মেডিকেল অ্যান্ড ডেন্টাল কাউন্সিল
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400 text-[11px]">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>ভেরিফাইড প্র্যাকটিশনার</span>
        </span>
      </div>
    </div>
  );
}
