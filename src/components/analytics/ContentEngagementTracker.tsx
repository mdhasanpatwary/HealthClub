"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

interface ContentEngagementTrackerProps {
  contentType: "blog" | "health_tip" | "symptom" | "test" | "medicine";
  slug: string;
  title?: string;
  category?: string;
}

export function ContentEngagementTracker({
  contentType,
  slug,
  title,
  category,
}: ContentEngagementTrackerProps) {
  const trackedViewRef = useRef(false);
  const scroll50Ref = useRef(false);
  const scroll90Ref = useRef(false);

  useEffect(() => {
    // 1. Dispatch content_view once
    if (!trackedViewRef.current) {
      trackedViewRef.current = true;
      trackEvent("content_view", {
        content_type: contentType,
        slug,
        title,
        category,
      });

      // Also fire legacy health_tip_view for backward compatibility with existing health tips funnel
      if (contentType === "health_tip") {
        trackEvent("health_tip_view", {
          slug,
          title: title || slug,
          category: category || "general",
        });
      }
    }

    // 2. Measure scroll engagement milestones (50% and 90%)
    const startTime = Date.now();
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        ticking = false;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (scrollHeight <= 0) return;

        const scrollPercentage = Math.round((scrollTop / scrollHeight) * 100);

        if (!scroll50Ref.current && scrollPercentage >= 50) {
          scroll50Ref.current = true;
          const timeOnPage = Math.round((Date.now() - startTime) / 1000);
          trackEvent("content_engaged", {
            content_type: contentType,
            slug,
            scroll_depth: 50,
            time_on_page: timeOnPage,
          });
        }

        if (!scroll90Ref.current && scrollPercentage >= 90) {
          scroll90Ref.current = true;
          const timeOnPage = Math.round((Date.now() - startTime) / 1000);
          trackEvent("content_engaged", {
            content_type: contentType,
            slug,
            scroll_depth: 90,
            time_on_page: timeOnPage,
          });
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [contentType, slug, title, category]);

  return null;
}
