import Link from "next/link";
import {
  Crown,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  PhoneCall,
  Clock,
  AlertCircle,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PremiumUpgradeCalloutProps {
  context?: "test" | "blog" | "general";
  title?: string;
  description?: string;
  sourceSlug?: string;
  itemName?: string;
  regularPriceRange?: string;
  className?: string;
}

export function PremiumUpgradeCallout({
  context,
  title,
  description,
  sourceSlug,
  itemName,
  regularPriceRange,
  className = "",
}: PremiumUpgradeCalloutProps) {
  const premiumRegisterUrl = sourceSlug
    ? `/register?plan=premium&ref=${encodeURIComponent(sourceSlug)}`
    : "/register?plan=premium";

  const freeRegisterUrl = sourceSlug
    ? `/register?plan=free&ref=${encodeURIComponent(sourceSlug)}`
    : "/register?plan=free";

  const headingText =
    title ||
    (itemName
      ? `${itemName}-এ সর্বোচ্চ ১৫-৩০% ছাড় ও ডাক্তার সিরিয়াল প্রায়োরিটি পান`
      : "হাসপাতাল বিল, বড় টেস্ট ও ডাক্তার সিরিয়ালে সর্বোচ্চ ছাড় নিশ্চিত করুন");

  const subText =
    description ||
    (itemName
      ? `আপনি কি ${itemName}-এর প্রস্তুতি নিচ্ছেন? হেলথ ক্লাব প্রিমিয়াম মেম্বার কার্ড থাকলে ফেনী সদরের পার্টনার ডায়াগনস্টিক ও হাসপাতালে পাবেন সর্বোচ্চ ছাড় ও বিশেষজ্ঞ ডাক্তার সিরিয়াল সহায়তা।`
      : "ফেনী সদরের পার্টনার হাসপাতাল, ডায়াগনস্টিক ও মডেল ফার্মেসিতে সর্বোচ্চ ছাড় এবং বড় ডাক্তারদের দ্রুত সিরিয়াল পেতে প্রিমিয়াম কার্ড সংগ্রহ করুন।");

  return (
    <section
      aria-label="হেলথ ক্লাব প্রিমিয়াম মেম্বারশিপ আপগ্রেড ও বিশেষ সুবিধা"
      className={cn(
        "rounded-3xl border-2 border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-background to-primary/10 dark:from-amber-950/20 dark:via-slate-900 dark:to-emerald-950/20 p-5 sm:p-7 shadow-md relative overflow-hidden space-y-5",
        className
      )}
    >
      {/* Decorative ambient glow */}
      <div className="absolute -top-16 -right-16 w-44 h-44 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Top Badge & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Crown className="h-5 w-5 fill-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                হেলথ ক্লাব প্রিমিয়াম কার্ড
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                <Sparkles className="h-2.5 w-2.5" /> সর্বোচ্চ ছাড়
              </span>
            </div>
            <h3 className="font-heading text-base sm:text-lg font-bold text-foreground mt-0.5 leading-snug">
              {headingText}
            </h3>
          </div>
        </div>

        {regularPriceRange && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-background dark:bg-slate-800 border border-border/80 text-xs shrink-0">
            <span className="text-muted-foreground">বাজারদর:</span>
            <span className="font-bold font-mono text-foreground">{regularPriceRange}</span>
          </div>
        )}
      </div>

      {/* Pitch Description */}
      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
        {subText}
      </p>

      {/* Limited-Slot Urgency Notice */}
      <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3 sm:p-3.5 flex items-start gap-2.5">
        <Sparkles className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs space-y-0.5">
          <p className="font-bold text-amber-900 dark:text-amber-300 flex flex-wrap items-center gap-1.5">
            <span>সীমিত কোটা অফার: রেগুলার ফি ৳৫,০০০ এর পরিবর্তে এখন মাত্র ৳৫০০!</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 font-bold border border-rose-500/25">
              ৯০% ছাড় (৳৪,৫০০ সাশ্রয়)
            </span>
          </p>
          <p className="text-[11px] text-foreground/80 dark:text-slate-300 leading-snug">
            শীঘ্রই প্রিমিয়াম মেম্বারশিপ ফি ৫,০০০ টাকা (এবং ফ্রি কার্ড ১,০০০ টাকা) করা হবে। প্রাথমিক কোটা শেষ হওয়ার আগেই মাত্র ৫০০ টাকায় ১ বছরের সম্পূর্ণ প্রিমিয়াম সুবিধা নিশ্চিত করুন।
          </p>
        </div>
      </div>

      {/* Test-Context Loss Aversion & Instant ROI Box */}
      {context === "test" && regularPriceRange && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/5 dark:bg-rose-950/20 p-3 sm:p-3.5 flex items-start gap-2.5">
          <AlertCircle className="h-4 w-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
          <div className="text-xs space-y-0.5">
            <p className="font-bold text-rose-900 dark:text-rose-200">
              কার্ড ছাড়া এই টেস্টে আপনার অতিরিক্ত টাকা খরচ হচ্ছে!
            </p>
            <p className="text-[11px] text-muted-foreground leading-snug">
              {itemName ? `${itemName}-এ` : "এই টেস্টে"} মেম্বার কার্ড দেখালে সরাসরি ১৫-৩০% ছাড় পাওয়া যায়। অর্থাৎ মাত্র ৫০০ টাকার কার্ড ফি এই একটি টেস্টের ছাড়েই সম্পূর্ণ উসুল হয়ে যাবে!
            </p>
          </div>
        </div>
      )}

      {/* 3 Value Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3 rounded-2xl bg-card/90 border border-border/60 flex items-start gap-2.5">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5 text-xs">
            <span className="font-bold text-foreground block">১৫–৩০% সর্বোচ্চ ছাড়</span>
            <p className="text-[11px] text-muted-foreground leading-snug">
              বড় টেস্ট ও হাসপাতালে সাধারণ কার্ডের চেয়ে বেশি সাশ্রয়।
            </p>
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-card/90 border border-border/60 flex items-start gap-2.5">
          <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5 text-xs">
            <span className="font-bold text-foreground block">ডাক্তার সিরিয়াল প্রায়োরিটি</span>
            <p className="text-[11px] text-muted-foreground leading-snug">
              শীর্ষ বিশেষজ্ঞ ডাক্তারদের সিরিয়ালে ফার্স্ট প্রায়োরিটি হেল্পডেস্ক।
            </p>
          </div>
        </div>

        <div className="p-3 rounded-2xl bg-card/90 border border-border/60 flex items-start gap-2.5">
          <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
          <div className="space-y-0.5 text-xs">
            <span className="font-bold text-foreground block">১ কার্ডে পুরো পরিবার</span>
            <p className="text-[11px] text-muted-foreground leading-snug">
              বাৎসরিক মাত্র ৳৫০০-এ পরিবারের সকল সদস্যের কভারেজ।
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons & Instant Verification Note */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-border/50">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={premiumRegisterUrl}
            prefetch={false}
            className={cn(
              buttonVariants({
                size: "default",
                className: "rounded-xl font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-xs text-xs sm:text-sm px-4 py-2",
              })
            )}
          >
            <span>প্রিমিয়াম মেম্বারশিপ নিন (মাত্র ৳৫০০)</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href={freeRegisterUrl}
            prefetch={false}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border/80 bg-background hover:bg-muted text-xs font-semibold text-foreground transition-all"
          >
            <span>ফ্রি কার্ড নিন (৳০)</span>
          </Link>
        </div>

        <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
          <PhoneCall className="h-3.5 w-3.5 text-emerald-600" />
          <span>বিকাশ/হোয়াটসঅ্যাপে তাৎক্ষণিক কার্ড অ্যাক্টিভেশন: <strong>01886763849</strong></span>
        </div>
      </div>
    </section>
  );
}
