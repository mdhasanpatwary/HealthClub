"use client";

import { recordPwaSessionAction, recordPwaInstallAction } from "@/app/actions/pwaActions";
import { trackEvent } from "@/lib/analytics";

const DEVICE_ID_KEY = "hc_pwa_device_id";
const SESSION_PINGED_KEY = "hc_pwa_session_pinged_at";
const INSTALLED_FLAG_KEY = "hc_app_installed";
const PWA_PING_THROTTLE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days throttle

let hasRecordedInstallInSession = false;

export interface ClientDeviceInfo {
  deviceId: string;
  platform: string;
  browser: string;
  deviceType: "mobile" | "tablet" | "desktop";
  isStandalone: boolean;
}

/**
 * Generates a persistent anonymous device identifier.
 */
export function getOrCreateDeviceId(): string {
  if (typeof window === "undefined") return "";

  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    id = `dev_${crypto.randomUUID()}`;
    try {
      localStorage.setItem(DEVICE_ID_KEY, id);
    } catch {
      // Storage unavailable or quota exceeded
    }
  }
  return id;
}

/**
 * Detects current device environment details.
 */
export function getClientDeviceInfo(): ClientDeviceInfo {
  if (typeof window === "undefined") {
    return {
      deviceId: "",
      platform: "Other",
      browser: "Other",
      deviceType: "mobile",
      isStandalone: false,
    };
  }

  const userAgent = navigator.userAgent || "";
  const deviceId = getOrCreateDeviceId();

  // 1. Platform Detection
  let platform = "Other";
  if (/android/i.test(userAgent)) {
    platform = "Android";
  } else if (/iphone|ipad|ipod/i.test(userAgent)) {
    platform = "iOS";
  } else if (/windows/i.test(userAgent)) {
    platform = "Windows";
  } else if (/macintosh|mac os x/i.test(userAgent)) {
    platform = "macOS";
  } else if (/linux/i.test(userAgent)) {
    platform = "Linux";
  }

  // 2. Browser Detection
  let browser = "Other";
  if (/samsungbrowser/i.test(userAgent)) {
    browser = "Samsung Internet";
  } else if (/edg/i.test(userAgent)) {
    browser = "Edge";
  } else if (/opr\//i.test(userAgent) || /opera/i.test(userAgent)) {
    browser = "Opera";
  } else if (/chrome|crios/i.test(userAgent)) {
    browser = "Chrome";
  } else if (/safari/i.test(userAgent) && !/chrome|crios|android/i.test(userAgent)) {
    browser = "Safari";
  } else if (/firefox|fxios/i.test(userAgent)) {
    browser = "Firefox";
  }

  // 3. Device Type Detection
  let deviceType: "mobile" | "tablet" | "desktop" = "desktop";
  const isTablet = /(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))|kindle|playbook|silk)/i.test(userAgent);
  const isMobile = /mobile|iphone|ipod|android.*mobile|blackberry|iemobile|opera mini/i.test(userAgent);

  if (isTablet) {
    deviceType = "tablet";
  } else if (isMobile || (typeof window !== "undefined" && window.matchMedia?.("(max-width: 767px)").matches)) {
    deviceType = "mobile";
  }

  // 4. Standalone Mode Detection
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as unknown as { standalone?: boolean }).standalone === true ||
    localStorage.getItem(INSTALLED_FLAG_KEY) === "true";

  return {
    deviceId,
    platform,
    browser,
    deviceType,
    isStandalone,
  };
}

/**
 * Sends a lightweight telemetry heartbeat strictly for installed PWA standalone mode.
 * Eliminates automatic Server Action POST compute invocations for standard browser visitors.
 * Throttled to once every 7 days per device using persistent storage.
 */
export async function sendPwaSessionPing(userId?: string): Promise<void> {
  if (typeof window === "undefined") return;

  const info = getClientDeviceInfo();
  // 1. Strictly restrict session telemetry to installed PWA standalone mode.
  // Standard browser visitors will NEVER trigger server action compute invocations.
  if (!info.deviceId || !info.isStandalone) return;

  const now = Date.now();
  let lastPingStr: string | null = null;
  try {
    lastPingStr = localStorage.getItem(SESSION_PINGED_KEY);
  } catch {
    // LocalStorage might be disabled or restricted
  }

  if (lastPingStr) {
    const elapsed = now - parseInt(lastPingStr, 10);
    // Throttle to 7 days
    if (elapsed < PWA_PING_THROTTLE_MS) {
      return;
    }
  }

  try {
    try {
      localStorage.setItem(SESSION_PINGED_KEY, now.toString());
    } catch {
      // Storage unavailable or quota exceeded
    }

    await recordPwaSessionAction({
      deviceId: info.deviceId,
      platform: info.platform,
      browser: info.browser,
      deviceType: info.deviceType,
      isStandalone: true,
      userId,
    });
  } catch {
    // Fail silently so as not to interrupt user navigation
  }
}

/**
 * Deduplicated PWA installation recorder.
 * Ensures recordPwaInstallAction and trackEvent("pwa_action", { action: "install_accepted" })
 * fire exactly once per installation across prompt acceptance, usePwaInstall, InstallAppBanner,
 * and the window "appinstalled" event.
 */
export function recordPwaInstallOnce(userId?: string): boolean {
  if (typeof window === "undefined") return false;
  if (hasRecordedInstallInSession) return false;

  try {
    if (localStorage.getItem("hc_pwa_install_recorded") === "true") {
      return false;
    }
  } catch {
    // LocalStorage might be disabled or restricted
  }

  hasRecordedInstallInSession = true;

  try {
    localStorage.setItem(INSTALLED_FLAG_KEY, "true");
    localStorage.setItem("hc_pwa_install_recorded", "true");
  } catch {
    // Storage unavailable
  }

  // 1. Dispatch analytics event once
  try {
    trackEvent("pwa_action", { action: "install_accepted" });
  } catch {
    // Analytics fallback
  }

  // 2. Persist install record to database once
  const info = getClientDeviceInfo();
  if (info.deviceId) {
    recordPwaInstallAction({
      deviceId: info.deviceId,
      platform: info.platform,
      browser: info.browser,
      deviceType: info.deviceType,
      userId,
    }).catch(() => {});
  }

  return true;
}
