import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MembershipPlanCards } from "@/components/membership/MembershipPlanCards";
import { PricingViewTracker } from "@/components/membership/PricingViewTracker";

export function LandingPricing() {
  return (
    <section className="content-auto py-10 sm:py-20 lg:py-28 bg-muted/40 dark:bg-slate-950/60 border-y border-border/60">
      <PricingViewTracker source="homepage_pricing_section" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-12">
        <div className="text-center space-y-2 sm:space-y-4 max-w-2xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="section-label">মেম্বারশিপ প্ল্যান</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/25">
              🔥 প্রথম ৫০০ জনের আর্লি-বার্ড অফার
            </span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-secondary dark:text-white mt-2">
            আপনার প্রয়োজন অনুযায়ী প্ল্যান বেছে নিন
          </h2>
          <p className="text-xs sm:text-base text-muted-foreground">
            ফ্রি কার্ড আজীবন বিনামূল্যে এবং প্রিমিয়াম কার্ডে পরিবার ও যে কোনো আত্মীয়ের সর্বোচ্চ ছাড় মাত্র ৳৫০০/বছর (কোনো অটো-চার্জ নেই)।
          </p>
        </div>

        {/* Unified High-Converting Membership Plan Cards (Free vs. Premium VIP) */}
        <MembershipPlanCards />

        <div className="text-center pt-2">
          <Link
            prefetch={false}
            href="/membership"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "border-emerald-600/40 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 rounded-xl font-semibold"
            )}
          >
            <span>সকল সুবিধা ও বিস্তারিত তুলনা দেখুন</span>
            <ArrowRight className="h-4 w-4 ml-1.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
