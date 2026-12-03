"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Heart, User, Lock, ArrowRight } from "lucide-react";
import { authStore } from "@/services/authStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GoogleAuthButton } from "@/components/auth/GoogleAuthButton";
import { loginMemberAction, getCurrentSessionMemberAction } from "@/app/actions/memberAuthActions";
import { memberLoginSchema, type MemberLoginInput } from "@/lib/validations/member";
import { toast } from "sonner";
import { trackEvent } from "@/lib/analytics";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<MemberLoginInput>({
    resolver: zodResolver(memberLoginSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  useEffect(() => {
    // If client storage contains an old member profile while on the login page, verify against server session
    // to purge any stale/orphaned ghost state (especially in standalone PWA)
    if (authStore.getCurrentUser()) {
      getCurrentSessionMemberAction()
        .then((sessionMember) => {
          if (!sessionMember) {
            authStore.clearCurrentUser();
          }
        })
        .catch(() => {
          authStore.clearCurrentUser();
        });
    }
  }, []);

  useEffect(() => {
    const error = searchParams.get("error");
    if (!error) return;

    if (error === "google_not_configured") {
      toast.warning("গুগল অথেনটিকেশন এখনও কনফিগার করা হয়নি। মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন করুন।");
    } else if (error === "google_cancelled") {
      toast.info("গুগল লগইন বাতিল করা হয়েছে।");
    } else if (error === "admin_account_google") {
      toast.warning("এই ইমেইলটি এডমিন অ্যাকাউন্টের। এডমিন পোর্টাল থেকে লগইন করুন।");
    } else if (error === "state_mismatch") {
      toast.error("নিরাপত্তা যাচাই ব্যর্থ হয়েছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।");
    } else if (error === "token_exchange_failed" || error === "user_info_failed") {
      toast.error("গুগল থেকে প্রোফাইল তথ্য পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } else if (error === "account_suspended") {
      toast.error("আপনার অ্যাকাউন্টটি স্থগিত বা নিষ্ক্রিয় করা হয়েছে। অনুগ্রহ করে হেলথ ক্লাব সাপোর্টে যোগাযোগ করুন।");
    } else if (error === "email_not_verified") {
      toast.error("আপনার গুগল ইমেইলটি ভেরিফাইড নয়। অনুগ্রহ করে গুগলে ইমেইল ভেরিফাই করে আবার চেষ্টা করুন।");
    }
  }, [searchParams]);

  const onSubmit = async (data: MemberLoginInput) => {
    const adminEmail = (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "healthclubfeni@gmail.com").toLowerCase();
    const cleanId = data.identifier.trim().toLowerCase();
    if (cleanId === adminEmail || cleanId.startsWith("admin_")) {
      toast.warning("এডমিন লগইন করতে /login/admin এ যান।");
      return;
    }

    try {
      const res = await loginMemberAction(data.identifier, data.password);
      if (res.success && res.member) {
        authStore.setCurrentUser(res.member);
        trackEvent("login", { method: "credentials", role: "member" });
        toast.success("সফলভাবে লগইন করা হয়েছে!");
        router.push("/dashboard");
        return;
      } else {
        if (res.error === "ADMIN_ACCOUNT") {
          toast.warning("এডমিন লগইন করতে /login/admin এ যান।");
          return;
        }
        const errMsg = res.message || res.error || "ভুল মোবাইল নম্বর/ইমেইল অথবা পাসওয়ার্ড। অনুগ্রহ করে আবার চেষ্টা করুন।";
        trackEvent("form_error", { form_name: "member_login", error_message: errMsg });
        toast.error(errMsg);
      }
    } catch {
      trackEvent("form_error", { form_name: "member_login", error_message: "server_error" });
      toast.error("সার্ভার ত্রুটি। অনুগ্রহ করে আবার চেষ্টা করুন।");
    }
  };

  return (
    <div className="relative w-full max-w-md">
      {/* Glass card */}
      <div className="relative bg-background/90 dark:bg-slate-900/90 backdrop-blur-xl border border-border/60 rounded-3xl shadow-2xl overflow-hidden">
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />

        <div className="p-8 sm:p-10">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link prefetch={false} href="/" className="inline-flex items-center justify-center space-x-2 group mb-5">
              <div className="relative">
                <Heart className="h-8 w-8 fill-primary text-primary transition-transform duration-300 group-hover:scale-110" />
                <span className="absolute inset-0 h-8 w-8 rounded-full bg-primary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <span className="font-heading text-2xl font-bold text-secondary dark:text-white">
                হেলথ <span className="gradient-text">ক্লাব</span>
              </span>
            </Link>
            <h1 className="font-heading text-xl font-bold text-secondary dark:text-white">
              অ্যাকাউন্টে লগইন করুন
            </h1>
            <p className="text-sm text-muted-foreground mt-1.5">
              আপনার মেম্বার আইডি দেখতে এবং ড্যাশবোর্ড অ্যাক্সেস করতে লগইন করুন।
            </p>
          </div>

          {/* 1-Click Google Sign In */}
          <div className="space-y-4 mb-6">
            <GoogleAuthButton variant="login" redirect="/dashboard" />

            <div className="relative flex items-center justify-center">
              <div className="border-t border-border/70 w-full" />
              <span className="bg-background dark:bg-slate-900 px-3 text-[11px] uppercase tracking-wider text-muted-foreground font-medium shrink-0">
                অথবা পাসওয়ার্ড দিয়ে
              </span>
              <div className="border-t border-border/70 w-full" />
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-identifier" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
                <User className="h-3.5 w-3.5 text-primary" />
                মেম্বার আইডি, মোবাইল নম্বর বা ইমেইল
              </label>
              <Input
                id="login-identifier"
                type="text"
                {...register("identifier")}
                aria-invalid={Boolean(errors.identifier)}
                aria-describedby={errors.identifier ? "login-identifier-error" : undefined}
                placeholder="যেমন: HC-2026-XXXX বা 017XXXXXXXX"
                className="border-border/60 bg-background dark:bg-slate-800/60 rounded-xl h-11 focus:border-primary/40 text-sm"
              />
              {errors.identifier && (
                <p id="login-identifier-error" role="alert" className="text-xs text-destructive">{errors.identifier.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-password" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
                <Lock className="h-3.5 w-3.5 text-primary" />
                পাসওয়ার্ড
              </label>
              <Input
                id="login-password"
                type="password"
                {...register("password")}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? "login-password-error" : undefined}
                placeholder="••••••••"
                className="border-border/60 bg-background dark:bg-slate-800/60 rounded-xl h-11 focus:border-primary/40 text-sm"
              />
              {errors.password && (
                <p id="login-password-error" role="alert" className="text-xs text-destructive">{errors.password.message}</p>
              )}
              <div className="flex justify-end mt-1">
                <Link
                  prefetch={false}
                  href="/forgot-password"
                  className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
                >
                  পাসওয়ার্ড ভুলে গেছেন?
                </Link>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              size="lg"
              className="w-full mt-1 font-bold cursor-pointer"
            >
              {isSubmitting ? (
                <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
              ) : (
                <>
                  <span>লগইন করুন</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          <div className="text-center text-sm text-muted-foreground border-t border-border/60 pt-5 mt-6 space-y-2">
            <div>
              নতুন সদস্য হতে চান?{" "}
              <Link prefetch={false} href="/register" className="text-primary hover:text-primary-dark font-semibold transition-colors">
                ফ্রি রেজিস্ট্রেশন করুন →
              </Link>
            </div>
            <div className="text-xs pt-1 text-muted-foreground">
              হাসপাতাল বা ডায়াগনস্টিক পার্টনার?{" "}
              <Link prefetch={false} href="/login/partner" className="text-emerald-600 dark:text-emerald-400 hover:underline font-semibold">
                পার্টনার পোর্টাল লগইন →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom trust badge */}
      <p className="text-center text-xs text-muted-foreground mt-5 flex items-center justify-center gap-1.5">
        <Heart className="h-3 w-3 fill-primary text-primary" />
        হেলথ ক্লাব — স্বাস্থ্য সেবা হোক সহজ ও সাশ্রয়ী
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="relative min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-primary-light/40 via-emerald-50/20 to-background dark:from-slate-950 dark:via-slate-900 dark:to-background">
      {/* Background orbs */}
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/8 dark:bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-emerald-200/40 dark:bg-emerald-900/15 rounded-full blur-3xl pointer-events-none" />

      {/* Dot-grid */}
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #16a34a 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <Suspense
        fallback={
          <div className="relative w-full max-w-md">
            <div className="relative bg-background/90 dark:bg-slate-900/90 backdrop-blur-xl border border-border/60 rounded-3xl shadow-2xl overflow-hidden p-8 sm:p-10">
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent" />
              <div className="text-center mb-8">
                <Link prefetch={false} href="/" className="inline-flex items-center justify-center space-x-2 group mb-5">
                  <div className="relative">
                    <Heart className="h-8 w-8 fill-primary text-primary transition-transform duration-300 group-hover:scale-110" />
                    <span className="absolute inset-0 h-8 w-8 rounded-full bg-primary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <span className="font-heading text-2xl font-bold text-secondary dark:text-white">
                    হেলথ <span className="gradient-text">ক্লাব</span>
                  </span>
                </Link>
                <h1 className="font-heading text-xl font-bold text-secondary dark:text-white">
                  অ্যাকাউন্টে লগইন করুন
                </h1>
                <p className="text-sm text-muted-foreground mt-1.5">
                  আপনার মেম্বার আইডি দেখতে এবং ড্যাশবোর্ড অ্যাক্সেস করতে লগইন করুন।
                </p>
              </div>
              <div className="space-y-4 animate-pulse">
                <div className="h-10 bg-muted/60 rounded-xl" />
                <div className="h-10 bg-muted/60 rounded-xl" />
                <div className="h-11 bg-primary/20 rounded-xl mt-4" />
              </div>
            </div>
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}
