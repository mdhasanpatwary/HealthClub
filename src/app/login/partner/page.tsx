"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Heart, Lock, Building2, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";
import { authStore } from "@/services/authStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginPartnerAction } from "@/app/actions/partnerActions";
import { toast } from "sonner";

export default function PartnerLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePartnerLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanIdentifier = identifier.trim();
    if (!cleanIdentifier || !password) {
      toast.warning("মোবাইল নম্বর/ইউজারনেম এবং পাসওয়ার্ড দিন।");
      return;
    }

    setLoading(true);

    try {
      const res = await loginPartnerAction(cleanIdentifier, password);
      if (res.success && res.partner) {
        authStore.setCurrentPartner(res.partner);
        authStore.setCurrentStaff(res.staff || null);
        toast.success("সফলভাবে লগইন করা হয়েছে!");
        router.push("/partner/dashboard");
        router.refresh();
        return;
      } else {
        toast.error(res.error || "ভুল মোবাইল নম্বর/ইমেইল অথবা পাসওয়ার্ড। অনুগ্রহ করে আবার চেষ্টা করুন।");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-emerald-500/5 via-teal-50/20 to-background dark:from-slate-950 dark:via-slate-900 dark:to-background">
      {/* Background ambient orbs */}
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-teal-500/10 dark:bg-teal-900/15 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle Dot-grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #10b981 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative w-full max-w-md">
        {/* Modern Glass Card */}
        <div className="relative bg-background/90 dark:bg-slate-900/90 backdrop-blur-xl border border-border/70 rounded-3xl shadow-2xl overflow-hidden">
          {/* Top accent emerald gradient line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />

          <div className="p-7 sm:p-9">
            {/* Logo and Heading */}
            <div className="flex flex-col items-center text-center mb-6">
              <Link prefetch={false} href="/" className="inline-flex items-center justify-center space-x-2 group mb-4">
                <div className="relative">
                  <Heart className="h-8 w-8 fill-primary text-primary transition-transform duration-300 group-hover:scale-110" />
                  <span className="absolute inset-0 h-8 w-8 rounded-full bg-primary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <span className="font-heading text-2xl font-bold text-secondary dark:text-white">
                  হেলথ <span className="text-primary">ক্লাব</span>
                </span>
              </Link>

              {/* Portal Badge */}
              <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-3.5 shadow-xs">
                <Building2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                পার্টনার ও ক্যাশিয়ার পোর্টাল
              </div>

              <h1 className="font-heading text-xl font-bold text-secondary dark:text-white">
                পার্টনার ড্যাশবোর্ডে প্রবেশ
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 leading-relaxed">
                মেম্বার কার্ড ভেরিফিকেশন, ডিসকাউন্ট বিলিং ও কাউন্টার ম্যানেজমেন্টে লগইন করুন।
              </p>
            </div>

            {/* Quick Login Guidance Pill */}
            <div className="bg-muted/50 dark:bg-slate-800/50 border border-border/60 rounded-2xl p-3 mb-5 text-[11px] leading-relaxed text-muted-foreground space-y-1">
              <div className="flex items-center gap-1.5 font-medium text-secondary dark:text-slate-200">
                <HelpCircle className="h-3 w-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>লগইন তথ্য নির্দেশনা:</span>
              </div>
              <ul className="list-disc list-inside space-y-0.5 pl-1 text-[11px]">
                <li><strong className="text-foreground/80">হাসপাতাল এডমিন:</strong> নিবন্ধিত মোবাইল নম্বর বা ইমেইল</li>
                <li><strong className="text-foreground/80">কাউন্টার স্টাফ:</strong> নির্ধারিত ইউজারনেম (যেমন: counter1)</li>
              </ul>
            </div>

            <form onSubmit={handlePartnerLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="partner-identifier"
                  className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <Building2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  ইউজারনেম / মোবাইল / ইমেইল
                </label>
                <Input
                  id="partner-identifier"
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="যেমন: 017XXXXXXXX বা counter1"
                  className="h-11 rounded-xl border-border/70 bg-background dark:bg-slate-800/60 focus-visible:ring-emerald-500/20"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="partner-password"
                    className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <Lock className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    পাসওয়ার্ড
                  </label>
                  <Link
                    prefetch={false}
                    href="/forgot-password?type=partner"
                    className="text-xs text-emerald-600 dark:text-emerald-400 hover:underline font-semibold"
                  >
                    পাসওয়ার্ড ভুলে গেছেন?
                  </Link>
                </div>
                <Input
                  id="partner-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-11 rounded-xl border-border/70 bg-background dark:bg-slate-800/60 focus-visible:ring-emerald-500/20"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                size="lg"
                className="w-full h-11 mt-2 rounded-xl font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
              >
                {loading ? (
                  <div className="h-4 w-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : (
                  <>
                    পার্টনার পোর্টালে প্রবেশ করুন
                    <ArrowRight className="h-4 w-4 ml-1.5" />
                  </>
                )}
              </Button>
            </form>

            {/* Bottom Links */}
            <div className="text-center text-xs sm:text-sm text-muted-foreground border-t border-border/60 pt-5 mt-6 space-y-2.5">
              <div>
                হাসপাতাল বা ল্যাব পার্টনার হতে চান?{" "}
                <Link
                  prefetch={false}
                  href="/become-partner"
                  className="text-emerald-600 dark:text-emerald-400 hover:underline font-semibold"
                >
                  পার্টনারশিপ আবেদন করুন →
                </Link>
              </div>
              <div className="text-xs pt-0.5">
                সাধারণ সদস্য হিসেবে লগইন করতে চান?{" "}
                <Link prefetch={false} href="/login" className="text-primary hover:underline font-semibold">
                  মেম্বার লগইন করুন
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Security & Support Footer */}
        <div className="mt-5 text-center space-y-1.5">
          <p className="text-xs text-muted-foreground flex items-center justify-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>সুরক্ষিত পার্টনার নেটওয়ার্ক • হেলথ ক্লাব ফেনী</span>
          </p>
        </div>
      </div>
    </div>
  );
}
