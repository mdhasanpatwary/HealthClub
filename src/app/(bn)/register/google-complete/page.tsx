"use client";

import { Suspense, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Heart,
  Phone,
  User,
  MapPin,
  Calendar,
  Briefcase,
  ArrowRight,
  Check,
  Crown,
  CheckCircle2,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import {
  getPendingGoogleUserAction,
  completeGoogleRegistrationAction,
} from "@/app/actions/googleAuthActions";
import { authStore } from "@/services/authStore";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { trackEvent } from "@/lib/analytics";
import type { PendingGoogleUser } from "@/lib/googleAuth";

const completeSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+8801|8801|01)[3-9]\d{8}$/, "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 018XXXXXXXX)"),
  tier: z.enum(["free", "premium"]),
  address: z.string().max(250).optional(),
  birthDate: z.string().optional(),
  profession: z.string().max(100).optional(),
});

type CompleteFormValues = z.infer<typeof completeSchema>;

function GoogleCompleteForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const isPremiumParam = planParam === "premium";

  const [googleUser, setGoogleUser] = useState<PendingGoogleUser | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [showOptionalFields, setShowOptionalFields] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CompleteFormValues>({
    resolver: zodResolver(completeSchema),
    defaultValues: {
      phone: "",
      tier: isPremiumParam ? "premium" : "free",
      address: "",
      birthDate: "",
      profession: "",
    },
  });

  const selectedTier = useWatch({ control, name: "tier" });

  useEffect(() => {
    let isMounted = true;
    getPendingGoogleUserAction().then((res) => {
      if (!isMounted) return;
      setLoadingUser(false);
      if (res.success && res.user) {
        setGoogleUser(res.user);
        if (res.user.plan === "premium" || isPremiumParam) {
          setValue("tier", "premium");
        }
      } else {
        setSessionExpired(true);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [isPremiumParam, setValue]);

  const onSubmit = async (data: CompleteFormValues) => {
    try {
      const res = await completeGoogleRegistrationAction({
        phone: data.phone,
        tier: data.tier,
        address: data.address,
        birthDate: data.birthDate,
        profession: data.profession,
      });

      if (!res.success || !res.member) {
        const errMsg = res.error || "রেজিস্ট্রেশন সম্পন্ন করা সম্ভব হয়নি। আবার চেষ্টা করুন।";
        trackEvent("form_error", { form_name: "google_complete", error_message: errMsg });
        toast.error(errMsg);
        return;
      }

      authStore.setCurrentUser(res.member);
      trackEvent("sign_up", { method: "google", tier: data.tier, source: "google_oauth" });
      trackEvent("membership_funnel", { step: "register_submit", tier: data.tier, source: "google_oauth" });

      if (res.member.tier === "premium" && res.member.status !== "active") {
        toast.success("অ্যাকাউন্ট তৈরি হয়েছে! মেম্বারশিপ সক্রিয় করতে পেমেন্ট সম্পন্ন করুন।");
        router.push(`/register/payment?memberId=${res.member.id}`);
      } else {
        toast.success("অভিনন্দন! আপনার ডিজিটাল মেম্বারশিপ কার্ড সফলভাবে সক্রিয় হয়েছে।");
        router.replace("/dashboard");
      }
    } catch {
      trackEvent("form_error", { form_name: "google_complete", error_message: "server_error" });
      toast.error("সার্ভার ত্রুটি। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।");
    }
  };

  if (loadingUser) {
    return (
      <div className="p-8 sm:p-12 text-center space-y-4">
        <div className="h-10 w-10 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-muted-foreground">গুগল প্রোফাইল যাচাই করা হচ্ছে...</p>
      </div>
    );
  }

  if (sessionExpired || !googleUser) {
    return (
      <div className="p-8 sm:p-10 text-center space-y-5">
        <div className="h-14 w-14 rounded-full bg-amber-100 dark:bg-amber-950/40 text-amber-600 flex items-center justify-center mx-auto">
          <ShieldCheck className="h-7 w-7" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-lg font-bold text-secondary dark:text-white">গুগল সেশনের মেয়াদ শেষ হয়েছে</h2>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            নিরাপত্তার স্বার্থে ১৫ মিনিট পর সেশনটি বাতিল করা হয়েছে। অনুগ্রহ করে আবার গুগল দিয়ে প্রবেশ করুন।
          </p>
        </div>
        <div className="pt-2">
          <Link
            prefetch={false}
            href="/api/auth/google?from=register"
            className={buttonVariants({ size: "lg", className: "w-full font-bold" })}
          >
            পুনরায় Google দিয়ে সাইন-ইন করুন
            <ArrowRight className="h-4 w-4 ml-1.5" />
          </Link>
        </div>
      </div>
    );
  }

  const isPremiumSelected = selectedTier === "premium";

  return (
    <div className="p-6 sm:p-10 space-y-6">
      {/* Logo & Headline */}
      <div className="text-center space-y-2">
        <Link prefetch={false} href="/" className="inline-flex items-center justify-center space-x-2 group">
          <Heart className="h-7 w-7 fill-primary text-primary transition-transform duration-300 group-hover:scale-110" />
          <span className="font-heading text-2xl font-bold text-secondary dark:text-white">
            হেলথ <span className="gradient-text">ক্লাব</span>
          </span>
        </Link>
        <h1 className="font-heading text-xl font-bold text-secondary dark:text-white">
          প্রোফাইল নিশ্চিত করুন
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          আপনার গুগল অ্যাকাউন্ট সফলভাবে ভেরিফাই হয়েছে। মেম্বারশিপ কার্ড অ্যাক্টিভ করতে মোবাইল নম্বরটি দিন।
        </p>
      </div>

      {/* Google User Profile Pill */}
      <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
        {googleUser.picture ? (
          <Image
            src={googleUser.picture}
            alt={googleUser.name || "Google Avatar"}
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover border border-emerald-500/30 shrink-0"
          />
        ) : (
          <div className="h-11 w-11 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-base shrink-0">
            {googleUser.name ? googleUser.name.charAt(0).toUpperCase() : <User className="h-5 w-5" />}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-bold text-secondary dark:text-white truncate">
              {googleUser.name || "মেম্বার"}
            </p>
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          </div>
          <p className="text-xs text-muted-foreground truncate">{googleUser.email}</p>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 shrink-0">
          Google Verified
        </span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Tier Selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-secondary dark:text-white">মেম্বারশিপ প্ল্যান</label>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setValue("tier", "free")}
              className={`p-3 rounded-xl border text-left transition-all ${
                !isPremiumSelected
                  ? "border-primary bg-primary/10 shadow-xs"
                  : "border-border/70 hover:border-border bg-card/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-secondary dark:text-white">ফ্রি কার্ড</span>
                {!isPremiumSelected && <Check className="h-3.5 w-3.5 text-primary" />}
              </div>
              <p className="text-[11px] text-primary font-semibold mt-0.5">৳০ আজীবন ফ্রি</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">১০-২৫% মেম্বার ছাড়</p>
            </button>

            <button
              type="button"
              onClick={() => setValue("tier", "premium")}
              className={`p-3 rounded-xl border text-left transition-all ${
                isPremiumSelected
                  ? "border-amber-500 bg-amber-500/10 shadow-xs"
                  : "border-border/70 hover:border-border bg-card/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-secondary dark:text-white">প্রিমিয়াম</span>
                {isPremiumSelected && <Crown className="h-3.5 w-3.5 text-amber-500" />}
              </div>
              <p className="text-[11px] text-amber-600 font-semibold mt-0.5">৳৫০০ / বছর</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">১৫-৩০% সর্বোচ্চ ছাড়</p>
            </button>
          </div>
        </div>

        {/* Mandatory Phone Input */}
        <div className="space-y-1.5">
          <label
            htmlFor="complete-phone"
            className="text-xs font-semibold text-secondary dark:text-white flex items-center justify-between cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-primary" />
              মোবাইল নম্বর <span className="text-destructive">*</span>
            </span>
            <span className="text-[10px] text-muted-foreground">সিরিয়াল ও ডিসকাউন্টের জন্য আবশ্যক</span>
          </label>
          <Input
            id="complete-phone"
            type="tel"
            autoFocus
            {...register("phone")}
            placeholder="01XXXXXXXXX"
            className="border-border/60 bg-background dark:bg-slate-800/60 rounded-xl h-11 focus:border-primary/40 text-sm"
          />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
        </div>

        {/* Collapsible Optional Information */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowOptionalFields(!showOptionalFields)}
            className="w-full flex items-center justify-between py-2 text-xs font-medium text-muted-foreground hover:text-secondary dark:hover:text-white transition-colors"
          >
            <span>অতিরিক্ত তথ্য (ঠিকানা, জন্ম তারিখ) — ঐচ্ছিক</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                showOptionalFields ? "rotate-180" : ""
              }`}
            />
          </button>

          {showOptionalFields && (
            <div className="space-y-3 pt-2 animate-in fade-in-50 duration-200">
              <div className="space-y-1">
                <label
                  htmlFor="complete-address"
                  className="text-[11px] font-semibold text-secondary dark:text-white flex items-center gap-1"
                >
                  <MapPin className="h-3 w-3 text-primary" />
                  বর্তমান ঠিকানা (উপজেলা/এলাকা)
                </label>
                <Input
                  id="complete-address"
                  type="text"
                  {...register("address")}
                  placeholder="যেমন: ট্রাঙ্ক রোড, ফেনী সদর"
                  className="h-9 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label
                    htmlFor="complete-birthdate"
                    className="text-[11px] font-semibold text-secondary dark:text-white flex items-center gap-1"
                  >
                    <Calendar className="h-3 w-3 text-primary" />
                    জন্ম তারিখ
                  </label>
                  <Input
                    id="complete-birthdate"
                    type="date"
                    {...register("birthDate")}
                    className="h-9 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="complete-profession"
                    className="text-[11px] font-semibold text-secondary dark:text-white flex items-center gap-1"
                  >
                    <Briefcase className="h-3 w-3 text-primary" />
                    পেশা
                  </label>
                  <Input
                    id="complete-profession"
                    type="text"
                    {...register("profession")}
                    placeholder="যেমন: ব্যবসায়ী / শিক্ষক"
                    className="h-9 text-xs"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          size="lg"
          className="w-full mt-2 font-bold"
        >
          {isSubmitting ? (
            <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
          ) : (
            <>
              রেজিস্ট্রেশন সম্পন্ন করুন
              <ArrowRight className="h-4 w-4 ml-1.5" />
            </>
          )}
        </Button>
      </form>
    </div>
  );
}

export default function GoogleCompletePage() {
  return (
    <div className="relative min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-primary-light/40 via-emerald-50/20 to-background dark:from-slate-950 dark:via-slate-900 dark:to-background">
      {/* Background orbs */}
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/8 dark:bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-emerald-200/40 dark:bg-emerald-900/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-lg bg-background/95 dark:bg-slate-900/95 backdrop-blur-xl border border-border/60 rounded-3xl shadow-2xl overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
        <Suspense fallback={<div className="h-96 w-full animate-pulse bg-card/40 rounded-3xl" />}>
          <GoogleCompleteForm />
        </Suspense>
      </div>
    </div>
  );
}
