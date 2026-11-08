"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { getClientDeviceInfo, ClientDeviceInfo } from "@/lib/pwaTelemetry";
import { recordPwaPromptAction, recordPwaInstallAction } from "@/app/actions/pwaActions";
import { trackEvent } from "@/lib/analytics";
import { logger } from "@/lib/logger";

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

declare global {
  interface Window {
    __pwaDeferredPrompt?: BeforeInstallPromptEvent | null;
  }
}

export const DISMISSAL_KEY = "hc_app_prompt_dismissed_at";
export const INSTALLED_KEY = "hc_app_installed";

export interface UsePwaInstallReturn {
  isInstalled: boolean;
  isInstallable: boolean;
  isIos: boolean;
  isInAppBrowser: boolean;
  isInstalling: boolean;
  deviceInfo: ClientDeviceInfo | null;
  triggerInstall: () => Promise<"accepted" | "dismissed" | "manual_guide">;
  clearDismissal: () => void;
}

const noopSubscribe = () => () => {};
const promptSubscribers = new Set<() => void>();
const installedSubscribers = new Set<() => void>();

function notifyPromptSubscribers() {
  promptSubscribers.forEach((cb) => cb());
}

function notifyInstalledSubscribers() {
  installedSubscribers.forEach((cb) => cb());
}

function subscribeInstalled(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  installedSubscribers.add(callback);

  const media = window.matchMedia("(display-mode: standalone)");
  const handleMediaChange = () => callback();
  const handleAppInstalled = () => {
    callback();
  };

  window.addEventListener("appinstalled", handleAppInstalled);
  media.addEventListener?.("change", handleMediaChange);

  return () => {
    installedSubscribers.delete(callback);
    window.removeEventListener("appinstalled", handleAppInstalled);
    media.removeEventListener?.("change", handleMediaChange);
  };
}

function getInstalledSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as unknown as { standalone?: boolean }).standalone === true ||
    localStorage.getItem(INSTALLED_KEY) === "true"
  );
}

function getIosSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  const ua = navigator.userAgent || "";
  return (
    /iphone|ipad|ipod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

function getInAppBrowserSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  const ua = navigator.userAgent || "";
  return /FBAN|FBAV|FB_IAB|FB4A|FBIOS|Instagram|Barcelon/i.test(ua);
}

let cachedDeviceInfo: ClientDeviceInfo | null = null;
function getDeviceInfoSnapshot(): ClientDeviceInfo | null {
  if (typeof window === "undefined") return null;
  if (!cachedDeviceInfo) {
    cachedDeviceInfo = getClientDeviceInfo();
  }
  return cachedDeviceInfo;
}

function subscribePrompt(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  promptSubscribers.add(callback);

  const handlePrompt = (e: Event) => {
    e.preventDefault();
    window.__pwaDeferredPrompt = e as BeforeInstallPromptEvent;
    callback();
  };
  const handleReady = () => callback();
  const handleInstalled = () => {
    window.__pwaDeferredPrompt = null;
    callback();
  };

  window.addEventListener("beforeinstallprompt", handlePrompt);
  window.addEventListener("hc:pwa-prompt-available", handleReady);
  window.addEventListener("appinstalled", handleInstalled);

  return () => {
    promptSubscribers.delete(callback);
    window.removeEventListener("beforeinstallprompt", handlePrompt);
    window.removeEventListener("hc:pwa-prompt-available", handleReady);
    window.removeEventListener("appinstalled", handleInstalled);
  };
}

function getPromptSnapshot(): BeforeInstallPromptEvent | null {
  if (typeof window === "undefined") return null;
  return window.__pwaDeferredPrompt ?? null;
}

export function usePwaInstall(): UsePwaInstallReturn {
  const isInstalled = useSyncExternalStore(subscribeInstalled, getInstalledSnapshot, () => false);
  const isIos = useSyncExternalStore(noopSubscribe, getIosSnapshot, () => false);
  const isInAppBrowser = useSyncExternalStore(noopSubscribe, getInAppBrowserSnapshot, () => false);
  const deviceInfo = useSyncExternalStore(noopSubscribe, getDeviceInfoSnapshot, () => null);
  const deferredPrompt = useSyncExternalStore(subscribePrompt, getPromptSnapshot, () => null);

  const [isInstalling, setIsInstalling] = useState(false);

  // Clear dismissal record helper
  const clearDismissal = useCallback(() => {
    if (typeof window === "undefined") return;
    try {
      sessionStorage.removeItem(DISMISSAL_KEY);
      localStorage.removeItem(DISMISSAL_KEY);
    } catch {
      // storage unavailable
    }
  }, []);

  // Listen for app installation event strictly for telemetry/storage side effects
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleAppInstalled = () => {
      try {
        localStorage.setItem(INSTALLED_KEY, "true");
      } catch {
        // storage unavailable
      }
      notifyInstalledSubscribers();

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

    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const triggerInstall = useCallback(async (): Promise<"accepted" | "dismissed" | "manual_guide"> => {
    if (isInstalling) return "manual_guide";

    const promptToUse = deferredPrompt || (typeof window !== "undefined" ? window.__pwaDeferredPrompt : null);
    const info = deviceInfo || getClientDeviceInfo();

    if (!promptToUse) {
      return "manual_guide";
    }

    setIsInstalling(true);

    try {
      await promptToUse.prompt();
      const choice = await promptToUse.userChoice;

      if (choice.outcome === "accepted") {
        try {
          localStorage.setItem(INSTALLED_KEY, "true");
        } catch {}
        notifyInstalledSubscribers();
        trackEvent("pwa_action", { action: "install_accepted" });
        if (info.deviceId) {
          recordPwaInstallAction({
            deviceId: info.deviceId,
            platform: info.platform,
            browser: info.browser,
            deviceType: info.deviceType,
          }).catch(() => {});
        }
        return "accepted";
      } else {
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
        return "dismissed";
      }
    } catch (err) {
      logger.error("Error triggering PWA prompt:", err);
      return "manual_guide";
    } finally {
      setIsInstalling(false);
      if (typeof window !== "undefined") {
        window.__pwaDeferredPrompt = null;
      }
      notifyPromptSubscribers();
    }
  }, [deferredPrompt, deviceInfo, isInstalling]);

  return {
    isInstalled,
    isInstallable: Boolean(deferredPrompt || (typeof window !== "undefined" && window.__pwaDeferredPrompt)),
    isIos,
    isInAppBrowser,
    isInstalling,
    deviceInfo,
    triggerInstall,
    clearDismissal,
  };
}
