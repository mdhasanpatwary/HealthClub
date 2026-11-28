"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { X, Download, Share2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { getClientDeviceInfo } from "@/lib/pwaTelemetry";
import { recordPwaPromptAction, recordPwaInstallAction } from "@/app/actions/pwaActions";
import { trackEvent } from "@/lib/analytics";
import { logger } from "@/lib/logger";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

declare global {
  interface Window {
    __pwaDeferredPrompt?: BeforeInstallPromptEvent | null;
  }
}

const DISMISSAL_KEY = "hc_app_prompt_dismissed_at";
const INSTALLED_KEY = "hc_app_installed";
const DISMISS_DAYS = 14;
const DISMISS_MS = DISMISS_DAYS * 24 * 60 * 60 * 1000;

function isPromptDismissed(): boolean {
  if (typeof window === "undefined") return true;

  try {
    // 1. Standalone / installed check
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true ||
      localStorage.getItem(INSTALLED_KEY) === "true";

    if (isStandalone) {
      return true;
    }

    // Explicit install trigger via URL parameter bypasses 14-day dismissal
    const search = window.location.search || "";
    if (search.includes("install=") || search.includes("pwa=")) {
      return false;
    }

    // 2. Session check (ensures banner never reappears in the current session after dismissal)
    if (sessionStorage.getItem(DISMISSAL_KEY) === "true") {
      return true;
    }

    // 3. Persistent dismissal check (14 days)
    const dismissedAt = localStorage.getItem(DISMISSAL_KEY);
    if (dismissedAt) {
      const parsed = parseInt(dismissedAt, 10);
      if (!isNaN(parsed)) {
        const elapsedMs = Date.now() - parsed;
        if (elapsedMs < DISMISS_MS) {
          return true;
        }
      }
    }
  } catch {
    // In case storage access is restricted, default to not annoying the user
    return false;
  }

  return false;
}

