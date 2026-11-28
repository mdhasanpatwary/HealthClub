"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { SafeClientBoundary } from "@/components/common/SafeClientBoundary";
import { handleChunkErrorAutoRecovery } from "@/lib/chunkErrorRecovery";

// Graceful dynamic imports: If an ad-blocker blocks analytics or a chunk fails, resolve to a no-op null component
const InstallAppBanner = dynamic(
  () => import("@/components/layout/InstallAppBanner").catch(() => () => null),
  { ssr: false }
);
const PushNotificationPrompt = dynamic(
  () => import("@/components/pwa/PushNotificationPrompt").catch(() => () => null),
  { ssr: false }
);
const PwaTracker = dynamic(
  () => import("@/components/pwa/PwaTracker").catch(() => () => null),
  { ssr: false }
);
const WebVitalsTracker = dynamic(
  () => import("@/components/analytics/WebVitalsTracker").catch(() => () => null),
  { ssr: false }
);
const Toaster = dynamic(
  () => import("sonner").then((m) => m.Toaster).catch(() => () => null),
  { ssr: false }
);
const Analytics = dynamic(
  () => import("@vercel/analytics/react").then((m) => m.Analytics).catch(() => () => null),
  { ssr: false }
);
const CookieConsentBanner = dynamic(
  () => import("@/components/common/CookieConsentBanner").catch(() => () => null),
  { ssr: false }
);

/**
 * Defers PWA prompts, telemetry trackers, web vitals tracking, toaster, and analytics until
 * the main thread is completely idle after initial page load and user interactivity.
 */
export default function DeferredClientComponents() {
  const [canLoad, setCanLoad] = useState(false);

  useEffect(() => {
    // In development mode on localhost, unregister any leftover service workers from production builds
    if (
      process.env.NODE_ENV === "development" &&
      typeof window !== "undefined" &&
      "serviceWorker" in navigator &&
      (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
    ) {
      navigator.serviceWorker.getRegistrations().then((registrations) => {
        for (const registration of registrations) {
          registration.unregister();
        }
      });
      if ("caches" in window) {
        caches.keys().then((keys) => {
          keys.forEach((key) => caches.delete(key));
        });
      }
    }

    // Global client-side unhandled rejection listener for chunk load errors during navigation
    const handleRejection = (event: PromiseRejectionEvent) => {
      if (handleChunkErrorAutoRecovery(event.reason)) {
        event.preventDefault();
      }
    };
    window.addEventListener("unhandledrejection", handleRejection);

    let idleCallbackId: number | null = null;
    let fallbackTimer: NodeJS.Timeout | null = null;

    // Schedule background components when the main thread is completely idle,
    // avoiding freezing the main thread on the user's first touch/click (preserves INP).
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const idleWindow = window as unknown as {
        requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback: (id: number) => void;
      };
      idleCallbackId = idleWindow.requestIdleCallback(() => setCanLoad(true), { timeout: 3500 });
    } else {
      fallbackTimer = setTimeout(() => setCanLoad(true), 3000);
    }

    return () => {
      window.removeEventListener("unhandledrejection", handleRejection);
      if (idleCallbackId !== null && typeof window !== "undefined" && "cancelIdleCallback" in window) {
        (window as unknown as { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleCallbackId);
      }
      if (fallbackTimer !== null) {
        clearTimeout(fallbackTimer);
      }
    };
  }, []);

  if (!canLoad) return null;

  return (
    <SafeClientBoundary fallback={null} boundaryName="DeferredClientComponents" silent>
      <PwaTracker />
      <InstallAppBanner />
      <PushNotificationPrompt />
      <WebVitalsTracker />
      <Toaster richColors position="top-right" />
      <CookieConsentBanner />
      <Analytics />
    </SafeClientBoundary>
  );
}
