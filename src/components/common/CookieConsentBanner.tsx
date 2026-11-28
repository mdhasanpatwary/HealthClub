"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getSavedConsentStatus, updateConsentMode, type ConsentStatus } from "@/lib/analytics";

export default function CookieConsentBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already granted or denied consent
    const saved = getSavedConsentStatus();
    if (!saved) {
      // Delay display slightly to avoid interrupting immediate user navigation
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!isVisible) return null;

  const handleConsent = (status: ConsentStatus) => {
    updateConsentMode(status);
    setIsVisible(false);
  };

  return (
    <aside
      role="region"
      aria-label="কুকি ও গোপনীয়তা সম্মতি"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      <div className="bg-card/95 backdrop-blur-md border border-border/80 shadow-2xl rounded-2xl p-4 sm:p-5 text-foreground space-y-3.5">
        <div className="flex items-start gap-3">
          <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
            <Cookie className="h-5 w-5" />
          </div>
          <div className="space-y-1 pr-6 flex-1">
            <h3 className="font-heading font-bold text-sm sm:text-base text-secondary dark:text-white flex items-center gap-1.5">
              <span>গোপনীয়তা ও কুকি সম্মতি</span>
              <ShieldCheck className="h-4 w-4 text-primary" />
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              হেলথ ক্লাব ফেনী আপনার গোপনীয়তাকে সম্মান করে। আমরা ওয়েবসাইট ব্রাউজিং অভিজ্ঞতা উন্নত করতে এবং নির্ভরযোগ্য স্বাস্থ্যসেবা ট্র্যাকিংয়ের জন্য কুকি ব্যবহার করি। বিস্তারিত জানতে আমাদের{" "}
              <Link href="/privacy" prefetch={false} className="text-primary hover:underline font-medium">
                গোপনীয়তা নীতি
              </Link>{" "}
              দেখুন।
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleConsent("denied")}
            className="text-muted-foreground hover:text-foreground p-1 rounded-lg transition-colors absolute top-3 right-3"
            aria-label="বন্ধ করুন"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-end gap-2 pt-1 border-t border-border/40">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => handleConsent("denied")}
            className="text-xs h-8 text-muted-foreground hover:text-foreground"
          >
            শুধু প্রয়োজনীয়
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => handleConsent("granted")}
            className="text-xs h-8 font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
          >
            সম্মত আছি
          </Button>
        </div>
      </div>
    </aside>
  );
}
