"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Smartphone, User, ArrowLeft, Crown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { submitBkashPaymentAction, getMemberForPaymentAction, switchToFreeCardAction } from "@/app/actions/memberPaymentActions";
import { getPublicPaymentSettingsAction } from "@/app/actions/systemSettingsActions";
import type { PublicPaymentSettings } from "@/app/actions/systemSettingsActions";
import { Member } from "@/services/db";
import { Skeleton } from "@/components/ui/skeleton";
import { safeStorage } from "@/lib/safeStorage";
import { authStore } from "@/services/authStore";
import type { MemberBkashPaymentInput } from "@/lib/validations/member";
import { toast } from "sonner";
import { trackEvent } from "@/lib/analytics";
import { toBanglaNums } from "@/lib/utils";
import { PaymentInstructions } from "./components/PaymentInstructions";
import { BkashPaymentCard } from "./components/BkashPaymentCard";

function PaymentForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramMemberId = searchParams.get("memberId") || "";

  const [member, setMember] = useState<Partial<Member> | null>(null);
  const [loading, setLoading] = useState(true);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [isSwitchingFree, setIsSwitchingFree] = useState(false);
  const trackedCheckoutRef = useRef(false);

  // Dynamic payment settings from Admin
  const [paymentSettings, setPaymentSettings] = useState<PublicPaymentSettings>({
    bkashPersonal: "01886763849",
    bkashMerchant: "01886763849",
    premiumFee: "500",
    foundingFee: "0",
    paymentInstructions: "",
  });

  useEffect(() => {
    let isMounted = true;

    Promise.resolve().then(async () => {
      if (!isMounted) return;

      // 1. Fetch dynamic settings
      try {
        const settings = await getPublicPaymentSettingsAction();
        if (isMounted && settings) {
          setPaymentSettings(settings);
        }
      } catch {
        // Fallback defaults remain
      }

      // 2. Resolve member ID (URL query param or local session)
      const cachedUser = safeStorage.getItem<Member | null>("hc_current_user", null);
      const targetMemberId = paramMemberId || cachedUser?.id || "";

      try {
        const m = await getMemberForPaymentAction(targetMemberId || undefined);
        if (!isMounted) return;
        if (m) {
          setMember(m as Partial<Member>);
          if (!trackedCheckoutRef.current) {
            trackedCheckoutRef.current = true;
            trackEvent("begin_checkout", {
              tier: (m as Partial<Member>).tier || "premium",
              value: 500,
              currency: "BDT",
              source: "payment_page",
            });
          }
        } else if (cachedUser && (cachedUser.id === targetMemberId || !targetMemberId)) {
          setMember(cachedUser);
          if (!trackedCheckoutRef.current) {
            trackedCheckoutRef.current = true;
            trackEvent("begin_checkout", {
              tier: cachedUser.tier || "premium",
              value: 500,
              currency: "BDT",
              source: "payment_page",
            });
          }
        } else {
          toast.error("পেমেন্ট করতে অনুগ্রহ করে লগইন করুন অথবা পুনরায় নিবন্ধন করুন।");
          router.replace("/login");
        }
      } catch {
        if (isMounted) {
          if (cachedUser && (cachedUser.id === targetMemberId || !targetMemberId)) {
            setMember(cachedUser);
          } else {
            toast.error("সার্ভারে সমস্যা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন।");
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    });

    return () => {
      isMounted = false;
    };
  }, [paramMemberId, router]);

  const onSubmitPayment = async (data: MemberBkashPaymentInput) => {
    if (!member?.id) {
      toast.error("মেম্বার তথ্য পাওয়া যায়নি। অনুগ্রহ করে আবার নিবন্ধন করুন।");
      return;
    }

    const cleanSender = data.senderNumber.trim();
    const cleanTxnId = data.transactionId.trim().toUpperCase();

    try {
      const res = await submitBkashPaymentAction(member.id, cleanSender, cleanTxnId);

      if (res.success) {
        setPaymentSuccess(true);
        trackEvent("membership_funnel", {
          step: "payment_submit",
          tier: member.tier || "premium",
        });

        // Sync local storage user state
        const updatedUser = {
          ...member,
          status: "pending_approval" as const,
          bkashSender: cleanSender,
          bkashTxnId: cleanTxnId,
        };
        authStore.setCurrentUser(updatedUser as Member);

        toast.success("পেমেন্ট তথ্য সফলভাবে জমা হয়েছে!");
        setTimeout(() => {
          router.push("/dashboard");
        }, 1500);
      } else {
        trackEvent("form_error", {
          form_name: "member_payment",
          error_message: res.error || "পেমেন্ট তথ্য ভেরিফিকেশন ব্যর্থ",
        });
        toast.error(res.error || "সার্ভারে সমস্যা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন।");
      }
    } catch {
      trackEvent("form_error", {
        form_name: "member_payment",
        error_message: "সার্ভারে সমস্যা হয়েছে",
      });
      toast.error("সার্ভারে সমস্যা হয়েছে, কিছুক্ষণ পর আবার চেষ্টা করুন।");
    }
  };

  const handleSwitchToFree = async () => {
    setIsSwitchingFree(true);
    try {
      const res = await switchToFreeCardAction(paramMemberId || member?.id);
      if (res.success) {
        toast.success(res.message || "আপনার আজীবন ফ্রি মেম্বারশিপ কার্ড সফলভাবে সক্রিয় হয়েছে!");
        const current = authStore.getCurrentUser();
        if (current) {
          authStore.setCurrentUser({
            ...current,
            tier: "free",
            status: "active",
          });
        }
        router.replace("/dashboard");
      } else {
        toast.error(res.message || "ফ্রি কার্ড সক্রিয় করতে সমস্যা হয়েছে।");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } finally {
      setIsSwitchingFree(false);
    }
  };

  if (loading) {
    return <PaymentCardSkeleton />;
  }

  if (!member) {
    return (
      <Card className="w-full max-w-md border border-border shadow-xl text-center p-6 bg-background">
        <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
        <CardTitle className="mt-4 text-secondary dark:text-white">মেম্বার তথ্য পাওয়া যায়নি</CardTitle>
        <CardDescription className="mt-2">মেম্বার তথ্য পাওয়া যায়নি। অনুগ্রহ করে আবার নিবন্ধন করুন।</CardDescription>
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            prefetch={false}
            href="/register"
            className={buttonVariants({
              variant: "outline",
              className: "w-full sm:w-auto",
            })}
          >
            আবার নিবন্ধন করুন
          </Link>
          <Link
            prefetch={false}
            href="/login"
            className={buttonVariants({
              className: "w-full sm:w-auto",
            })}
          >
            লগইন করুন
          </Link>
        </div>
      </Card>
    );
  }

  const standardFee = Number(paymentSettings.premiumFee || "500");
  const discountAmount = member.discountAmount || 0;
  const netFee = Math.max(0, standardFee - discountAmount);
  const feeAmount = String(netFee);
  const displayFee = `৳${toBanglaNums(netFee)}`;

  return (
    <div className="w-full max-w-md space-y-4">
      {/* Back button */}
      <div className="flex items-center justify-between px-1">
        <Link
          prefetch={false}
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>ড্যাশবোর্ডে ফিরে যান</span>
        </Link>
        {member.id && (
          <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
            {member.id}
          </span>
        )}
      </div>

      <Card className="w-full border border-border shadow-xl bg-background/80 backdrop-blur overflow-hidden">
        {/* bKash Themed Header */}
        <div className="bg-[#e2125d] text-white p-6 text-center space-y-2 relative">
          <div className="absolute top-3 left-3 bg-white/10 px-2.5 py-0.5 rounded-full text-[10px] uppercase font-mono tracking-wider font-bold">
            Offline bKash
          </div>
          <Smartphone className="h-10 w-10 mx-auto animate-pulse" />
          <h1 className="font-heading text-xl font-bold">বিকাশ পেমেন্ট কনফার্মেশন</h1>
          <p className="text-xs text-pink-100">নির্ধারিত ফি পাঠিয়ে ট্রানজেকশন আইডি প্রদান করুন</p>
        </div>

        <CardContent className="p-6 space-y-6">
          {paymentSuccess ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto animate-bounce" />
              <h3 className="font-heading text-lg font-bold text-secondary dark:text-white">
                পেমেন্ট তথ্য সফলভাবে জমা হয়েছে!
              </h3>
              <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
                আপনার বিকাশ পেমেন্ট তথ্য সফলভাবে গ্রহণ করা হয়েছে। অ্যাডমিন ভেরিফিকেশনের (১৫–৩০ মিনিট) মধ্যে প্রিমিয়াম কার্ড সক্রিয় হবে।
              </p>
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-800 dark:text-amber-300 font-medium">
                ⏳ ভেরিফিকেশন চলাকালীন আপনার ড্যাশবোর্ডে অস্থায়ী কার্ড দৃশ্যমান থাকবে।
              </div>
              <p className="text-xs text-primary font-semibold">ড্যাশবোর্ডে নিয়ে যাওয়া হচ্ছে...</p>
            </div>
          ) : (
            <>
              {/* Member Brief Info Card */}
              {member.name && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border text-xs">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                      <User className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="font-bold text-secondary dark:text-white">{member.name}</p>
                      <p className="text-[11px] text-muted-foreground">{member.phone}</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold text-[10px] uppercase tracking-wider">
                    {member.tier || "Premium"}
                  </span>
                </div>
              )}

              {/* Premium Value & Safety Banner */}
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1.5 shadow-xs">
                <div className="flex items-center justify-between font-bold text-amber-900 dark:text-amber-300 text-xs">
                  <span className="flex items-center gap-1.5">
                    <Crown className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    প্রিমিয়াম ভিআইপি সুবিধা: বাৎসরিক {displayFee}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                    পরিবার ও আত্মীয় কভার্ড
                  </span>
                </div>
                <p className="text-[11px] text-amber-950/90 dark:text-amber-200/90 leading-relaxed">
                  ✓ ১টি কার্ডেই নিজের পরিবার ও যে কোনো আত্মীয়-স্বজনের চিকিৎসা বিলে সর্বোচ্চ ১৫-৩০% ছাড়। কোনো অটো-রিনিউয়াল নেই — ১ বছর পর রিনিউ না করলেও কার্ডটি আজীবন ফ্রিতে সচল থাকবে।
                </p>
              </div>

              {/* Discount Breakdown Card */}
              {discountAmount > 0 && (
                <div className="p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs space-y-1.5 shadow-xs">
                  <div className="flex items-center justify-between font-semibold text-emerald-800 dark:text-emerald-200">
                    <span>স্পেশাল ডিসকাউন্ট প্রযোজ্য</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-muted-foreground pt-1 border-t border-emerald-200/60 dark:border-emerald-800/40">
                    <span>নির্ধারিত বার্ষিক ফি: ৳{toBanglaNums(standardFee)}</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                      ছাড়: -৳{toBanglaNums(discountAmount)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-bold text-secondary dark:text-white pt-1">
                    <span>সর্বমোট প্রদেয় ফি:</span>
                    <span className="text-emerald-700 dark:text-emerald-300 font-extrabold text-sm font-mono">
                      {displayFee}
                    </span>
                  </div>
                </div>
              )}

              {/* Instructions and Form Subcomponents */}
              <div className="space-y-4">
                <PaymentInstructions
                  paymentSettings={paymentSettings}
                  feeAmount={feeAmount}
                  displayFee={displayFee}
                />

                <BkashPaymentCard
                  defaultSenderNumber={member.bkashSender}
                  defaultTransactionId={member.bkashTxnId}
                  onSubmit={onSubmitPayment}
                  onSwitchToFree={handleSwitchToFree}
                  isSwitchingFree={isSwitchingFree}
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function PaymentCardSkeleton() {
  return (
    <Card className="w-full max-w-md border border-border shadow-xl bg-background/80 backdrop-blur overflow-hidden rounded-3xl p-6 space-y-6 animate-pulse">
      <Skeleton className="h-16 w-16 rounded-full mx-auto" />
      <Skeleton className="h-6 w-48 mx-auto" />
      <Skeleton className="h-24 w-full rounded-2xl" />
      <Skeleton className="h-10 w-full rounded-xl" />
      <Skeleton className="h-10 w-full rounded-xl" />
      <Skeleton className="h-12 w-full rounded-xl mt-4" />
    </Card>
  );
}

export default function PaymentPage() {
  return (
    <div className="bg-muted/30 min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Suspense fallback={<PaymentCardSkeleton />}>
        <PaymentForm />
      </Suspense>
    </div>
  );
}
