import Link from "next/link";
import { Check, Star, ShieldCheck, Crown, ArrowRight, Minus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * High-Converting & Distinct Membership Plan Cards (Free vs. Premium VIP)
 * Features an intuitive quick-comparison bar to eliminate decision paralysis.
 */
export function MembershipPlanCards() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* 1. Basic Free Member Card */}
        <div className="bg-card dark:bg-slate-900 border border-border/80 rounded-3xl p-5 sm:p-7 flex flex-col justify-between shadow-sm hover:border-border transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="h-10 w-10 rounded-2xl bg-muted border border-border/60 flex items-center justify-center shrink-0">
                <Star className="h-5 w-5 text-muted-foreground" />
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-muted text-muted-foreground border border-border/60 shrink-0">
                বেসিক কার্ড
              </span>
            </div>

            <div>
              <h3 className="font-heading text-xl font-bold text-secondary dark:text-white">
                ফ্রি মেম্বারশিপ
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                ফেনী সদরের পার্টনার হাসপাতাল ও ল্যাবে চিকিৎসা বিলে সরাসরি ১০-২৫% মেম্বার ছাড়।
              </p>
            </div>

            <div className="pt-1 space-y-1">
              <div className="flex flex-wrap items-baseline gap-2 text-secondary dark:text-white">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">৳০</span>
                <span className="text-sm sm:text-base font-bold text-secondary dark:text-white">/ আজীবন সম্পূর্ণ ফ্রি</span>
              </div>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold flex flex-wrap items-center gap-1.5">
                <span>✓ আজীবন ১০০% ফ্রি</span>
                <span className="text-muted-foreground font-normal">• কোনো রিনিউয়াল ফি নেই</span>
              </p>
            </div>

            <div className="pt-2 border-t border-border/60">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2.5">
                অন্তর্ভুক্ত সুবিধাসমূহ:
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <div className="h-4.5 w-4.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span className="text-foreground/90 font-medium">হাসপাতাল ও ল্যাব টেস্টে ১০-২৫% ছাড়</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="h-4.5 w-4.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span>১টি কার্ডেই পরিবার ও সকল আত্মীয়-স্বজনের কভারেজ</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="h-4.5 w-4.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span>আজীবন ফ্রি ডিজিটাল কিউআর মেম্বার কার্ড</span>
                </li>
                <li className="flex items-start gap-2.5 opacity-60">
                  <div className="h-4.5 w-4.5 rounded-full bg-muted border border-border flex items-center justify-center shrink-0 mt-0.5">
                    <Minus className="h-3 w-3 text-muted-foreground" />
                  </div>
                  <span className="line-through text-muted-foreground">ডাক্তার সিরিয়ালে ফার্স্ট প্রায়োরিটি নেই</span>
                </li>
                <li className="flex items-start gap-2.5 opacity-60">
                  <div className="h-4.5 w-4.5 rounded-full bg-muted border border-border flex items-center justify-center shrink-0 mt-0.5">
                    <Minus className="h-3 w-3 text-muted-foreground" />
                  </div>
                  <span className="line-through text-muted-foreground">ডেডিকেটেড ভিআইপি হেল্পডেস্ক নেই</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 space-y-2">
            <Link
              prefetch={false}
              href="/register?plan=free"
              className={cn(
                buttonVariants({
                  variant: "outline",
                  size: "lg",
                }),
                "w-full min-h-[48px] rounded-2xl font-semibold border-border hover:bg-muted"
              )}
            >
              <span>ফ্রি কার্ড সংগ্রহ করুন (৳০)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="text-center text-xs text-muted-foreground font-medium">
              ✓ আজীবন সম্পূর্ণ ফ্রি • কোনো পেমেন্ট লাগবে না
            </p>
          </div>
        </div>

        {/* 2. Featured Premium VIP Card (Highlighted as Best Value & Priority) */}
        <div className="relative bg-gradient-to-b from-primary/15 via-emerald-50/5 to-background dark:from-primary/20 dark:via-slate-900 dark:to-slate-950 border-2 border-primary rounded-3xl p-5 sm:p-7 flex flex-col justify-between shadow-xl ring-4 ring-primary/10 overflow-hidden">
          {/* Decorative corner glow */}
          <div className="absolute -top-16 -right-16 w-40 h-40 bg-primary/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative space-y-4">
            {/* Header Row: Icon & VIP Best Value Badge */}
            <div className="flex items-center justify-between gap-3">
              <div className="h-10 w-10 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-sm shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5 shrink-0">
                <Crown className="h-3.5 w-3.5 fill-white text-white shrink-0" />
                <span>সর্বোচ্চ ভ্যালু ও প্রায়োরিটি</span>
              </div>
            </div>

            {/* Title & Description */}
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary block">
                ভিআইপি স্বাস্থ্য সুবিধা
              </span>
              <h3 className="font-heading text-xl font-bold text-secondary dark:text-white mt-0.5">
                প্রিমিয়াম মেম্বারশিপ
              </h3>
              <p className="text-xs text-foreground/80 leading-relaxed mt-0.5">
                সর্বোচ্চ ১৫-৩০% ছাড়, ডাক্তার চেম্বারে ফার্স্ট প্রায়োরিটি সিরিয়াল ও ডেডিকেটেড ভিআইপি হেল্পডেস্ক।
              </p>
            </div>

            <div className="pt-1 space-y-1">
              <div className="flex flex-wrap items-baseline gap-2 text-secondary dark:text-white">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-primary">৳৫০০</span>
                <span className="text-xs sm:text-sm font-bold text-secondary dark:text-white">
                  / বাৎসরিক ফি
                </span>
                <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/25">
                  পরিবার ও আত্মীয় কভার্ড
                </span>
              </div>
              <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold flex flex-wrap items-center gap-1.5">
                <span>✓ দিনে মাত্র ৳১.৩৭ (মাসে ৳৪২)</span>
                <span className="text-muted-foreground font-normal">• কোনো গোপন চার্জ নেই</span>
              </p>
            </div>

            <div className="pt-2 border-t border-primary/20">
              <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2.5">
                প্রিমিয়াম স্পেশাল সুবিধাসমূহ:
              </p>
              <ul className="space-y-2.5 text-xs sm:text-sm text-secondary/90 dark:text-slate-200">
                <li className="flex items-start gap-2.5">
                  <div className="h-4.5 w-4.5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-primary font-bold" />
                  </div>
                  <span className="font-semibold text-primary dark:text-emerald-400">হাসপাতাল ও ল্যাব টেস্টে সর্বোচ্চ ১৫-৩০% ছাড়</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="h-4.5 w-4.5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-primary font-bold" />
                  </div>
                  <span className="font-semibold text-secondary dark:text-white">ডাক্তার চেম্বারে ফার্স্ট প্রায়োরিটি সিরিয়াল বুকিং</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="h-4.5 w-4.5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-primary font-bold" />
                  </div>
                  <span className="font-semibold text-secondary dark:text-white">২৪/৭ ডেডিকেটেড ফোন ও WhatsApp ভিআইপি হেল্পডেস্ক</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="h-4.5 w-4.5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-primary font-bold" />
                  </div>
                  <span>১টি কার্ডেই নিজের পরিবার ও যে কোনো আত্মীয়-স্বজন কভার্ড</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <div className="h-4.5 w-4.5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-primary font-bold" />
                  </div>
                  <span>মেয়াদ শেষে কোনো জরিমানা ছাড়াই ফ্রি কার্ড হিসেবে সচল থাকবে</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="relative pt-6 space-y-2">
            <Link
              prefetch={false}
              href="/register?plan=premium"
              className={cn(
                buttonVariants({
                  size: "lg",
                  className: "w-full min-h-[48px] rounded-2xl font-bold shadow-md hover:shadow-lg text-sm sm:text-base bg-primary hover:bg-primary/95 text-white",
                })
              )}
            >
              <span>প্রিমিয়াম মেম্বার হোন (বাৎসরিক ৳৫০০)</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="text-center text-xs text-muted-foreground font-medium">
              ✓ পরিবার ও আত্মীয়দের জন্য প্রযোজ্য • কোনো অটো-রিনিউয়াল নেই
            </p>
          </div>
        </div>
      </div>

      {/* Quick Comparison Summary Table for Instant Clarity */}
      <div className="rounded-2xl border border-border/80 bg-muted/20 dark:bg-muted/10 p-4 sm:p-5">
        <h4 className="text-xs sm:text-sm font-bold text-center text-secondary dark:text-white mb-3">
          এক নজরে ফ্রি বনাম প্রিমিয়াম কার্ডের তুলনা
        </h4>
        <div className="grid grid-cols-3 gap-2 text-xs text-center border-t border-border/60 pt-3">
          <div className="font-semibold text-muted-foreground text-left">সুবিধা</div>
          <div className="font-bold text-emerald-600 dark:text-emerald-400">ফ্রি কার্ড (৳০)</div>
          <div className="font-bold text-primary">প্রিমিয়াম কার্ড (৳৫০০)</div>

          <div className="text-left text-foreground/80 py-1.5 border-t border-border/40">হাসপাতাল/ল্যাব ছাড়</div>
          <div className="py-1.5 border-t border-border/40 font-mono">১০-২৫%</div>
          <div className="py-1.5 border-t border-border/40 font-mono font-bold text-primary">১৫-৩০%</div>

          <div className="text-left text-foreground/80 py-1.5 border-t border-border/40">ডাক্তার সিরিয়াল প্রায়োরিটি</div>
          <div className="py-1.5 border-t border-border/40 text-muted-foreground">সাধারণ ডিজিটাল সিরিয়াল</div>
          <div className="py-1.5 border-t border-border/40 font-semibold text-primary">ফার্স্ট প্রায়োরিটি চেম্বার সিরিয়াল</div>

          <div className="text-left text-foreground/80 py-1.5 border-t border-border/40">পরিবার ও আত্মীয় কভারেজ</div>
          <div className="py-1.5 border-t border-border/40 text-emerald-600 dark:text-emerald-400 font-semibold">১ কার্ডে সম্পূর্ণ কভার্ড</div>
          <div className="py-1.5 border-t border-border/40 text-primary font-semibold">১ কার্ডে সম্পূর্ণ কভার্ড</div>

          <div className="text-left text-foreground/80 py-1.5 border-t border-border/40">ডেডিকেটেড হেল্পডেস্ক</div>
          <div className="py-1.5 border-t border-border/40 text-muted-foreground">সাধারণ সহায়তা</div>
          <div className="py-1.5 border-t border-border/40 font-bold text-primary">২৪/৭ ডেডিকেটেড ভিআইপি হেল্পডেস্ক</div>
        </div>
      </div>
    </div>
  );
}
