"use client";

import { useEffect, useRef } from "react";
import { touchMemberActivityAction } from "@/app/actions/memberActivityActions";

/**
 * Lightweight background heartbeat that updates the member's last online timestamp
 * while they are actively navigating or browsing the dashboard.
 */
export function MemberActivityTracker() {
  const lastTouchRef = useRef<number>(0);

  useEffect(() => {
    const triggerTouch = () => {
      // Abort heartbeat when tab is hidden to prevent unnecessary background DB writes
      if (typeof document !== "undefined" && document.visibilityState === "hidden") {
        return;
      }
      const now = Date.now();
      // Client-side debounce to prevent redundant network invocations (minimum 60s)
      if (now - lastTouchRef.current < 60_000) {
        return;
      }
      lastTouchRef.current = now;
      touchMemberActivityAction().catch(() => {});
    };

    // Initial ping on load
    triggerTouch();

    // Heartbeat every 5 minutes while active tab remains open
    const interval = setInterval(triggerTouch, 5 * 60 * 1000);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        triggerTouch();
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return null;
}
