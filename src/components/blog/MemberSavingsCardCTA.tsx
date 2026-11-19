import Link from "next/link";
import { ArrowRight, CheckCircle2, CreditCard, Percent, ShieldCheck, Crown } from "lucide-react";

interface MemberSavingsCardCTAProps {
  className?: string;
  sourceContext?: string;
}

export function MemberSavingsCardCTA({ className = "", sourceContext }: MemberSavingsCardCTAProps) {
  const freeRegisterUrl = sourceContext
    ? `/register?plan=free&ref=${encodeURIComponent(sourceContext)}`
    : "/register?plan=free";

  const premiumRegisterUrl = sourceContext
    ? `/register?plan=premium&ref=${encodeURIComponent(sourceContext)}`
    : "/register?plan=premium";

  return (
    <section
      aria-label="হেলথ ক্লাব মেম্বারশিপ ছাড় ও সুবিধা"
      className={`rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-background to-primary/5 p-6 sm:p-8 shadow-sm relative overflow-hidden space-y-6 ${className}`}
    >
      {/* Decorative background glow */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header with Badges */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/50 pb-5">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-sm">
            <CreditCard className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                হেলথ ক্লাব মেম্বারশিপ কার্ড
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                <Crown className="h-2.5 w-2.5" /> ফ্রি ও প্রিমিয়াম (সীমিত অফারে মাত্র ৳৫০০)
              </span>
            </div>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-foreground">
              ডাক্তার দেখানো ও টেস্টে ১০-৩০% মেম্বার ছাড় নিশ্চিত করুন
            </h3>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3.5 py-1.5 rounded-xl bg-primary/10 text-primary font-bold text-sm border border-primary/20 shrink-0">
          <Percent className="h-4 w-4" />
          <span>১০-৩০% মেম্বার ছাড়</span>
        </div>
      </div>

      {/* Benefit Highlights Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="rounded-2xl border border-border/60 bg-card/80 p-3.5 flex items-start gap-2.5">
          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-foreground block">
              ফেনী সদরের শীর্ষ পার্টনারে ছাড়
            </span>
            <p className="text-[11px] text-muted-foreground leading-snug">
              আল-আকসা ও প্যাসিফিক হেলথ কেয়ারসহ সদরের পার্টনার প্রতিষ্ঠানে ছাড়।
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card/80 p-3.5 flex items-start gap-2.5">
          <Crown className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-foreground block">
              প্রিমিয়ামে সিরিয়াল প্রায়োরিটি
            </span>
            <p className="text-[11px] text-muted-foreground leading-snug">
              ১৫-৩০% সর্বোচ্চ ছাড় ও বড় ডাক্তারদের দ্রুত চেম্বার সিরিয়াল হেল্পডেস্ক।
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card/80 p-3.5 flex items-start gap-2.5">
          <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-foreground block">
              ১ কার্ডে পরিবার ও আত্মীয় কভার্ড
            </span>
            <p className="text-[11px] text-muted-foreground leading-snug">
              আলাদা কার্ডের প্রয়োজন নেই — নিজের পরিবার ও যে কোনো আত্মীয়ের চিকিৎসার বিলে ছাড় পাওয়া যাবে।
            </p>
          </div>
        </div>
      </div>

      {/* Limited-Slot Urgency Notice */}
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
        <p className="text-[11px] text-amber-900 dark:text-amber-200">
          ✓ <strong>পারিবারিক ও আত্মীয় নিশ্চয়তা:</strong> ফ্রি কার্ড আজীবন বিনামূল্যে। আর মাত্র <strong>৳৫০০</strong>-তে নিজের পরিবার ও যে কোনো আত্মীয়ের জন্য প্রিমিয়াম কার্ডে পান ১৫-৩০% সর্বোচ্চ ছাড় (কোনো অটো-চার্জ নেই)।
        </p>
        <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-900 dark:text-amber-200 text-[10px] font-bold shrink-0">
          পরিবার ও আত্মীয়
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={premiumRegisterUrl}
            prefetch={false}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold shadow-xs transition-all"
          >
            <Crown className="h-4 w-4" />
            <span>প্রিমিয়াম কার্ড নিন (মাত্র ৳৫০০)</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href={freeRegisterUrl}
            prefetch={false}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs sm:text-sm font-semibold text-foreground transition-all"
          >
            <span>ফ্রি মেম্বারশিপ (৳০)</span>
          </Link>

          <Link
            href="/membership"
            prefetch={false}
            className="text-xs font-bold text-primary hover:underline px-2 py-1"
          >
            <span>প্ল্যান তুলনা দেখুন &rarr;</span>
          </Link>
        </div>

        <span className="text-[11px] text-muted-foreground flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          কোনো গোপন চার্জ নেই • তাৎক্ষণিক ডিজিটাল কার্ড
        </span>
      </div>
    </section>
  );
}
