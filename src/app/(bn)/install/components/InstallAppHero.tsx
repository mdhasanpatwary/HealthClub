"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Download,
  Share2,
  CheckCircle2,
  AlertTriangle,
  Smartphone,
  ArrowRight,
  Check,
  QrCode,
  Zap,
  ShieldCheck,
  Sparkles,
  Loader2,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { toast } from "sonner";
import { usePwaInstall } from "@/hooks/usePwaInstall";
import { SITE_URL } from "@/lib/siteConfig";

export function InstallAppHero() {
  const {
    isInstalled,
    isIos,
    isInAppBrowser,
    isInstalling,
    triggerInstall,
    clearDismissal,
  } = usePwaInstall();

  const [copied, setCopied] = useState(false);
  const [showAndroidManualTip, setShowAndroidManualTip] = useState(false);

  // Automatically reset previous dismissal so the user is never blocked
  useEffect(() => {
    clearDismissal();
  }, [clearDismissal]);

  const handleInstallClick = async () => {
    const outcome = await triggerInstall();
    if (outcome === "accepted") {
      toast.success("অভিনন্দন! হেলথ ক্লাব অ্যাপ ইনস্টল সফল হয়েছে।");
    } else if (outcome === "manual_guide") {
      if (isIos) {
        toast.info("Safari ব্রাউজারের Share বাটন চেপে 'Add to Home Screen' চাপুন");
      } else {
        setShowAndroidManualTip(true);
        toast.info("ব্রাউজারের ৩-ডট মেনু থেকে 'Install app' চাপুন");
      }
    }
  };

  const handleShare = async () => {
    const installUrl = `${SITE_URL}/install`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "হেলথ ক্লাব মোবাইল অ্যাপ ইনস্টল করুন",
          text: "ফেনীর সেরা পার্টনার হাসপাতাল ও ডায়াগনস্টিক ল্যাবে ১০-৩০% মেম্বার ছাড় পেতে আজই হেলথ ক্লাব মোবাইল অ্যাপ ইনস্টল করুন।",
          url: installUrl,
        });
        toast.success("শেয়ার সম্পন্ন হয়েছে!");
        return;
      } catch {
        // User cancelled or share failed, fallback to copy
      }
    }

    try {
      await navigator.clipboard.writeText(installUrl);
      setCopied(true);
      toast.success("অ্যাপ ইনস্টল লিংক কপি হয়েছে!");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("লিংক কপি করতে ব্যর্থ হয়েছে।");
    }
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 bg-gradient-to-b from-primary/5 via-background to-background border-b border-border/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Main App Card */}
        <div className="bg-card border border-border/80 rounded-3xl p-6 sm:p-10 shadow-xl backdrop-blur-xs relative overflow-hidden">
          {/* Decorative Background Accent */}
          <div className="absolute -top-24 -right-24 size-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 size-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          {/* Top Brand Header */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left relative z-10">
            {/* App Icon with Glow */}
            <div className="relative size-24 sm:size-28 shrink-0 rounded-2xl bg-white border-2 border-primary/30 p-2 shadow-lg flex items-center justify-center">
              <Image
                src="/images/member-card-logo.webp"
                alt="Health Club Mobile App Logo"
                width={80}
                height={80}
                priority
                className="size-20 sm:size-24 object-contain"
              />
              <span className="absolute -bottom-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-primary text-white shadow-xs">
                PWA
              </span>
            </div>

            {/* App Identity */}
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/15 text-primary mb-2">
                <Sparkles className="size-3.5" />
                <span>ফেনীর অফিসিয়াল স্বাস্থ্য অ্যাপ</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight leading-tight">
                হেলথ ক্লাব মোবাইল অ্যাপ
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
                কোনো প্লে-স্টোর ছাড়াই সরাসরি ব্রাউজার থেকে ইনস্টল করুন। মাত্র ২ মেগাবাইট সাইজ, কোনো মেমোরি খরচ নেই।
              </p>

              {/* Fast Feature Badges */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-muted text-foreground">
                  <Zap className="size-3.5 text-amber-500" />
                  <span>সাইজ: &lt; ২ MB</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-muted text-foreground">
                  <ShieldCheck className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>১০০% নিরাপদ ও সুরক্ষিত</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-muted text-foreground">
                  <Smartphone className="size-3.5 text-blue-500" />
                  <span>Android ও iPhone সাপোর্টেড</span>
                </span>
              </div>
            </div>
          </div>

          {/* Dynamic Installation Box */}
          <div className="mt-8 pt-8 border-t border-border/80 relative z-10">
            {/* Case 1: Already Installed */}
            {isInstalled ? (
              <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center flex flex-col items-center gap-3">
                <div className="size-12 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md">
                  <CheckCircle2 className="size-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-emerald-700 dark:text-emerald-300">
                    অভিনন্দন! অ্যাপটি আপনার ফোনে ইনস্টল করা আছে
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    আপনি আপনার ফোনের হোম স্ক্রিন থেকে সরাসরি হেলথ ক্লাব অ্যাপ ব্যবহার করতে পারেন।
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3 mt-2">
                  <Link
                    prefetch={false}
                    href="/"
                    className={buttonVariants({
                      className: "w-full sm:w-auto h-11 sm:h-12 rounded-xl sm:rounded-2xl font-bold bg-primary hover:bg-primary/90 text-white gap-2 justify-center",
                    })}
                  >
                    <span>হোমপেজে যান</span>
                    <ArrowRight className="size-4" />
                  </Link>
                  <Button
                    variant="outline"
                    onClick={handleShare}
                    className="w-full sm:w-auto h-11 sm:h-12 rounded-xl sm:rounded-2xl font-semibold gap-2 justify-center"
                  >
                    <Share2 className="size-4" />
                    <span>বন্ধুদের শেয়ার করুন</span>
                  </Button>
                </div>
              </div>
            ) : isInAppBrowser ? (
              /* Case 2: In-App Browser Warning (FB / Messenger / Instagram) */
              <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-left">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="size-5 shrink-0 text-amber-600 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-amber-800 dark:text-amber-200">
                      আপনি ফেসবুক বা মেসেঞ্জারের ইন-অ্যাপ ব্রাউজারে আছেন
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      মেসেঞ্জার বা ফেসবুকের ভেতর সরাসরি অ্যাপ ইনস্টল ব্লক থাকে। অ্যাপটি ইনস্টল করতে:
                    </p>
                    <ol className="text-xs text-foreground mt-2 space-y-1 list-decimal list-inside font-medium">
                      <li>উপরের ডানদিকের ৩-ডট (⋮ বা ⋯) মেনু বাটনে ট্যাপ করুন।</li>
                      <li><strong>&apos;Open in Chrome&apos;</strong> বা <strong>&apos;Open in Safari&apos;</strong> (ব্রাউজারে খুলুন) সিলেক্ট করুন।</li>
                      <li>এরপর এই পেইজ থেকে এক ক্লিকে ইনস্টল করুন।</li>
                    </ol>
                  </div>
                </div>
              </div>
            ) : isIos ? (
              /* Case 3: iOS (iPhone / iPad) Step-by-Step Guide */
              <div className="space-y-4">
                <div className="p-5 rounded-2xl bg-primary/5 border border-primary/20">
                  <div className="flex items-center gap-2 mb-3">
                    <Smartphone className="size-5 text-primary" />
                    <h3 className="text-sm font-bold text-foreground">
                      iPhone বা iPad-এ ইনস্টল করার সহজ নিয়ম
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-card border border-border/60">
                      <div className="flex items-center gap-2 text-primary font-bold text-xs mb-1">
                        <span className="size-5 rounded-full bg-primary/15 flex items-center justify-center text-[11px]">১</span>
                        <span>শেয়ার বাটনে চাপুন</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Safari ব্রাউজারের নিচে বা উপরে শেয়ার (Share <span className="font-bold">⎋</span>) আইকনটিতে ট্যাপ করুন।
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-card border border-border/60">
                      <div className="flex items-center gap-2 text-primary font-bold text-xs mb-1">
                        <span className="size-5 rounded-full bg-primary/15 flex items-center justify-center text-[11px]">২</span>
                        <span>Add to Home Screen</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        মেনু থেকে স্ক্রল করে <strong>&apos;Add to Home Screen&apos;</strong> (হোম স্ক্রিনে যোগ করুন) চাপুন।
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-card border border-border/60">
                      <div className="flex items-center gap-2 text-primary font-bold text-xs mb-1">
                        <span className="size-5 rounded-full bg-primary/15 flex items-center justify-center text-[11px]">৩</span>
                        <span>Add চাপুন</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        উপরে ডানের <strong>&apos;Add&apos;</strong> বাটনে চাপলেই সাথে সাথে অ্যাপ হোম স্ক্রিনে ইনস্টল হয়ে যাবে।
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center sm:justify-start gap-2.5 sm:gap-3">
                  <Button
                    onClick={handleShare}
                    variant="outline"
                    className="w-full sm:w-auto h-11 sm:h-12 rounded-xl sm:rounded-2xl font-bold gap-2 text-xs sm:text-sm justify-center"
                  >
                    <Share2 className="size-4 shrink-0" />
                    <span>অ্যাপ ইনস্টল লিংক শেয়ার করুন</span>
                  </Button>
                </div>
              </div>
            ) : (
              /* Case 4: Android / Chrome / Edge / Desktop */
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
                  <Button
                    onClick={handleInstallClick}
                    disabled={isInstalling}
                    className="w-full sm:w-auto sm:flex-1 h-11 sm:h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl sm:rounded-2xl text-sm shadow-md gap-2 justify-center transition-all disabled:opacity-75"
                  >
                    {isInstalling ? (
                      <Loader2 className="size-4.5 animate-spin shrink-0" />
                    ) : (
                      <Download className="size-4.5 shrink-0" />
                    )}
                    <span>
                      {isInstalling ? "প্রসেসিং হচ্ছে..." : "অ্যাপ ইনস্টল করুন"}
                    </span>
                  </Button>

                  <Button
                    onClick={handleShare}
                    variant="outline"
                    className="w-full sm:w-auto h-11 sm:h-12 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm gap-2 justify-center"
                  >
                    {copied ? (
                      <>
                        <Check className="size-4 text-emerald-600 shrink-0" />
                        <span>লিংক কপি হয়েছে</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="size-4 shrink-0" />
                        <span>বন্ধুদের পাঠান</span>
                      </>
                    )}
                  </Button>
                </div>

                {/* Android Manual Instruction Tip */}
                {showAndroidManualTip && (
                  <div className="p-4 rounded-2xl bg-muted/80 border border-border text-xs leading-relaxed text-foreground animate-in fade-in duration-200">
                    <p className="font-bold mb-1 text-primary">
                      💡 সরাসরি ইনস্টল উইন্ডো ওপেন না হলে:
                    </p>
                    <ol className="list-decimal list-inside space-y-1 text-muted-foreground font-medium">
                      <li>Chrome ব্রাউজারের উপরে ডানদিকের ৩-ডট মেনু (⋮) তে ট্যাপ করুন।</li>
                      <li>মেনু থেকে <strong>&apos;Install app&apos;</strong> বা <strong>&apos;Add to Home screen&apos;</strong> চাপুন।</li>
                      <li>কনফার্ম করলেই অ্যাপটি আপনার ফোনে ইনস্টল হয়ে যাবে!</li>
                    </ol>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Desktop Scanner QR Code (Shown only on larger screens) */}
        <div className="hidden min-[992px]:block mt-8 p-6 bg-card border border-border/80 rounded-3xl shadow-sm text-center">
          <div className="flex items-center justify-center gap-8">
            <div className="relative size-36 shrink-0 rounded-2xl bg-white p-2 border border-border shadow-xs flex items-center justify-center">
              <Image
                src={`/api/qr?data=${encodeURIComponent(`${SITE_URL}/install`)}&size=160x160`}
                alt="Health Club App Install QR Code"
                width={140}
                height={140}
                className="size-32 object-contain"
              />
            </div>
            <div className="text-left max-w-md">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary/15 text-primary mb-1.5">
                <QrCode className="size-3.5" />
                <span>মোবাইল স্ক্যানার</span>
              </div>
              <h3 className="text-lg font-bold text-foreground">
                মোবাইলের ক্যামেরা দিয়ে স্ক্যান করুন
              </h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                আপনার স্মার্টফোনের ক্যামেরা দিয়ে পাশের কিউআর কোডটি স্ক্যান করলেই সরাসরি অ্যাপ ইনস্টল পেইজটি আপনার ফোনে ওপেন হয়ে যাবে।
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