export default function InstallAppBanner() {
  const deferredPromptRef = useRef<BeforeInstallPromptEvent | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [showIosTip, setShowIosTip] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const hasLoggedShown = useRef(false);
  const isDismissedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Suppress bottom popup banner on dedicated /install page (page has its own full hero UI)
    if (window.location.pathname === "/install") {
      return;
    }

    const search = window.location.search || "";
    const isDirectInstallTrigger = search.includes("install=") || search.includes("pwa=");

    // When directly triggered with URL parameter, wipe previous dismissal
    if (isDirectInstallTrigger) {
      try {
        sessionStorage.removeItem(DISMISSAL_KEY);
        localStorage.removeItem(DISMISSAL_KEY);
      } catch {}
    }

    // 1. Check if user already dismissed or installed the app
    if (!isDirectInstallTrigger && isPromptDismissed()) {
      isDismissedRef.current = true;
      return;
    }

    // 2. Mobile screen check & delayed display
    const isMobile = window.matchMedia?.("(max-width: 767px)").matches;
    let isDelayFinished = isDirectInstallTrigger;
    let timer: NodeJS.Timeout | null = null;

    const showBannerIfReady = () => {
      if (!isDirectInstallTrigger && (isDismissedRef.current || isPromptDismissed())) return;
      if (!isMobile) return;

      setIsVisible(true);
      if (!hasLoggedShown.current) {
        hasLoggedShown.current = true;
        let alreadyLogged = false;
        try {
          alreadyLogged = localStorage.getItem("hc_pwa_prompt_shown_logged") === "true";
        } catch {}
        if (!alreadyLogged) {
          const info = getClientDeviceInfo();
          if (info.deviceId) {
            try {
              localStorage.setItem("hc_pwa_prompt_shown_logged", "true");
            } catch {}
            recordPwaPromptAction({
              deviceId: info.deviceId,
              outcome: "shown",
              platform: info.platform,
              browser: info.browser,
              deviceType: info.deviceType,
            }).catch(() => {});
          }
        }
      }
    };

    // Grab early deferred prompt from window if already captured by head script
    if (window.__pwaDeferredPrompt) {
      deferredPromptRef.current = window.__pwaDeferredPrompt;
    }

    if (isMobile) {
      if (isDirectInstallTrigger) {
        // Immediate show on direct install link click (scheduled via timer to avoid synchronous render in effect)
        timer = setTimeout(() => {
          showBannerIfReady();
        }, 50);
      } else {
        // If user is already on dashboard (registered member), trigger prompt faster (after 4s) to save card.
        // For general landing/visitors, delay banner display by 25 seconds to avoid intrusive interstitials before conversion.
        const isDashboard = window.location.pathname.startsWith("/dashboard");
        const delayMs = isDashboard ? 4000 : 25000;

        timer = setTimeout(() => {
          isDelayFinished = true;
          showBannerIfReady();
        }, delayMs);
      }
    }

    // Listener for custom event when early script captures prompt
    const handlePromptReadyCustom = () => {
      if (window.__pwaDeferredPrompt) {
        deferredPromptRef.current = window.__pwaDeferredPrompt;
        if ((isDelayFinished || isDirectInstallTrigger) && isMobile) {
          showBannerIfReady();
        }
      }
    };

    // Listener for standard PWA installation prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      window.__pwaDeferredPrompt = promptEvent;
      deferredPromptRef.current = promptEvent;

      // Do NOT show banner if user already dismissed or installed the app
      if (!isDirectInstallTrigger && (isDismissedRef.current || isPromptDismissed())) {
        return;
      }

      // If delay has elapsed or direct URL triggered, display banner
      if ((isDelayFinished || isDirectInstallTrigger) && isMobile) {
        showBannerIfReady();
      }
    };

    // Listener for when app is installed
    const handleAppInstalled = () => {
      isDismissedRef.current = true;
      try {
        localStorage.setItem(INSTALLED_KEY, "true");
      } catch {}
      setIsVisible(false);
      deferredPromptRef.current = null;
      window.__pwaDeferredPrompt = null;
      setIsInstalling(false);
      const info = getClientDeviceInfo();
      if (info.deviceId) {
        recordPwaInstallAction({
          deviceId: info.deviceId,
          platform: info.platform,
          browser: info.browser,
          deviceType: info.deviceType,
        }).catch(() => {});
      }
    };

    window.addEventListener("hc:pwa-prompt-available", handlePromptReadyCustom);
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("hc:pwa-prompt-available", handlePromptReadyCustom);
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleDismiss = () => {
    isDismissedRef.current = true;
    try {
      sessionStorage.setItem(DISMISSAL_KEY, "true");
      localStorage.setItem(DISMISSAL_KEY, Date.now().toString());
    } catch {}
    setIsVisible(false);
    deferredPromptRef.current = null;

    trackEvent("pwa_action", { action: "install_dismissed" });

    const info = getClientDeviceInfo();
    if (info.deviceId) {
      recordPwaPromptAction({
        deviceId: info.deviceId,
        outcome: "dismissed",
        platform: info.platform,
        browser: info.browser,
        deviceType: info.deviceType,
      }).catch(() => {});
    }
  };

  const handleInstallClick = async () => {
    if (isInstalling) return;
    setIsInstalling(true);

    const info = getClientDeviceInfo();
    const promptToUse =
      deferredPromptRef.current || (typeof window !== "undefined" ? window.__pwaDeferredPrompt : null);

    if (promptToUse) {
      try {
        await promptToUse.prompt();
        const choiceResult = await promptToUse.userChoice;
        if (choiceResult.outcome === "accepted") {
          isDismissedRef.current = true;
          try {
            localStorage.setItem(INSTALLED_KEY, "true");
          } catch {}
          setIsVisible(false);
          trackEvent("pwa_action", { action: "install_accepted" });
          if (info.deviceId) {
            recordPwaInstallAction({
              deviceId: info.deviceId,
              platform: info.platform,
              browser: info.browser,
              deviceType: info.deviceType,
            }).catch(() => {});
          }
        } else {
          // If user dismissed the prompt dialog
          isDismissedRef.current = true;
          try {
            sessionStorage.setItem(DISMISSAL_KEY, "true");
            localStorage.setItem(DISMISSAL_KEY, Date.now().toString());
          } catch {}
          setIsVisible(false);
          trackEvent("pwa_action", { action: "install_dismissed" });
          if (info.deviceId) {
            recordPwaPromptAction({
              deviceId: info.deviceId,
              outcome: "dismissed",
              platform: info.platform,
              browser: info.browser,
              deviceType: info.deviceType,
            }).catch(() => {});
          }
        }
      } catch (err) {
        logger.error("PWA install error:", err);
        setIsVisible(false);
      } finally {
        deferredPromptRef.current = null;
        if (typeof window !== "undefined") {
          window.__pwaDeferredPrompt = null;
        }
        setIsInstalling(false);
      }
    } else {
      // Check if iOS Safari
      const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
      if (isIos) {
        setShowIosTip(true);
        setIsInstalling(false);
      } else {
        // Fallback for browsers that don't support beforeinstallprompt directly
        toast.info(
          "Safari ব্রাউজারের Share (শেয়ার) বাটনে ট্যাপ করে 'Add to Home Screen' চাপুন"
        );
        isDismissedRef.current = true;
        try {
          sessionStorage.setItem(DISMISSAL_KEY, "true");
          localStorage.setItem(DISMISSAL_KEY, Date.now().toString());
        } catch {}
        setTimeout(() => {
          setIsVisible(false);
          setIsInstalling(false);
        }, 1500);
      }
    }
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="App Install Banner"
      className="fixed bottom-[calc(4.75rem+var(--safe-area-bottom,env(safe-area-inset-bottom,0px)))] left-3 right-3 sm:left-auto sm:right-4 z-40 max-w-sm min-[992px]:hidden animate-in slide-in-from-bottom-5 duration-300"
    >
      <div className="bg-slate-900/95 dark:bg-slate-900/95 text-white border border-slate-700/80 rounded-2xl p-3 sm:p-3.5 shadow-2xl backdrop-blur-xl relative flex flex-col gap-2.5">
        {/* Top Close Button */}
        <button
          onClick={handleDismiss}
          disabled={isInstalling}
          aria-label="Close installation prompt"
          className="absolute top-2 right-2 p-1 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-lg transition-colors z-10 disabled:opacity-50 cursor-pointer"
        >
          <X className="size-4" />
        </button>

        {/* iOS Instruction Tip Popover */}
        {showIosTip && (
          <div className="p-2.5 bg-emerald-950/90 border border-emerald-500/40 rounded-xl text-xs text-emerald-100 flex items-start gap-2 animate-in fade-in zoom-in-95 duration-200">
            <Share2 className="size-4 shrink-0 text-emerald-400 mt-0.5" />
            <span className="leading-relaxed">
              Safari ব্রাউজারের Share (শেয়ার) বাটনে ট্যাপ করে &apos;Add to Home Screen&apos; চাপুন
            </span>
          </div>
        )}

        <div className="flex items-center gap-2.5 pr-6">
          {/* App Icon */}
          <div className="relative size-10 shrink-0 rounded-xl bg-white border border-emerald-500/40 p-1 flex items-center justify-center shadow-md overflow-hidden">
            <Image
              src="/images/member-card-logo.webp"
              alt="Health Club Logo"
              width={32}
              height={32}
              sizes="32px"
              className="size-8 object-contain"
            />
          </div>

          {/* App Info */}
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold text-white tracking-wide leading-tight truncate">
              হেলথ ক্লাব মোবাইল অ্যাপ
            </h4>
            <p className="text-[11px] text-slate-300 leading-tight mt-0.5 truncate">
              সহজে ডিসকাউন্ট পেতে অ্যাপ ইনস্টল করুন
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center gap-2 pt-0.5">
          <Button
            onClick={handleInstallClick}
            disabled={isInstalling}
            className="flex-1 h-8 sm:h-8.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 rounded-xl text-xs shadow-md border border-emerald-500/30 gap-1.5 justify-center transition-all disabled:opacity-75 cursor-pointer"
          >
            {isInstalling ? (
              <Loader2 className="size-3.5 animate-spin shrink-0" />
            ) : (
              <Download className="size-3.5 shrink-0" />
            )}
            <span>
              {isInstalling ? "প্রসেসিং..." : "ইনস্টল করুন"}
            </span>
          </Button>

          <button
            type="button"
            onClick={handleDismiss}
            disabled={isInstalling}
            className="text-[11px] font-semibold text-slate-400 hover:text-white px-2 py-1 rounded-lg transition-colors cursor-pointer"
          >
            পরে
          </button>
        </div>
      </div>
    </aside>
  );
}
