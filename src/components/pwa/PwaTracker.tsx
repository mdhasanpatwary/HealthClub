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

      // Check for Service Worker updates when app becomes visible or gains focus
      const checkForUpdates = () => {
        if (typeof document !== "undefined" && document.visibilityState === "visible") {
          navigator.serviceWorker.getRegistration().then((reg) => {
            if (reg) {
              reg.update().catch(() => {});
            }
          }).catch(() => {});
        }
      };

      document.addEventListener("visibilitychange", checkForUpdates);
      window.addEventListener("focus", checkForUpdates);

      removeSwListeners = () => {
        navigator.serviceWorker.removeEventListener("controllerchange", handleControllerChange);
        document.removeEventListener("visibilitychange", checkForUpdates);
        window.removeEventListener("focus", checkForUpdates);
      };
    }

    return () => {
      window.removeEventListener("appinstalled", handleAppInstalled);
      removeSwListeners();
    };
  }, []);

  return null;
}
