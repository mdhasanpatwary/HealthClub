"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

interface PricingViewTrackerProps {
  source?: string;
}

export function PricingViewTracker({ source = "membership_page" }: PricingViewTrackerProps) {
  const trackedRef = useRef(false);

  useEffect(() => {
    if (trackedRef.current) return;
    trackedRef.current = true;

    trackEvent("membership_funnel", {
      step: "view_pricing",
      source,
    });
  }, [source]);

  return null;
}
