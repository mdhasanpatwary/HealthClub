"use client";

import React from "react";
import Link from "next/link";
import { CreditCard, Download, Printer, Crown } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import MemberCard from "@/components/ui/MemberCard";
import { Member } from "@/services/db";
import { trackEvent } from "@/lib/analytics";

interface DashboardCardSectionProps {
  user: Member;
  cardRef: React.RefObject<HTMLDivElement | null>;
  handleDownloadCard: () => void;
}

export function DashboardCardSection({
  user,
  cardRef,
  handleDownloadCard,
}: DashboardCardSectionProps) {
  return (
    <div className="lg:col-span-5 space-y-4">
      <Card className="border-border/60 shadow-md overflow-hidden">
        <CardHeader className="border-b border-border/60 pb-4 bg-muted/30 dark:bg-slate-900/60">
          <CardTitle className="font-heading text-base font-bold text-secondary dark:text-white flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <CreditCard className="h-4 w-4 text-primary" />
            </div>
            আপনার ডিজিটাল মেম্বার কার্ড
          </CardTitle>
          <CardDescription>
            যেকোনো পার্টনার হাসপাতালে ডিসকাউন্ট পেতে এই কার্ডটি প্রদর্শন করুন।
          </CardDescription>
        </CardHeader>
        <CardContent className="p-3 sm:p-5">
          {user.status === "active" ? (
            <div className="space-y-4">
              <div className="w-full flex justify-center pb-1">
                <MemberCard ref={cardRef} member={user} priority={true} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Button
                  onClick={handleDownloadCard}
                  variant="outline"
                  className="w-full text-xs active:scale-[0.98] gap-1.5 cursor-pointer"
                >
                  <Download className="h-4 w-4 text-primary" />
                  ডাউনলোড (PNG)
                </Button>
                <Link
                  prefetch={false}
                  href="/dashboard/print"
                  target="_blank"
                  onClick={() =>
                    trackEvent("member_card_download", {
                      format: "print",
                      tier: user.tier || "free",
                    })
                  }
                  className={cn(
                    buttonVariants({ variant: "outline", size: "default" }),
                    "w-full text-xs active:scale-[0.98] gap-1.5 cursor-pointer"
                  )}
                >
                  <Printer className="h-4 w-4 text-primary" />
                  প্রিন্ট করুন
                </Link>
              </div>

              {/* Free Member Premium Upgrade Action */}
              {user.tier?.toLowerCase() !== "premium" && (
                user.renewalStatus === "pending" ? (
                  <div className="w-full text-center text-xs font-semibold py-2 px-3 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                    প্রিমিয়াম আপগ্রেড আবেদন পর্যালোচনায় রয়েছে
                  </div>
                ) : (
                  <Link
                    prefetch={false}
                    href="/dashboard/upgrade"
                    onClick={() =>
                      trackEvent("cta_click", {
                        cta_name: "dashboard_upgrade_click",
                        cta_location: "dashboard",
                        destination_url: "/dashboard/upgrade",
                      })
                    }
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "w-full text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border-amber-500/30 gap-1.5 cursor-pointer py-2"
                    )}
                  >
                    <Crown className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    প্রিমিয়াম ভিআইপিতে আপগ্রেড করুন (সীমিত অফারে মাত্র ৳৫০০)
                  </Link>
                )
              )}
            </div>
          ) : (user.status === "pending_payment" || user.status === "inactive") &&
            user.tier?.toLowerCase() === "premium" &&
            !user.bkashTxnId ? (
            <div className="relative w-full max-w-md mx-auto aspect-[1.586/1] rounded-2xl p-6 overflow-hidden border border-rose-500/20 bg-gradient-to-br from-slate-900 to-slate-950 flex flex-col justify-center items-center text-center space-y-3 shadow-lg">
              <div className="absolute inset-0 bg-background/50 backdrop-blur-[3px]" />
              <div className="z-10 bg-rose-500/10 p-2.5 rounded-full border border-rose-500/20">
                <CreditCard className="h-6 w-6 text-rose-500 animate-pulse" />
              </div>
              <h4 className="z-10 font-heading text-white font-bold text-sm">ফি পরিশোধ করুন</h4>
              <p className="z-10 text-[11px] text-slate-300 max-w-xs leading-relaxed">
                কার্ডটি সক্রিয় করতে এবং সুবিধা পেতে অনুগ্রহ করে ফি পরিশোধ করুন।
              </p>
              <Link
                prefetch={false}
                href={`/register/payment?memberId=${user.id}`}
                className={cn(
                  buttonVariants({ size: "xs" }),
                  "bg-[#e2125d] hover:bg-[#c20f4f] text-white shadow-md cursor-pointer z-10"
                )}
              >
                ফি পরিশোধ করুন
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative w-full flex justify-center pb-1">
                {/* Visual watermark indicating pending verification */}
                <div className="relative w-full">
                  <div className="opacity-75 blur-[0.3px]">
                    <MemberCard ref={cardRef} member={user} priority={true} />
                  </div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/40 backdrop-blur-[1.5px] rounded-2xl p-4 text-center z-10 pointer-events-none">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-slate-950 shadow-md uppercase tracking-wider mb-1">
                      পেমেন্ট ভেরিফিকেশন পেন্ডিং
                    </span>
                    <p className="text-[11px] text-white/90 max-w-xs leading-relaxed font-medium">
                      অ্যাডমিন অনুমোদন সম্পন্ন হলে কার্ডটি পূর্ণ সক্রিয় হবে (১৫–৩০ মিনিট)
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-center text-xs text-amber-800 dark:text-amber-300 font-medium">
                ⏳ আপনার পেমেন্ট তথ্য পর্যালোচনাধীন রয়েছে। সাধারণত ১৫ থেকে ৩০ মিনিটের মধ্যে অ্যাডমিন ভেরিফিকেশন সম্পন্ন হয়।
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
