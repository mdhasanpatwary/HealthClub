"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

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
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const defaultSlotId =
    format === "horizontal"
      ? process.env.NEXT_PUBLIC_ADSENSE_HORIZONTAL_SLOT_ID || "1832835614"
      : process.env.NEXT_PUBLIC_ADSENSE_SIDEBAR_SLOT_ID || "4274417695";

  const resolvedSlotId = slotId || defaultSlotId;

  // Adaptive CLS-shielding min-height based on format prop & viewport
  const getAdaptiveHeightClass = () => {
    switch (format) {
      case "horizontal":
        return "min-h-[100px] sm:min-h-[90px]";
      case "rectangle":
        return "min-h-[250px] sm:min-h-[280px]";
      case "vertical":
        return "min-h-[250px] sm:min-h-[600px]";
      case "fluid":
      case "auto":
      default:
        // In-article and auto responsive units reserve 250px on mobile and 280px on desktop
        return "min-h-[250px] sm:min-h-[280px]";
    }
  };


  useEffect(() => {
    // Only execute on client once per component mount after mounted is true
    if (typeof window === "undefined" || !mounted || pushedRef.current) return;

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
  }, [mounted]);

  const clientId =
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-3672381743272178";

  return (
    <aside
      aria-label={label}
      className={`adsense-wrapper my-6 flex flex-col items-center justify-center overflow-hidden w-full ${getAdaptiveHeightClass()} ${className}`}
    >
      <div className="w-full text-center mb-1">
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground/60 select-none">
          {label}
        </span>
      </div>
      {mounted ? (
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{
            display: "block",
            minHeight: format === "horizontal" ? "90px" : "250px",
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
          suppressHydrationWarning
        />
      ) : (
        <div
          className="w-full"
          style={{
            minHeight: format === "horizontal" ? "90px" : "250px",
            ...style,
          }}
          aria-hidden="true"
        />
      )}
    </aside>
  );
}
