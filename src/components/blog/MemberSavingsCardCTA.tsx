import Link from "next/link";
import { ArrowRight, CheckCircle2, CreditCard, Percent, ShieldCheck, Sparkles } from "lucide-react";

interface MemberSavingsCardCTAProps {
  className?: string;
  sourceContext?: string;
}

export function MemberSavingsCardCTA({ className = "", sourceContext }: MemberSavingsCardCTAProps) {
  const registerUrl = sourceContext
    ? `/register?plan=free&ref=${encodeURIComponent(sourceContext)}`
    : "/register?plan=free";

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
                হেলথ ক্লাব ডিজিটাল হেলথ কার্ড
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                <Sparkles className="h-2.5 w-2.5" /> ফ্রি রেজিস্ট্রেশন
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
          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-foreground block">
              ১ মিনিটে ফ্রি ডিজিটাল কার্ড
            </span>
            <p className="text-[11px] text-muted-foreground leading-snug">
              অনলাইনে রেজিস্ট্রেশন করলেই ফোনে পাবেন আজীবন মেয়াদের ডিজিটাল কার্ড (৳০)।
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card/80 p-3.5 flex items-start gap-2.5">
          <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-foreground block">
              সরাসরি কাউন্টারে ডিসকাউন্ট
            </span>
            <p className="text-[11px] text-muted-foreground leading-snug">
              হাসপাতাল বিলিং কাউন্টারে কার্ড দেখালেই বিল থেকে ১০-৩০% মেম্বার ছাড়।
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={registerUrl}
            prefetch={false}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs sm:text-sm font-bold shadow-xs hover:bg-primary/90 transition-all"
          >
            <span>১ মিনিটে ফ্রি মেম্বারশিপ নিন (৳০)</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/partner-hospitals"
            prefetch={false}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs sm:text-sm font-semibold text-foreground transition-all"
          >
            <span>সকল পার্টনার হাসপাতাল দেখুন</span>
          </Link>
        </div>

        <span className="text-[11px] text-muted-foreground flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          কোনো গোপন চার্জ নেই • সম্পূর্ণ ডিজিটাল সেবা
        </span>
      </div>
    </section>
  );
}
