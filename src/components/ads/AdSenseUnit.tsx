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
   * Optional AdSense layout (e.g. "in-article" for native in-article responsive units)
   */
  layout?: string;
  /**
   * Optional AdSense layout key (e.g. for In-feed units)
   */
  layoutKey?: string;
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
  /**
   * Screen reader / accessibility label. Defaults to "বিজ্ঞাপন".
   */
  label?: string;
}

/**
 * Standard Google AdSense Ad Unit Component
 *
 * Safe for React / Next.js SSR hydration with guarded client-side push.
 * Detectable by AdSense crawlers to verify live site code integration.
 */
export default function AdSenseUnit({
  slotId,
  format = "auto",
  layout,
  layoutKey,
  responsive = true,
  style,
  className = "",
  label = "বিজ্ঞাপন",
}: AdSenseUnitProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushedRef = useRef(false);

  const defaultSlotId =
    format === "horizontal"
      ? process.env.NEXT_PUBLIC_ADSENSE_HORIZONTAL_SLOT_ID || "1832835614"
      : process.env.NEXT_PUBLIC_ADSENSE_SIDEBAR_SLOT_ID || "4274417695";

  const resolvedSlotId = slotId || defaultSlotId;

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
      aria-label={label}
      className={`adsense-wrapper my-6 flex flex-col items-center justify-center overflow-hidden w-full ${className}`}
    >
      <div className="w-full text-center mb-1">
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground/60 select-none">
          {label}
        </span>
      </div>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{
          display: "block",
          minHeight: "90px",
          width: "100%",
          textAlign: "center",
          ...style,
        }}
        data-ad-client={clientId}
        {...(resolvedSlotId ? { "data-ad-slot": resolvedSlotId } : {})}
        data-ad-format={format}
        {...(layout ? { "data-ad-layout": layout } : {})}
        {...(layoutKey ? { "data-ad-layout-key": layoutKey } : {})}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </aside>
  );
}
