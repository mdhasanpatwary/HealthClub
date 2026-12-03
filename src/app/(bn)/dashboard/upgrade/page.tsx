"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Crown,
  CheckCircle2,
  Copy,
  Check,
  Smartphone,
  ArrowLeft,
  Heart,
  User,
  ShieldCheck,
  Sparkles,
  Clock,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardTitle, CardDescription, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getMemberByIdAction } from "@/app/actions/memberActions";
import { requestTierUpgradeAction } from "@/app/actions/memberPaymentActions";
import { getPublicPaymentSettingsAction } from "@/app/actions/systemSettingsActions";
import type { PublicPaymentSettings } from "@/app/actions/systemSettingsActions";
import { authStore } from "@/services/authStore";
import { Member } from "@/services/db";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { trackEvent } from "@/lib/analytics";
import { cn, toBanglaNums } from "@/lib/utils";

export default function UpgradePage() {
  const router = useRouter();
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [senderNumber, setSenderNumber] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [profession, setProfession] = useState("");
  const [paymentSettings, setPaymentSettings] = useState<PublicPaymentSettings | null>(null);

  const bkashNumber = paymentSettings?.bkashPersonal || "01886763849";
  const upgradeFeeNum = parseInt(paymentSettings?.premiumFee || "500", 10);
  const upgradeFeeBn = toBanglaNums(upgradeFeeNum);

  useEffect(() => {
    let isMounted = true;

    Promise.resolve().then(async () => {
      try {
        const settings = await getPublicPaymentSettingsAction();
        if (isMounted && settings) {
          setPaymentSettings(settings);
        }
      } catch {
        // Fallback default
      }

      const currentUser = authStore.getCurrentUser();
      if (!currentUser) {
        router.push("/login");
        return;
      }

      setMember(currentUser);
      setProfession(currentUser.profession || "");

      try {
        const freshUser = await getMemberByIdAction(currentUser.id);
        if (!isMounted) return;

        if (typeof navigator !== "undefined" && navigator.onLine && !freshUser) {
          await authStore.logout();
          toast.error("আপনার অ্যাকাউন্টটি সক্রিয় নেই অথবা মুছে ফেলা হয়েছে।");
          router.replace("/login");
          return;
        }

        const activeUser = freshUser || currentUser;
        setMember(activeUser);
        setProfession(activeUser.profession || "");
      } catch {
        // Fallback to cached state
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    });

    return () => {
      isMounted = false;
    };
  }, [router]);

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(bkashNumber);
    setCopied(true);
    toast.success("বিকাশ নম্বরটি কপি করা হয়েছে!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUpgradeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!senderNumber || !transactionId) {
      toast.error("অনুগ্রহ করে বিকাশ নম্বর ও ট্রানজেকশন আইডি দিন।");
      return;
    }

    const cleanSender = senderNumber.trim();
    const bdPhoneRegex = /^(01)[3-9]\d{8}$/;
    if (!bdPhoneRegex.test(cleanSender)) {
      toast.error("সঠিক ১১ সংখ্যার বাংলাদেশী বিকাশ নম্বর দিন (যেমন: 018XXXXXXXX)।");
      return;
    }

    const cleanTxnId = transactionId.trim().toUpperCase();
    if (cleanTxnId.length < 6 || cleanTxnId.length > 20) {
      toast.error("সঠিক ট্রানজেকশন আইডি দিন (সাধারণত ৮ থেকে ১২ অক্ষরের হয়)।");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await requestTierUpgradeAction(cleanSender, cleanTxnId, profession || undefined);
      if (res.success) {
        setPaymentSuccess(true);
        trackEvent("membership_funnel", {
          step: "upgrade_submit",
          tier: member?.tier,
        });
        if (member) {
          const updatedUser = {
            ...member,
            renewalStatus: "pending",
            renewalBkashSender: cleanSender,
            renewalBkashTxnId: cleanTxnId,
            profession: profession || member.profession,
          };
          authStore.setCurrentUser(updatedUser);
        }
        toast.success(res.message);
        setTimeout(() => {
          router.push("/dashboard");
        }, 3000);
      } else {
        toast.error(res.message || "আপগ্রেড অনুরোধ পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading || !member) {
    return (
      <div className="bg-muted/30 min-h-[85vh] py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl space-y-5">
          <Skeleton className="h-4 w-32" />
          <Card className="border border-border shadow-xl bg-background/80 backdrop-blur rounded-3xl animate-pulse">
            <CardHeader className="text-center space-y-3 pb-6 border-b border-border/60">
              <Skeleton className="h-8 w-32 mx-auto rounded-lg" />
              <Skeleton className="h-6 w-48 mx-auto" />
              <Skeleton className="h-4 w-64 mx-auto" />
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <Skeleton className="h-28 w-full rounded-2xl" />
              <Skeleton className="h-24 w-full rounded-2xl" />
              <Skeleton className="h-11 w-full rounded-xl" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Already Premium Member Guard
  if (member.tier?.toLowerCase() === "premium" && member.status === "active") {
    return (
      <div className="bg-muted/30 min-h-[85vh] py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <Link
            prefetch={false}
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary mb-5 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            ড্যাশবোর্ডে ফিরে যান
          </Link>
          <Card className="border-border shadow-xl bg-background/80 backdrop-blur rounded-3xl text-center p-8 space-y-4">
            <div className="h-16 w-16 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mx-auto border border-amber-500/20">
              <Crown className="h-9 w-9" />
            </div>
            <CardTitle className="font-heading text-xl font-bold text-secondary dark:text-white">
              আপনি ইতিমধ্যে প্রিমিয়াম মেম্বার!
            </CardTitle>
            <CardDescription className="max-w-md mx-auto leading-relaxed">
              আপনার অ্যাকাউন্টে হেলথ ক্লাব প্রিমিয়াম ভিআইপি সুবিধা সক্রিয় রয়েছে। মেম্বারশিপের মেয়াদ বাড়াতে ড্যাশবোর্ড থেকে নবায়ন করতে পারেন।
            </CardDescription>
            <div className="pt-2">
              <Link
                prefetch={false}
                href="/dashboard"
                className={cn(buttonVariants({ size: "default" }), "cursor-pointer")}
              >
                ড্যাশবোর্ডে যান
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Pending Review Banner Guard
  if (member.renewalStatus === "pending") {
    return (
      <div className="bg-muted/30 min-h-[85vh] py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-xl">
          <Link
            prefetch={false}
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary mb-5 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            ড্যাশবোর্ডে ফিরে যান
          </Link>
          <Card className="border-blue-500/30 bg-blue-500/5 shadow-xl rounded-3xl text-center p-8 space-y-4">
            <div className="h-16 w-16 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto border border-blue-500/30">
              <Clock className="h-9 w-9 animate-pulse" />
            </div>
            <CardTitle className="font-heading text-xl font-bold text-secondary dark:text-white">
              আপগ্রেড আবেদন পর্যালোচনায় রয়েছে
            </CardTitle>
            <CardDescription className="max-w-md mx-auto leading-relaxed">
              আপনার প্রিমিয়াম মেম্বারশিপ আপগ্রেড ও বিকাশ পেমেন্ট তথ্য ইতিমধ্যে জমা পড়েছে। সাধারণত ২৪ ঘণ্টার মধ্যে এডমিন তথ্য যাচাই করে আপনার কার্ডটি প্রিমিয়ামে রূপান্তর করে দেবে।
            </CardDescription>
            {member.renewalBkashTxnId && (
              <p className="text-xs font-mono font-semibold text-primary bg-primary/10 py-1.5 px-3 rounded-full inline-block">
                TrxID: {member.renewalBkashTxnId}
              </p>
            )}
            <div className="pt-3">
              <Link
                prefetch={false}
                href="/dashboard"
                className={cn(buttonVariants({ size: "default" }), "cursor-pointer")}
              >
                ড্যাশবোর্ডে ফিরে যান
              </Link>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-muted/30 min-h-[85vh] py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl">
        <Link
          prefetch={false}
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary mb-5 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          ড্যাশবোর্ডে ফিরে যান
        </Link>

        <Card className="border border-border shadow-xl bg-background/80 backdrop-blur rounded-3xl overflow-hidden">
          <CardHeader className="text-center space-y-2 pb-6 border-b border-border/60 bg-gradient-to-b from-amber-500/10 to-transparent">
            <div className="flex items-center justify-center space-x-2 text-primary mx-auto">
              <Heart className="h-7 w-7 fill-primary" />
              <span className="font-heading text-2xl font-bold text-secondary dark:text-white">
                হেলথ <span className="text-primary">ক্লাব</span>
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 bg-amber-500/15 text-amber-700 dark:text-amber-400 font-extrabold text-[11px] uppercase tracking-wider px-3 py-1 rounded-full mx-auto">
              <Crown className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              ভিআইপি মেম্বারশিপ আপগ্রেড
            </div>
            <CardTitle className="font-heading text-xl font-bold text-secondary dark:text-white">
              প্রিমিয়াম মেম্বারশিপে আপগ্রেড করুন
            </CardTitle>
            <CardDescription className="flex items-center justify-center gap-1.5 flex-wrap">
              <span>সীমিত আর্লি-বার্ড অফারে মাত্র ৳{upgradeFeeBn}/বছর</span>
              <span className="line-through text-slate-400">৳৫,০০০</span>
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-6 space-y-6">
            {paymentSuccess ? (
              <div className="text-center py-8 space-y-4 animate-in fade-in duration-300">
                <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="font-heading text-lg font-bold text-secondary dark:text-white">
                  আপগ্রেড অনুরোধ সম্পন্ন হয়েছে!
                </h3>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                  আপনার আপগ্রেড আবেদন ও ট্রানজেকশন সফলভাবে জমা দেওয়া হয়েছে। এডমিন যাচাই করে আপনার কার্ডটি প্রিমিয়ামে রূপান্তর করে দেবে।
                </p>
                <p className="text-xs text-primary font-semibold">ড্যাশবোর্ডে রিডাইরেক্ট করা হচ্ছে...</p>
              </div>
            ) : (
              <>
                {/* Early-Bird Urgency Disclaimer Notice */}
                <div className="rounded-2xl border-2 border-amber-500/40 bg-amber-500/10 p-3.5 text-xs space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5 text-[11px] uppercase tracking-wider">
                      <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping" />
                      সীমিত সময়ের আর্লি-বার্ড অফার!
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-900 dark:text-amber-200 font-bold">
                      রেগুলার ৳৫,০০০
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-amber-950/90 dark:text-amber-200/90">
                    খুব শীঘ্রই প্রিমিয়াম মেম্বারশিপ ফি বৃদ্ধি পেয়ে <strong>৳৫,০০০</strong> নির্ধারণ করা হবে। প্রাথমিক কোটার সুবিধা থাকতে এখনই মাত্র <strong>৳{upgradeFeeBn}</strong>-তে আপনার আপগ্রেড আবেদন সম্পন্ন করুন।
                  </p>
                </div>

                {/* Premium Benefits Highlights */}
                <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 sm:p-5 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    প্রিমিয়াম মেম্বারদের বিশেষ সুবিধাসমূহ
                  </h4>
                  <ul className="text-xs sm:text-sm text-secondary/90 dark:text-slate-200 space-y-2">
                    {[
                      "পার্টনার হাসপাতাল, ল্যাব টেস্ট ও অপারেশনে সর্বোচ্চ ১৫-৩০% নিশ্চিত ছাড়",
                      "ফেনীর বিশেষজ্ঞ ডাক্তার চেম্বার ও সিরিয়ালে শীর্ষ প্রায়োরিটি",
                      "১টি প্রিমিয়াম কার্ডে পুরো পরিবারের সকল সদস্য কভার্ড",
                      "জরুরি প্রয়োজনে ডেডিকেটেড ফোন ও হোয়াটসঅ্যাপ হেল্পডেস্ক",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* bKash Instructions Box */}
                <div className="bg-[#e2125d]/5 rounded-2xl p-5 border border-[#e2125d]/10 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 bg-[#e2125d] text-white rounded-lg flex items-center justify-center font-bold shadow-md">
                      bKash
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#e2125d]">বিকাশ সেন্ড মানি করুন (Send Money)</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        নিচের ব্যক্তিগত নম্বরে ৳{upgradeFeeBn} সেন্ড মানি করুন।
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-white dark:bg-slate-900 border border-border/80 rounded-xl p-3.5 shadow-inner">
                    <div className="space-y-0.5">
                      <p className="text-[10px] text-slate-400 tracking-wider font-mono">BKASH PERSONAL NUMBER</p>
                      <p className="text-sm font-extrabold text-secondary dark:text-white font-mono">{bkashNumber}</p>
                    </div>
                    <Button
                      type="button"
                      onClick={handleCopyNumber}
                      variant="ghost"
                      size="sm"
                      aria-label="Copy bKash personal number"
                      className="hover:bg-slate-100 dark:hover:bg-slate-800 text-xs cursor-pointer"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? "কপি হয়েছে" : "কপি করুন"}
                    </Button>
                  </div>

                  <div className="text-xs text-muted-foreground space-y-1.5 pl-1.5 border-l-2 border-[#e2125d]/20">
                    <p>১. বিকাশ অ্যাপে ঢুকে <strong>Send Money</strong> অপশনে যান।</p>
                    <p>২. উপরে দেওয়া বিকাশ নম্বরে <strong>৳{upgradeFeeBn}</strong> পাঠান।</p>
                    <p>৩. পেমেন্ট সম্পন্ন হলে প্রাপ্ত <strong>Transaction ID</strong> নিচের বক্সে দিন।</p>
                  </div>
                </div>

                {/* Form inputs */}
                <form onSubmit={handleUpgradeSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="upgrade-sender"
                      className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer"
                    >
                      <Smartphone className="h-3.5 w-3.5 text-primary" />
                      যে বিকাশ নম্বর থেকে টাকা পাঠিয়েছেন *
                    </label>
                    <Input
                      id="upgrade-sender"
                      type="text"
                      required
                      value={senderNumber}
                      onChange={(e) => setSenderNumber(e.target.value)}
                      placeholder="যেমন: 018XXXXXXXX"
                      className="h-11 border-border bg-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="upgrade-txn"
                      className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                      বিকাশ ট্রানজেকশন আইডি (TrxID) *
                    </label>
                    <Input
                      id="upgrade-txn"
                      type="text"
                      required
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      placeholder="যেমন: BGA678UHG"
                      className="h-11 border-border bg-background font-mono uppercase"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="upgrade-profession"
                      className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer"
                    >
                      <User className="h-3.5 w-3.5 text-primary" />
                      পেশা/কর্মক্ষেত্র (ঐচ্ছিক)
                    </label>
                    <Input
                      id="upgrade-profession"
                      type="text"
                      value={profession}
                      onChange={(e) => setProfession(e.target.value)}
                      placeholder="যেমন: চাকুরিজীবী, ব্যবসায়ী, শিক্ষক ইত্যাদি"
                      className="h-11 border-border bg-background"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/95 text-white font-bold active:scale-[0.99] cursor-pointer shadow-md py-6"
                  >
                    <Crown className="h-4 w-4 mr-2" />
                    {isSubmitting ? "অনুরোধ জমা দেওয়া হচ্ছে..." : `প্রিমিয়াম আপগ্রেড অনুরোধ পাঠান (৳${upgradeFeeBn})`}
                  </Button>
                </form>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
