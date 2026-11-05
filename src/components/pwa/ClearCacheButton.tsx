"use client";

import React, { useState } from "react";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface ClearCacheButtonProps {
  className?: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "xs" | "sm" | "lg" | "xl";
  showLabel?: boolean;
  onCleared?: () => void;
}

export function ClearCacheButton({
  className = "",
  variant = "ghost",
  size = "xs",
  showLabel = true,
  onCleared,
}: ClearCacheButtonProps) {
  const [isClearing, setIsClearing] = useState(false);

  const handleClearCache = async () => {
    if (isClearing) return;

    // Safety check: Prevent clearing offline cache if there is no active internet connection
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      toast.warning("আপনি অফলাইনে আছেন। ইন্টারনেট সংযোগ চালু করে পুনরায় চেষ্টা করুন।");
      return;
    }

    setIsClearing(true);

    try {
      // 1. Clear all CacheStorage entries (PWA pages, static assets, images)
      if (typeof window !== "undefined" && "caches" in window) {
        const cacheKeys = await caches.keys();
        await Promise.all(cacheKeys.map((key) => caches.delete(key)));
      }

      // 2. Unregister all active Service Workers so a clean one registers on reload
      if (typeof window !== "undefined" && "serviceWorker" in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((reg) => reg.unregister()));
      }

      toast.success("ক্যাশ পরিষ্কার হয়েছে! নতুন সংস্করণ লোড হচ্ছে...", {
        duration: 2500,
      });

      if (onCleared) {
        onCleared();
      }

      // 3. Brief delay so the user sees the confirmation toast, then perform a guaranteed cache-busting reload
      setTimeout(() => {
        if (typeof window !== "undefined") {
          try {
            const url = new URL(window.location.href);
            url.searchParams.set("hc_cb", Date.now().toString());
            window.location.replace(url.toString());
          } catch {
            window.location.reload();
          }
        }
      }, 800);
    } catch (error) {
      console.error("Failed to clear cache:", error);
      toast.error("ক্যাশ পরিষ্কার করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
      setIsClearing(false);
    }
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleClearCache}
      disabled={isClearing}
      className={`text-xs text-muted-foreground hover:text-foreground h-8 px-2.5 rounded-lg gap-1.5 transition-colors ${className}`}
      title="অ্যাপ ক্যাশ পরিষ্কার ও রিফ্রেশ করুন"
      aria-label="ক্যাশ পরিষ্কার ও অ্যাপ রিফ্রেশ করুন"
    >
      <RefreshCw
        className={`h-3.5 w-3.5 shrink-0 ${isClearing ? "animate-spin text-primary" : ""
          }`}
      />
      {showLabel && (
        <span>{isClearing ? "ক্লিয়ার হচ্ছে..." : "ক্যাশ ক্লিয়ার"}</span>
      )}
    </Button>
  );
}

