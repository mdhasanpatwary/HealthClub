import Link from "next/link";
import {
  Sparkles,
  Stethoscope,
  Activity,
  HeartPulse,
  Users,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RoiScenario {
  icon: typeof Activity;
  title: string;
  category: string;
  regularExpense: string;
  savingsRate: string;
  estimatedSavings: string;
  verdict: string;
}

const ROI_SCENARIOS: RoiScenario[] = [
  {
    icon: Activity,
    title: "এমআরআই বা সিটি স্ক্যান (MRI / CT Scan)",
    category: "অ্যাডভান্সড ডায়াগনস্টিক ইমেজিং",
    regularExpense: "৳৪,০০০ – ৳১০,০০০",
    savingsRate: "১৫–৩০% সর্বোচ্চ ছাড়",
    estimatedSavings: "৳১,০০০ – ৳২,৫০০",
    verdict: "১টি টেস্টেই ৫০০ টাকার মেম্বারশিপ ফি উঠে আরও ৫০০-২,০০০ টাকা লাভ!",
  },
  {
    icon: HeartPulse,
    title: "হাসপাতালে ভর্তি বা সিজারিয়ান ডেলিভারি",
    category: "ইনডোর চিকিৎসা ও অপারেশন",
    regularExpense: "৳২০,০০০ – ৳৫০,০০০+",
    savingsRate: "কেবিন ও টেস্টে বিশেষ ছাড়",
    estimatedSavings: "৳২,০০০ – ৳৫,০০০+",
    verdict: "একটি অপারেশনে পুরো পরিবারের সারা বছরের মেম্বারশিপ মূল্য শতভাগ উসুল।",
  },
  {
    icon: Activity,
    title: "মাসিক ডায়াবেটিস, থাইরয়েড ও হার্ট টেস্ট",
    category: "দীর্ঘমেয়াদী রোগীর নিয়মিত রুটিন চেকআপ",
    regularExpense: "বছরে ৳১৮,০০০ – ৳৩৬,০০০",
    savingsRate: "১০–৩০% টেস্ট ও ঔষধ ছাড়",
    estimatedSavings: "৳৩,০০০ – ৳৬,০০০+",
    verdict: "বয়স্ক মা-বাবা বা ক্রনিক রোগীর সারা বছরের টেস্টের বাড়তি চাপ দূর হয়।",
  },
  {
    icon: Stethoscope,
    title: "বিশেষজ্ঞ ডাক্তার চেম্বার ও সিরিয়াল বুকিং",
    category: "শীর্ষ কনসালট্যান্ট ভিজিট",
    regularExpense: "দীর্ঘ লাইন ও সিরিয়াল ভোগান্তি",
    savingsRate: "টপ প্রায়োরিটি সিরিয়াল বুকিং",
    estimatedSavings: "অমূল্য সময় ও মানসিক স্বস্তি",
    verdict: "ডেডিকেটেড হেল্পডেস্কের মাধ্যমে বড় ডাক্তারদের দ্রুত সিরিয়াল পাওয়ার নিশ্চয়তা।",
  },
];

export function MembershipRoiBreakdown() {
  return (
    <section
      aria-label="প্রিমিয়াম মেম্বারশিপের সম্ভাব্য সাশ্রয় ও সুবিধা"
      className="rounded-3xl border border-primary/25 bg-gradient-to-b from-primary/5 via-background to-background p-6 sm:p-10 space-y-8 max-w-5xl mx-auto shadow-sm"
    >
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-800 dark:text-amber-300 text-xs font-semibold">
          <TrendingUp className="h-3.5 w-3.5 text-amber-600" />
          <span>বাস্তব সাশ্রয়ের প্রমাণ (ROI)</span>
        </div>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-secondary dark:text-white">
          কেন প্রিমিয়াম মেম্বারশিপের ৫০০ টাকা প্রথম দিনেই উসুল?
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          ফেনী সদরে সাধারণ চিকিৎসা ব্যয় ও হেলথ ক্লাব প্রিমিয়াম মেম্বার কার্ডে সম্ভাব্য নিট সাশ্রয়ের বাস্তব চিত্র নিচে তুলে ধরা হলো। পরবর্তীতে এই কার্ডের বার্ষিক ফি বাড়িয়ে <strong>৳৫,০০০</strong> (ও ফ্রি কার্ড <strong>৳১,০০০</strong>) নির্ধারণ করা হবে, তবে প্রাথমিক সীমিত কোটায় বর্তমান ফি মাত্র <strong>৳৫০০</strong>।
        </p>
      </div>

      {/* 4 Scenarios Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {ROI_SCENARIOS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="rounded-2xl border border-border/80 bg-card p-5 space-y-3.5 hover:border-primary/40 transition-all shadow-2xs flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-sm sm:text-base font-bold text-foreground">
                        {item.title}
                      </h3>
                      <span className="text-[11px] text-muted-foreground block">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div className="p-2.5 rounded-xl bg-muted/60 border border-border/60">
                    <span className="text-[10px] text-muted-foreground block font-medium">
                      নিয়মিত বাজার খরচ:
                    </span>
                    <span className="font-bold text-foreground font-mono">
                      {item.regularExpense}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20">
                    <span className="text-[10px] text-primary block font-medium">
                      প্রিমিয়ামে সম্ভাব্য সাশ্রয়:
                    </span>
                    <span className="font-bold text-primary font-mono">
                      {item.estimatedSavings}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-900 dark:text-amber-300 font-medium leading-relaxed flex items-start gap-2">
                <Sparkles className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>{item.verdict}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trust & Guarantee Banner */}
      <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-background to-primary/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-xs sm:text-sm font-bold text-foreground">
                ১টি প্রিমিয়াম কার্ডেই পুরো পরিবার কভার্ড
              </h4>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                আর্লি-বার্ড অফার
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              শীঘ্রই প্রিমিয়াম মেম্বারশিপ ফি বাড়িয়ে ৳৫,০০০ করা হবে। আলাদা কার্ডের প্রয়োজন নেই — আপনার স্ত্রী, সন্তান ও মা-বাবা সবাই একই কার্ডে ১৫-৩০% ছাড় পাবেন।
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            prefetch={false}
            href="/register?plan=premium"
            className={cn(
              buttonVariants({
                size: "default",
                className: "rounded-xl font-bold bg-primary hover:bg-primary/90 text-white shadow-xs text-xs sm:text-sm",
              })
            )}
          >
            <span>মাত্র ৳৫০০-তে নিন (রেগুলার ৳৫,০০০)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
