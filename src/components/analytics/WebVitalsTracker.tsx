"use client";

import { useReportWebVitals } from "next/web-vitals";
import { logger } from "@/lib/logger";
import { trackEvent } from "@/lib/analytics";

export default function WebVitalsTracker() {
  useReportWebVitals((metric) => {
    // Log in development
    if (process.env.NODE_ENV === "development") {
      logger.debug(`[Web Vitals] ${metric.name}:`, {
        value: metric.value,
        rating: metric.rating,
        id: metric.id,
      });
    }

    // Safely dispatch Web Vitals metrics to GA4 and dataLayer
    try {
      trackEvent("web_vitals", {
        metric_name: metric.name,
        // CLS is a floating-point score (e.g. 0.05); multiplied by 1000 for integer precision in GA4 custom metrics
        value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
        rating: metric.rating,
        metric_id: metric.id,
        navigation_type: metric.navigationType,
      });
    } catch {
      // Non-blocking telemetry protection
    }
  });

  return null;
}
