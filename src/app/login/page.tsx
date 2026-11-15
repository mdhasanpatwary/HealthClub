"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, User, Lock, ArrowRight } from "lucide-react";
import { authStore } from "@/services/authStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginMemberAction } from "@/app/actions/memberAuthActions";
import { toast } from "sonner";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!identifier || !password) {
      toast.warning("মোবাইল নম্বর/ইমেইল এবং পাসওয়ার্ড দিন।");
      setLoading(false);
      return;
    }

    const adminEmail = (process.env.NEXT_PUBLIC_ADMIN_EMAIL || "healthclubfeni@gmail.com").toLowerCase();
    const cleanId = identifier.trim().toLowerCase();
    if (cleanId === adminEmail || cleanId.startsWith("admin_")) {
      toast.warning("এডমিন লগইন করতে /login/admin এ যান।");
      setLoading(false);
      return;
    }

    try {
      const res = await loginMemberAction(identifier, password);
      if (res.success && res.member) {
        authStore.setCurrentUser(res.member);
        toast.success("সফলভাবে লগইন করা হয়েছে!");
        window.location.href = "/dashboard";
        return;
      } else {
        if (res.error === "ADMIN_ACCOUNT") {
          toast.warning("এডমিন লগইন করতে /login/admin এ যান।");
          return;
        }
        const errMsg = res.message || res.error || "ভুল মোবাইল নম্বর/ইমেইল অথবা পাসওয়ার্ড। অনুগ্রহ করে আবার চেষ্টা করুন।";
        toast.error(errMsg);
      }
    } catch {
      toast.error("সার্ভার ত্রুটি। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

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

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label htmlFor="login-identifier" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
                  <User className="h-3.5 w-3.5 text-primary" />
                  মেম্বার আইডি, মোবাইল নম্বর বা ইমেইল
                </label>
                <Input
                  id="login-identifier"
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="যেমন: HC-2026-XXXX বা 017XXXXXXXX"
                  className="border-border/60 bg-background dark:bg-slate-800/60 rounded-xl h-11 focus:border-primary/40"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="login-password" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
                  <Lock className="h-3.5 w-3.5 text-primary" />
                  পাসওয়ার্ড
                </label>
                <Input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="border-border/60 bg-background dark:bg-slate-800/60 rounded-xl h-11 focus:border-primary/40"
                />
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
                disabled={loading}
                size="lg"
                className="w-full mt-1"
              >
                {loading ? (
                  <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : (
                  <>
                    লগইন করুন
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
    </div>
  );
}
