import Link from "next/link";
import { UserCheck, ShieldCheck, Stethoscope, FileText } from "lucide-react";

export function FirstAidDoctorReviewerCard({ locale = "bn" }: { locale?: "bn" | "en" }) {
  const isEn = locale === "en";
  return (
    <div className="rounded-2xl border border-border/80 bg-muted/40 p-5 sm:p-6 space-y-4 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Reviewer Details */}
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20">
            <Stethoscope className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-sm sm:text-base font-bold text-foreground font-heading">
                {isEn ? "Health Club Editorial Team" : "হেলথ ক্লাব এডিটোরিয়াল টিম"}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <UserCheck className="h-3 w-3" />
                <span>{isEn ? "Medically Verified (E-E-A-T)" : "মেডিকেল টিম যাচাইকৃত (E-E-A-T)"}</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground font-medium">
              Health Club Public Health & Clinical Protocol Research Team
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
              <span>
                {isEn ? (
                  <>Review Authority: <strong>Health Club Bangladesh</strong></>
                ) : (
                  <>পর্যালোচনা কর্তৃপক্ষ: <strong>হেলথ ক্লাব বাংলাদেশ</strong></>
                )}
              </span>
              <span>•</span>
              <span>
                {isEn ? (
                  <>Last Medical Review: <strong>October 2026</strong></>
                ) : (
                  <>সর্বশেষ মেডিকেল রিভিউ: <strong>অক্টোবর ২০২৬</strong></>
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Editorial Policy Badge */}
        <Link
          prefetch={false}
          href={isEn ? "/en/editorial-policy" : "/editorial-policy"}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-card border border-border/70 hover:bg-muted text-foreground transition-colors shrink-0"
        >
          <FileText className="h-3.5 w-3.5 text-primary" />
          <span>{isEn ? "Medical Editorial Policy" : "মেডিকেল এডিটোরিয়াল পলিসি"}</span>
        </Link>
      </div>

      <div className="pt-3 border-t border-border/50 text-[11px] sm:text-xs text-muted-foreground leading-relaxed flex items-start gap-2">
        <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
        <span>
          {isEn ? (
            <>
              <strong>Clinical Accuracy Guarantee:</strong> All emergency snakebite, burn care, poisoning, rabies vaccine schedule, and CPR protocols on this page follow World Health Organization (WHO), DGHS, and Bangladesh Critical Care Medicine guidelines.
            </>
          ) : (
            <>
              <strong>ক্লিনিক্যাল নির্ভুলতার নিশ্চয়তা:</strong> এই পেজের জরুরি সাপে কাটা, পোড়া ক্ষত, বিষক্রিয়া, র‍্যাবিস ভ্যাকসিন শিডিউল ও সিপিআর প্রটোকলসমূহ বিশ্ব স্বাস্থ্য সংস্থা (WHO), স্বাস্থ্য অধিদপ্তর (DGHS) এবং বাংলাদেশ ক্রিটিক্যাল কেয়ার মেডিসিন গাইডলাইন অনুসরণে প্রস্তুত করা হয়েছে।
            </>
          )}
        </span>
      </div>
    </div>
  );
}
