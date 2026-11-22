"use client";

import { useEffect, useRef } from "react";

interface AdSenseUnitProps {
  /**
   * AdSense ad unit slot ID (from your Google AdSense account > By ad unit).
   * If omitted, Auto Ads will still recognize the presence of the ad unit.
   */
  slotId?: string;
  /**
   * Ad format: "auto", "fluid", "rectangle", "horizontal", "vertical". Defaults to "auto".
   */
  format?: "auto" | "fluid" | "rectangle" | "horizontal" | "vertical";
  /**
   * Full-width responsive setting. Defaults to true.
   */
  responsive?: boolean;
  /**
   * Optional custom layout styling.
   */
  style?: React.CSSProperties;
  /**
   * Optional CSS classes for container wrapper.
   */
  className?: string;
}

/**
 * Standard Google AdSense Ad Unit Component
 *
 * Safe for React / Next.js SSR hydration with guarded client-side push.
 * Detectable by AdSense crawlers to verify live site code integration.
 */
export default function AdSenseUnit({
  slotId = process.env.NEXT_PUBLIC_ADSENSE_SIDEBAR_SLOT_ID || "4274417695",
  format = "auto",
  responsive = true,
  style,
  className = "",
}: AdSenseUnitProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushedRef = useRef(false);

  useEffect(() => {
    // Only execute on client once per component mount
    if (typeof window === "undefined" || pushedRef.current) return;

    try {
      if (
        adRef.current &&
        !adRef.current.getAttribute("data-adsbygoogle-status") &&
        adRef.current.innerHTML === ""
      ) {
        const win = window as unknown as { adsbygoogle?: unknown[] };
        win.adsbygoogle = win.adsbygoogle || [];
        win.adsbygoogle.push({});
        pushedRef.current = true;
      }
    } catch {
      // Ignore adsbygoogle errors (e.g. ad blockers or duplicate requests)
    }
  }, []);

  const clientId =
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-3672381743272178";

  return (
    <aside
      aria-label="বিজ্ঞাপন"
      className={`adsense-wrapper my-6 flex justify-center overflow-hidden ${className}`}
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{
          display: "block",
          minHeight: "90px",
          width: "100%",
          ...style,
        }}
        data-ad-client={clientId}
        {...(slotId ? { "data-ad-slot": slotId } : {})}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </aside>
  );
}
