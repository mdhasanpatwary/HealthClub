"use client";

import { useEffect } from "react";
import { getClientDeviceInfo, sendPwaSessionPing } from "@/lib/pwaTelemetry";
import { recordPwaInstallAction } from "@/app/actions/pwaActions";
import { authStore } from "@/services/authStore";

const INSTALLED_KEY = "hc_app_installed";

export default function PwaTracker() {
  useEffect(() => {
    // 1. Initial Session Ping (strictly for installed standalone PWA users to eliminate serverless compute invocations)
    const info = getClientDeviceInfo();
    if (info.isStandalone) {
      const currentUser = authStore.getCurrentUser();
      const currentPartner = authStore.getCurrentPartner();
      const activeUserId = currentUser?.id || currentPartner?.id || undefined;

      sendPwaSessionPing(activeUserId);
    }

    // 2. Global listener for native PWA installation event
    const handleAppInstalled = () => {
      try {
        localStorage.setItem(INSTALLED_KEY, "true");
      } catch {
        // storage disabled
      }

      const currentUser = authStore.getCurrentUser();
      const currentPartner = authStore.getCurrentPartner();
      const activeUserId = currentUser?.id || currentPartner?.id || undefined;

      const currentInfo = getClientDeviceInfo();
      if (currentInfo.deviceId) {
        recordPwaInstallAction({
          deviceId: currentInfo.deviceId,
          platform: currentInfo.platform,
          browser: currentInfo.browser,
          deviceType: currentInfo.deviceType,
          userId: activeUserId,
        }).catch(() => {});
      }
    };

    window.addEventListener("appinstalled", handleAppInstalled);

    // 3. Service Worker Auto-Update & Controller-Change Listener (breaks stale PWA cache loops)
    let removeSwListeners = () => {};
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      let refreshing = false;
      const handleControllerChange = () => {
        if (!refreshing) {
          refreshing = true;
          window.location.reload();
        }
      };

      navigator.serviceWorker.addEventListener("controllerchange", handleControllerChange);

      // Check for Service Worker updates at most once every 6 hours to avoid hammering /sw.js origin
      const SW_CHECK_KEY = "hc_sw_last_update_check";
      const SW_CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000;
      const checkForUpdates = () => {
        if (typeof document !== "undefined" && document.visibilityState === "visible") {
          try {
            const lastCheck = parseInt(localStorage.getItem(SW_CHECK_KEY) || "0", 10);
            if (!isNaN(lastCheck) && Date.now() - lastCheck < SW_CHECK_INTERVAL_MS) {
              return;
            }
            localStorage.setItem(SW_CHECK_KEY, String(Date.now()));
          } catch {
            // ignore storage errors
          }
          navigator.serviceWorker.getRegistration().then((reg) => {
            if (reg) {
              reg.update().catch(() => {});
            }
          }).catch(() => {});
        }
      };

      document.addEventListener("visibilitychange", checkForUpdates);

      removeSwListeners = () => {
        navigator.serviceWorker.removeEventListener("controllerchange", handleControllerChange);
        document.removeEventListener("visibilitychange", checkForUpdates);
      };
    }

    return () => {
      window.removeEventListener("appinstalled", handleAppInstalled);
      removeSwListeners();
    };
  }, []);

  return null;
}
