"use client";

import { useState, useEffect } from "react";
import {
  PhoneCall,
  ShieldCheck,
  Building2,
  FlaskConical,
  BadgeAlert,
  Sparkles,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";
import { buttonVariants } from "@/components/ui/button";
import { cn, toBanglaNums } from "@/lib/utils";
import { getPublicContactSettingsAction } from "@/app/actions/systemSettingsActions";
import { getWhatsAppUniversalUrl, handleWhatsAppClick } from "@/lib/whatsapp";

const DEFAULT_HOTLINE = "01886763849";
const DEFAULT_HOTLINE_DISPLAY = "01886-763849";

export function DashboardAssistanceBanner() {
  const [hotline, setHotline] = useState<string>(
    process.env.NEXT_PUBLIC_HOTLINE_PHONE || DEFAULT_HOTLINE
  );
  const [whatsapp, setWhatsapp] = useState<string>(
    process.env.NEXT_PUBLIC_WHATSAPP_PHONE || DEFAULT_HOTLINE
  );

  useEffect(() => {
    let isMounted = true;
    getPublicContactSettingsAction()
      .then((settings) => {
        if (!isMounted || !settings) return;
        if (settings.hotline) setHotline(settings.hotline);
        if (settings.whatsapp) setWhatsapp(settings.whatsapp);
      })
      .catch(() => { });
    return () => {
      isMounted = false;
    };
  }, []);

  const cleanDigits = (hotline || DEFAULT_HOTLINE).replace(/[^0-9]/g, "");
  const formattedDisplay =
    cleanDigits.length === 11
      ? `${cleanDigits.slice(0, 5)}-${cleanDigits.slice(5)}`
      : cleanDigits || DEFAULT_HOTLINE_DISPLAY;
  const banglaDisplay = toBanglaNums(formattedDisplay);

  const whatsappMessage =
    "আসসালামু আলাইকুম, আমি হেলথ ক্লাব মেম্বার। হাসপাতালে ভর্তি / মেডিকেল টেস্ট / ডিসকাউন্ট পেতে সহযোগিতা প্রয়োজন।";
  const whatsappUrl = getWhatsAppUniversalUrl(whatsapp || cleanDigits, whatsappMessage);

  return (
    <aside
      aria-label="মেম্বার সার্ভিস ও গাইডলাইন হেল্পলাইন"
      className="relative overflow-hidden rounded-2xl border border-emerald-500/30 dark:border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-slate-900/5 dark:from-emerald-950/40 dark:via-slate-900/60 dark:to-teal-950/25 p-5 sm:p-6 shadow-sm animate-in fade-in duration-200"
    >
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-emerald-400/10 dark:bg-emerald-400/5 rounded-full blur-2xl pointer-events-none" />

      <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Left Column: Context & Guidelines */}
        <div className="space-y-3.5 max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>মেম্বার গাইডলাইন ও জরুরি সাপোর্ট</span>
          </div>

          {/* Headline */}
          <h2 className="font-heading text-lg sm:text-xl font-bold text-secondary dark:text-white leading-snug">
            হাসপাতালে ভর্তি, মেডিকেল টেস্ট বা ডিসকাউন্ট পেতে সরাসরি সহায়তা
          </h2>

          {/* Main User Directive Prompt */}
          <p className="text-sm text-foreground/90 dark:text-slate-200 leading-relaxed font-medium">
            ডিসকাউন্ট পেতে কোনো সমস্যা হলে অথবা হাসপাতালে ভর্তি কিংবা মেডিকেল টেস্ট করানোর আগে ভালো ও দ্রুত সেবার জন্য আমাদের{" "}
            <a
              href={`tel:${cleanDigits}`}
              className="inline-flex items-center gap-1 font-bold text-primary dark:text-emerald-400 hover:underline font-mono px-1 py-0.5 rounded bg-emerald-500/10"
            >
              <PhoneCall className="h-3 w-3 inline" />
              {formattedDisplay} ({banglaDisplay})
            </a>{" "}
            নম্বরে যোগাযোগ করুন।
          </p>

          {/* 3 Guidance Mini-Cards for Members */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
            <div className="flex items-start gap-2 p-2.5 rounded-xl bg-background/80 dark:bg-slate-900/60 border border-border/60">
              <Building2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-secondary dark:text-white block">ভর্তির পূর্বে জানান</span>
                <span className="text-muted-foreground">কেবিন বা বেড সমন্বয় ও দ্রুত ভর্তিতে অগ্রাধিকার সহায়তা পাবেন।</span>
              </div>
            </div>

            <div className="flex items-start gap-2 p-2.5 rounded-xl bg-background/80 dark:bg-slate-900/60 border border-border/60">
              <FlaskConical className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-secondary dark:text-white block">টেস্টের পূর্বে জানান</span>
                <span className="text-muted-foreground">ল্যাব টেস্টে ১০-৩০% মেম্বার ছাড় ও দ্রুত সেবা নিশ্চিত হবে।</span>
              </div>
            </div>

            <div className="flex items-start gap-2 p-2.5 rounded-xl bg-background/80 dark:bg-slate-900/60 border border-border/60">
              <BadgeAlert className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-secondary dark:text-white block">ছাড় পেতে সমস্যা হলে</span>
                <span className="text-muted-foreground">কাউন্টারে কোনো জটিলতা দেখা দিলে সাথে সাথে কল করুন।</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Instant Action Buttons */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full sm:w-auto shrink-0">
          <a
            href={`tel:${cleanDigits}`}
            className={cn(
              buttonVariants({ size: "default" }),
              "bg-primary hover:bg-primary/90 text-white font-bold shadow-md justify-center gap-2 h-11 px-5 rounded-xl"
            )}
          >
            <PhoneCall className="h-4 w-4" />
            <span>সরাসরি কল করুন</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) =>
              handleWhatsAppClick(e, {
                phone: whatsapp || cleanDigits,
                message: whatsappMessage,
              })
            }
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "border-emerald-600/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 font-bold justify-center gap-2 h-11 px-5 rounded-xl bg-background/50"
            )}
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>হোয়াটসঅ্যাপ মেসেজ</span>
          </a>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground pt-0.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>অফিসিয়াল মেম্বার কেয়ার সাপোর্ট</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

