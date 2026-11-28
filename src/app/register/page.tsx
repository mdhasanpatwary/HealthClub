"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Heart,
  User,
  Phone,
  Lock,
  MapPin,
  Calendar,
  Briefcase,
  ArrowRight,
  Sparkles,
  Crown,
} from "lucide-react";
import { addMemberAction } from "@/app/actions/memberActions";
import { getCurrentSessionMemberAction } from "@/app/actions/memberAuthActions";
import {
  memberRegistrationSchema,
  type MemberRegistrationInput,
} from "@/lib/validations/member";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { authStore } from "@/services/authStore";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import WhatsAppAssistanceCard from "@/components/common/WhatsAppAssistanceCard";
import { trackEvent } from "@/lib/analytics";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const isPremiumParam = planParam === "premium";

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<MemberRegistrationInput>({
    resolver: zodResolver(memberRegistrationSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      password: "",
      tier: isPremiumParam ? "premium" : "free",
      address: "",
      birthDate: "",
      profession: "",
      profilePictureUrl: "",
    },
  });

  const selectedTier = useWatch({ control, name: "tier" });
  const [isPhotoUploading, setIsPhotoUploading] = useState(false);
  const [showMoreDetails, setShowMoreDetails] = useState(false);

  useEffect(() => {
    const error = searchParams.get("error");
    if (error === "google_not_configured") {
      toast.warning("গুগল অথেনটিকেশন এখনও কনফিগার করা হয়নি। নিচের ফর্মটি পূরণ করে রেজিস্ট্রেশন করুন।");
    } else if (error === "google_cancelled") {
      toast.info("গুগল রেজিস্ট্রেশন বাতিল করা হয়েছে।");
    } else if (error === "state_mismatch" || error === "token_exchange_failed" || error === "user_info_failed") {
      toast.error("গুগল অথেনটিকেশনে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } else if (error === "email_not_verified") {
      toast.error("আপনার গুগল ইমেইলটি ভেরিফাইড নয়। অনুগ্রহ করে গুগলে ইমেইল ভেরিফাই করে আবার চেষ্টা করুন।");
    }

    const currentUser = authStore.getCurrentUser();
    if (currentUser) {
      // Avoid blindly trusting client localStorage in PWA. Verify live server session first
      // to eliminate ghost redirect bounce loops back to /login.
      getCurrentSessionMemberAction()
        .then((sessionMember) => {
          if (sessionMember) {
            if (isPremiumParam && sessionMember.tier?.toLowerCase() !== "premium") {
              router.replace("/dashboard/upgrade");
              return;
            }
            router.replace("/dashboard");
          } else {
            // Stale client ghost state without active server session — purge immediately
            authStore.clearCurrentUser();
          }
        })
        .catch(() => {
          authStore.clearCurrentUser();
        });
    }
    setValue("tier", isPremiumParam ? "premium" : "free", { shouldValidate: true });
  }, [isPremiumParam, router, searchParams, setValue]);

  const onSubmit = async (data: MemberRegistrationInput) => {
    try {
      const result = await addMemberAction(data);

      if ("error" in result) {
        toast.error(result.error);
        return;
      }

      // Track registration submission in conversion funnel
      trackEvent("membership_funnel", {
        step: "register_submit",
        tier: result.tier || data.tier || "free",
        source: planParam ? `url_param_${planParam}` : "direct_register",
      });

      // Sync authStore, local storage, and dispatch auth-change for Header
      authStore.setCurrentUser(result);

      if (result.tier === "premium" && result.status !== "active") {
        toast.success("অ্যাকাউন্ট তৈরি হয়েছে! মেম্বারশিপ সক্রিয় করতে পেমেন্ট সম্পন্ন করুন।");
        router.push(`/register/payment?memberId=${result.id}`);
      } else {
        toast.success("অভিনন্দন! আপনার ফ্রি মেম্বারশিপ কার্ড সফলভাবে সক্রিয় হয়েছে।");
        router.replace("/dashboard");
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "রেজিস্ট্রেশন সম্পন্ন করা যায়নি। আবার চেষ্টা করুন।";
      toast.error(errorMessage);
    }
  };

  const isPremiumSelected = selectedTier === "premium";

  return (
    <div className="relative bg-background/95 dark:bg-slate-900/95 backdrop-blur-xl border border-border/60 rounded-3xl shadow-2xl overflow-hidden w-full">
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="p-6 sm:p-8 space-y-4">
        {/* Header */}
        <div className="text-center space-y-1.5">
          <Link prefetch={false} href="/" className="inline-flex items-center justify-center space-x-2 group">
            <Heart className="h-7 w-7 fill-primary text-primary transition-transform duration-300 group-hover:scale-110" />
            <span className="font-heading text-2xl font-bold text-secondary dark:text-white">
              হেলথ <span className="gradient-text">ক্লাব</span>
            </span>
          </Link>
          <h1 className="font-heading text-xl font-bold text-secondary dark:text-white">
            নতুন সদস্য নিবন্ধন
          </h1>
          <p className="text-xs text-muted-foreground">
            মাত্র ৩০ সেকেন্ডে তৈরি করুন আপনার ডিজিটাল মেম্বারশিপ কার্ড
          </p>
        </div>

        {/* 1-Click Fast Google Sign Up */}
        <div className="space-y-3 pt-1">
          <GoogleAuthButton
            variant="register"
            plan={isPremiumSelected ? "premium" : "free"}
            redirect={isPremiumSelected ? "/dashboard/upgrade" : "/dashboard"}
          />
          <div className="relative flex items-center justify-center">
            <div className="border-t border-border/70 w-full" />
            <span className="bg-background dark:bg-slate-900 px-3 text-[11px] uppercase tracking-wider text-muted-foreground font-medium shrink-0">
              অথবা মোবাইল নম্বর দিয়ে
            </span>
            <div className="border-t border-border/70 w-full" />
          </div>
        </div>

        {/* Compact 2-Pill Plan Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-muted/60 dark:bg-slate-800/60 border border-border/60">
          <button
            type="button"
            onClick={() => setValue("tier", "free")}
            className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl text-center transition-all cursor-pointer ${
              !isPremiumSelected
                ? "bg-background dark:bg-slate-900 text-secondary dark:text-white shadow-xs font-bold border border-primary/30"
                : "text-muted-foreground hover:text-secondary dark:hover:text-white font-medium"
            }`}
          >
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs">ফ্রি ডিজিটাল কার্ড</span>
              {!isPremiumSelected && (
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              )}
            </div>
            <span className="text-[10px] text-primary font-bold mt-0.5">৳০ আজীবন ফ্রি (১০-২৫% ছাড়)</span>
          </button>

          <button
            type="button"
            onClick={() => setValue("tier", "premium")}
            className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl text-center transition-all cursor-pointer ${
              isPremiumSelected
                ? "bg-background dark:bg-slate-900 text-secondary dark:text-white shadow-xs font-bold border border-amber-500/40"
                : "text-muted-foreground hover:text-secondary dark:hover:text-white font-medium"
            }`}
          >
            <div className="flex items-center gap-1.5">
              <Crown className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-xs">প্রিমিয়াম মেম্বারশিপ</span>
              {isPremiumSelected && (
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              )}
            </div>
            <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold mt-0.5">৳৫০০ / বছর (১৫-৩০% ছাড়)</span>
          </button>
        </div>

        {/* Clean Manual Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          {/* Core Essential 1: Name */}
          <div className="space-y-1">
            <label htmlFor="reg-name" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
              <User className="h-3.5 w-3.5 text-primary" />
              পূর্ণ নাম (Full Name) <span className="text-destructive">*</span>
            </label>
            <Input
              id="reg-name"
              type="text"
              {...register("name")}
              placeholder="আপনার পূর্ণ নাম লিখুন"
              className="border-border/60 bg-background dark:bg-slate-800/60 rounded-xl h-10 focus:border-primary/40 text-sm"
            />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>

          {/* Core Essential 2: Phone */}
          <div className="space-y-1">
            <label htmlFor="reg-phone" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
              <Phone className="h-3.5 w-3.5 text-primary" />
              মোবাইল নম্বর <span className="text-destructive">*</span>
            </label>
            <Input
              id="reg-phone"
              type="tel"
              {...register("phone")}
              placeholder="017XXXXXXXX"
              className="border-border/60 bg-background dark:bg-slate-800/60 rounded-xl h-10 focus:border-primary/40 text-sm font-mono"
            />
            {errors.phone && (
              <p className="text-xs text-destructive">{errors.phone.message}</p>
            )}
          </div>

          {/* Core Essential 3: Password */}
          <div className="space-y-1">
            <label htmlFor="reg-password" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
              <Lock className="h-3.5 w-3.5 text-primary" />
              লগইন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর) <span className="text-destructive">*</span>
            </label>
            <Input
              id="reg-password"
              type="password"
              {...register("password")}
              placeholder="••••••••"
              className="border-border/60 bg-background dark:bg-slate-800/60 rounded-xl h-10 focus:border-primary/40 text-sm"
            />
            {errors.password && (
              <p className="text-xs text-destructive">{errors.password.message}</p>
            )}
          </div>

          {/* Optional Collapsible Extra Profile Fields */}
          <div className="pt-0.5">
            <button
              type="button"
              onClick={() => setShowMoreDetails((prev) => !prev)}
              className="text-xs font-semibold text-primary hover:text-primary-dark inline-flex items-center gap-1.5 transition-colors cursor-pointer py-1"
            >
              <span>{showMoreDetails ? "− অতিরিক্ত তথ্য লুকান" : "+ ছবি ও ঠিকানা যোগ করুন (ঐচ্ছিক)"}</span>
            </button>
          </div>

          {showMoreDetails && (
            <div className="space-y-3 pt-2 border-t border-border/50 animate-in fade-in duration-200">
              <Controller
                name="profilePictureUrl"
                control={control}
                render={({ field }) => (
                  <div className="space-y-1">
                    <ImageUpload
                      value={field.value || ""}
                      onChange={field.onChange}
                      onUploadingChange={setIsPhotoUploading}
                      label="প্রোফাইল ছবি (ঐচ্ছিক)"
                      folder="members"
                    />
                  </div>
                )}
              />

              <div className="space-y-1">
                <label htmlFor="reg-address" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  বর্তমান ঠিকানা <span className="text-[11px] text-muted-foreground font-normal">(ঐচ্ছিক)</span>
                </label>
                <Input
                  id="reg-address"
                  type="text"
                  {...register("address")}
                  placeholder="বাসা/রোড, এলাকা, উপজেলা/জেলা"
                  className="border-border/60 bg-background dark:bg-slate-800/60 rounded-xl h-10 focus:border-primary/40 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="reg-birthDate" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    জন্ম তারিখ <span className="text-[11px] text-muted-foreground font-normal">(ঐচ্ছিক)</span>
                  </label>
                  <Input
                    id="reg-birthDate"
                    type="date"
                    {...register("birthDate")}
                    className="border-border/60 bg-background dark:bg-slate-800/60 rounded-xl h-10 focus:border-primary/40 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="reg-profession" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
                    <Briefcase className="h-3.5 w-3.5 text-primary" />
                    পেশা <span className="text-[11px] text-muted-foreground font-normal">(ঐচ্ছিক)</span>
                  </label>
                  <Input
                    id="reg-profession"
                    type="text"
                    {...register("profession")}
                    placeholder="যেমন: শিক্ষক, চাকরিজীবী"
                    className="border-border/60 bg-background dark:bg-slate-800/60 rounded-xl h-10 focus:border-primary/40 text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          <Button
            type="submit"
            disabled={isSubmitting || isPhotoUploading}
            size="lg"
            className="w-full mt-2 h-11 text-sm font-bold shadow-md cursor-pointer"
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center gap-2">
                <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                <span>কার্ড তৈরি হচ্ছে...</span>
              </div>
            ) : isPhotoUploading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                <span>ছবি আপলোড হচ্ছে...</span>
              </div>
            ) : (
              <span className="flex items-center justify-center gap-2">
                {isPremiumSelected ? "পরবর্তী ধাপে পেমেন্ট করুন (৳৫০০)" : "বিনামূল্যে মেম্বার কার্ড নিন (৳০)"}
                <ArrowRight className="h-4 w-4" />
              </span>
            )}
          </Button>
        </form>

        <div className="text-center text-xs text-muted-foreground border-t border-border/60 pt-3">
          ইতিমধ্যে অ্যাকাউন্ট আছে?{" "}
          <Link prefetch={false} href="/login" className="text-primary hover:text-primary-dark font-semibold transition-colors">
            লগইন করুন →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-primary-light/40 via-emerald-50/20 to-background dark:from-slate-950 dark:via-slate-900 dark:to-background">
      {/* Background orbs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/8 dark:bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-200/40 dark:bg-emerald-900/15 rounded-full blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #16a34a 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative w-full max-w-lg space-y-4">
        <Suspense
          fallback={
            <div className="relative bg-background/95 dark:bg-slate-900/95 backdrop-blur-xl border border-border/60 rounded-3xl shadow-2xl overflow-hidden w-full">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
              <div className="p-6 sm:p-8 space-y-4">
                <div className="text-center space-y-1.5">
                  <div className="inline-flex items-center justify-center space-x-2">
                    <Heart className="h-7 w-7 fill-primary text-primary" />
                    <span className="font-heading text-2xl font-bold text-secondary dark:text-white">
                      হেলথ <span className="gradient-text">ক্লাব</span>
                    </span>
                  </div>
                  <h1 className="font-heading text-xl font-bold text-secondary dark:text-white">
                    নতুন সদস্য নিবন্ধন
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    মাত্র ৩০ সেকেন্ডে তৈরি করুন আপনার ডিজিটাল মেম্বারশিপ কার্ড
                  </p>
                </div>
                <div className="space-y-3 pt-2 animate-pulse">
                  <Skeleton className="h-11 w-full rounded-2xl" />
                  <Skeleton className="h-12 w-full rounded-2xl" />
                  <div className="space-y-2.5 pt-2">
                    <Skeleton className="h-10 w-full rounded-xl" />
                    <Skeleton className="h-10 w-full rounded-xl" />
                    <Skeleton className="h-10 w-full rounded-xl" />
                    <Skeleton className="h-11 w-full rounded-xl mt-3" />
                  </div>
                </div>
              </div>
            </div>
          }
        >
          <RegisterForm />
        </Suspense>

        {/* WhatsApp Assistance Card comfortably positioned below the card */}
        <WhatsAppAssistanceCard context="register" variant="compact" />

        {/* Bottom trust badge */}
        <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5">
          <Heart className="h-3 w-3 fill-primary text-primary" />
          হেলথ ক্লাব — স্বাস্থ্য সেবা হোক সহজ ও সাশ্রয়ী
        </p>
      </div>
    </div>
  );
}
