"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Download, Building2, Calculator, ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DashboardOnboardingGuideProps {
  userName?: string;
  onDownloadCard?: () => void;
}

const ONBOARDING_DISMISS_KEY = "hc_dashboard_onboarding_dismissed";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("hc-onboarding-dismiss", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("hc-onboarding-dismiss", callback);
  };
}

function getDismissedSnapshot() {
  try {
    return localStorage.getItem(ONBOARDING_DISMISS_KEY) === "true";
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return true; // Default to hidden on SSR to avoid hydration flash
}

export function DashboardOnboardingGuide({ userName, onDownloadCard }: DashboardOnboardingGuideProps) {
  const isDismissed = useSyncExternalStore(subscribe, getDismissedSnapshot, getServerSnapshot);

  const handleDismiss = () => {
    try {
      localStorage.setItem(ONBOARDING_DISMISS_KEY, "true");
      window.dispatchEvent(new Event("hc-onboarding-dismiss"));
    } catch {}
  };

  if (isDismissed) return null;

  return (
    <aside
      aria-label="নতুন মেম্বার অনবোর্ডিং চেকলিস্ট"
      className="relative overflow-hidden rounded-3xl border-2 border-primary/30 bg-gradient-to-br from-primary/10 via-background to-emerald-500/5 p-5 sm:p-6 shadow-sm space-y-4 animate-in fade-in slide-in-from-top-2 duration-300"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>নতুন সদস্যের প্রথম ৩টি সহজ ধাপ (Getting Started)</span>
          </div>
          <h2 className="font-heading text-base sm:text-lg font-bold text-secondary dark:text-white pt-1">
            {userName ? `${userName}, ` : ""}আপনার মেম্বারশিপ পুরোপুরি ব্যবহার করতে এই ধাপগুলো দেখে নিন
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            হাসপাতালে ১০-৩০% ছাড় ও সেরা সেবা পেতে মাত্র ১ মিনিট সময় নিয়ে নিচের ৩টি কাজ সম্পন্ন করুন:
          </p>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted/60 transition-colors cursor-pointer shrink-0"
          title="গাইডটি লুকান"
          aria-label="গাইডটি লুকান"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
        {/* Step 1 */}
        <div className="p-4 rounded-2xl bg-card border border-border/80 flex flex-col justify-between space-y-3 shadow-2xs hover:border-primary/40 transition-all">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                ধাপ ১
              </span>
              <CheckCircle2 className="h-4 w-4 text-primary" />
            </div>
            <h3 className="font-bold text-xs sm:text-sm text-foreground flex items-center gap-1.5">
              <Download className="h-4 w-4 text-primary shrink-0" />
              <span>কার্ড সেভ / ডাউনলোড করুন</span>
            </h3>
            <p className="text-[11px] text-muted-foreground leading-snug">
              হাসপাতালে বা ডায়াগনস্টিক সেন্টারে বিল কাউন্টারে প্রদর্শনের জন্য ডিজিটাল কার্ডটি ফোনে সেভ করে রাখুন।
            </p>
          </div>
          {onDownloadCard ? (
            <Button
              size="sm"
              variant="outline"
              onClick={onDownloadCard}
              className="w-full text-xs font-bold rounded-xl h-8 border-primary/30 text-primary hover:bg-primary/10 cursor-pointer"
            >
              <span>কার্ড ডাউনলোড করুন</span>
            </Button>
          ) : (
            <a
              href="#member-card-section"
              className="inline-flex items-center justify-center w-full text-xs font-bold rounded-xl h-8 border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
            >
              <span>কার্ড দেখুন</span>
            </a>
          )}
        </div>

        {/* Step 2 */}
        <div className="p-4 rounded-2xl bg-card border border-border/80 flex flex-col justify-between space-y-3 shadow-2xs hover:border-primary/40 transition-all">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                ধাপ ২
              </span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="font-bold text-xs sm:text-sm text-foreground flex items-center gap-1.5">
              <Building2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>পার্টনার হাসপাতাল তালিকা দেখুন</span>
            </h3>
            <p className="text-[11px] text-muted-foreground leading-snug">
              ফেনী সদরের আল-আকসা ও প্যাসিফিক হেলথ কেয়ারসহ কোন কোন প্রতিষ্ঠানে কত ছাড় পাবেন তা দেখে নিন।
            </p>
          </div>
          <Link
            prefetch={false}
            href="/partner-hospitals"
            className="inline-flex items-center justify-center w-full text-xs font-bold rounded-xl h-8 border border-border bg-muted/40 hover:bg-muted text-foreground transition-colors gap-1"
          >
            <span>পার্টনার ডিরেক্টরি</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {/* Step 3 */}
        <div className="p-4 rounded-2xl bg-card border border-border/80 flex flex-col justify-between space-y-3 shadow-2xs hover:border-primary/40 transition-all">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-700 dark:text-teal-400 border border-teal-500/20">
                ধাপ ৩
              </span>
              <CheckCircle2 className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            </div>
            <h3 className="font-bold text-xs sm:text-sm text-foreground flex items-center gap-1.5">
              <Calculator className="h-4 w-4 text-teal-600 shrink-0" />
              <span>টেস্টের ছাড় ও খরচ হিসাব করুন</span>
            </h3>
            <p className="text-[11px] text-muted-foreground leading-snug">
              যেকোনো টেস্ট করানোর আগে হেলথ ক্লাবের টেস্ট ক্যালকুলেটর ব্যবহার করে সাশ্রয় ও সঠিক রেঞ্জ জানুন।
            </p>
          </div>
          <Link
            prefetch={false}
            href="/tools/test-calculator"
            className="inline-flex items-center justify-center w-full text-xs font-bold rounded-xl h-8 border border-border bg-muted/40 hover:bg-muted text-foreground transition-colors gap-1"
          >
            <span>টেস্ট ক্যালকুলেটর</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
