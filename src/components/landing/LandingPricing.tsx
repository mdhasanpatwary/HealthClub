import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MembershipPlanCards } from "@/components/membership/MembershipPlanCards";

export function LandingPricing() {
  return (
    <section className="content-auto py-10 sm:py-20 lg:py-28 bg-muted/40 dark:bg-slate-950/60 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-12">
        <div className="text-center space-y-2 sm:space-y-4 max-w-2xl mx-auto">
          <span className="section-label">মেম্বারশিপ প্ল্যান</span>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-secondary dark:text-white mt-2">
            আপনার প্রয়োজন অনুযায়ী প্ল্যান বেছে নিন
          </h2>
          <p className="text-xs sm:text-base text-muted-foreground">
            ফ্রি মেম্বারশিপে ১০-২৫% ছাড় এবং প্রিমিয়াম মেম্বারশিপে ১৫-৩০% ছাড় ও প্রায়োরিটি সুবিধা।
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
