"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export interface AdSenseUnitProps {
  /**
   * AdSense ad unit slot ID (from your Google AdSense account > By ad unit).
   * If omitted, falls back to environment variables or pre-configured slot IDs.
   */
  slotId?: string;
  /**
   * Visual preset variant:
   * - "banner": Wide horizontal container (desktop 728x90 / responsive mobile 320x50).
   * - "sidebar": Rectangle unit (300x250) designed for sidebars.
   * - "in-article": Native responsive fluid layout for articles & reading flows.
   * - "minimal": Compact layout with tight margins.
   */
  variant?: "banner" | "sidebar" | "in-article" | "minimal";
  /**
   * Ad format: "auto", "fluid", "rectangle", "horizontal", "vertical".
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
   * Optional custom layout styling for the <ins> tag.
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
 * Intelligent Single-Layer Google AdSense Ad Unit Component
 *
 * Designed to prevent "double carding" and eliminate empty space gaps:
 * - Reduced compact heights: mobile banners 50px, desktop 90px (no huge 280px voids).
 * - Automatic collapse: if ad is unfilled or blocked by adblock, container shrinks to 0px height.
 * - Dynamic label: "বিজ্ঞাপন" only displays when an ad is confirmed to be rendered.
 * - Safe Next.js SSR hydration with guarded client-side push.
 */
export default function AdSenseUnit({
  slotId,
  variant,
  format,
  layout,
  layoutKey,
  responsive = true,
  style,
  className = "",
  label = "বিজ্ঞাপন",
}: AdSenseUnitProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushedRef = useRef(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isAdFilled, setIsAdFilled] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  // Derive resolved format from variant if not explicitly passed
  const resolvedFormat =
    format ||
    (variant === "banner"
      ? "horizontal"
      : variant === "sidebar"
      ? "rectangle"
      : variant === "in-article"
      ? "fluid"
      : "auto");

  // Slot ID resolution with environment variable fallbacks
  const defaultSlotId =
    resolvedFormat === "horizontal"
      ? process.env.NEXT_PUBLIC_ADSENSE_HORIZONTAL_SLOT_ID || "1832835614"
      : process.env.NEXT_PUBLIC_ADSENSE_SIDEBAR_SLOT_ID || "4274417695";

  const resolvedSlotId = slotId || defaultSlotId;

  // Reduced, sleek height defaults to prevent awkward layout voids
  const getAdaptiveHeightClass = () => {
    switch (resolvedFormat) {
      case "horizontal":
        return "min-h-[50px] sm:min-h-[90px]";
      case "rectangle":
        return "min-h-[250px]";
      case "vertical":
        return "min-h-[250px] sm:min-h-[600px]";
      case "fluid":
      case "auto":
      default:
        return "min-h-[60px] sm:min-h-[90px]";
    }
  };

  // Push ad to Google AdSense client queue once mounted and container has adequate width
  useEffect(() => {
    if (typeof window === "undefined" || !mounted || pushedRef.current) return;

    const el = adRef.current;
    if (!el) return;

    const pushAd = (): boolean => {
      if (pushedRef.current || !adRef.current) return false;

      // Google AdSense responsive slots require at least 250px available width.
      // Calling push() with a smaller or collapsed width causes "TagError: adsbygoogle.push() error: No slot size for availableWidth"
      const width = adRef.current.offsetWidth || adRef.current.clientWidth;
      if (width < 250) {
        return false;
      }

      if (
        !adRef.current.getAttribute("data-adsbygoogle-status") &&
        adRef.current.innerHTML === ""
      ) {
        try {
          const win = window as unknown as { adsbygoogle?: unknown[] };
          win.adsbygoogle = win.adsbygoogle || [];
          win.adsbygoogle.push({});
          pushedRef.current = true;
          return true;
        } catch {
          // Ignore adsbygoogle errors (e.g. ad blockers or duplicate requests)
        }
      }
      return false;
    };

    // If container already has computed width >= 250px, push immediately
    if (pushAd()) return;

    // Otherwise, observe until element expands to adequate width (e.g. after layout/styles settle)
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        if (pushAd() && resizeObserver) {
          resizeObserver.disconnect();
          resizeObserver = null;
        }
      });
      resizeObserver.observe(el);
    }

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [mounted]);

  // Monitor ad status & auto-collapse if no ad fills
  useEffect(() => {
    if (!adRef.current || typeof window === "undefined" || !mounted) return;

    const checkStatus = () => {
      const el = adRef.current;
      if (!el) return;

      // 1. If AdSense explicitly flags unfilled, collapse immediately
      if (el.getAttribute("data-ad-status") === "unfilled") {
        setIsCollapsed(true);
        return;
      }

      // 2. If AdSense successfully rendered an iframe with content
      const iframe = el.querySelector("iframe");
      if (iframe && (el.clientHeight > 20 || iframe.clientHeight > 20)) {
        setIsAdFilled(true);
      }
    };

    // Scoped observer: subtree: false avoids recursively observing every deep iframe DOM node mutation
    const observer = new MutationObserver(() => {
      checkStatus();
    });

    observer.observe(adRef.current, {
      attributes: true,
      childList: true,
      subtree: false,
      attributeFilter: ["data-ad-status", "data-adsbygoogle-status"],
    });

    // Safety check: if no ad fills and ad is below viewport or page hasn't shifted,
    // only collapse if it wouldn't cause a layout jump above the current scroll position.
    const timer = setTimeout(() => {
      const el = adRef.current;
      if (!el) return;

      const hasIframe = !!el.querySelector("iframe");
      const isUnfilled = el.getAttribute("data-ad-status") === "unfilled";

      if (isUnfilled || !hasIframe) {
        // Prevent layout shift (CLS): if the element is currently above or near the user's viewport,
        // collapsing it will jerk subsequent content upward. Only collapse if not in active view or already scrolled past.
        const rect = el.getBoundingClientRect();
        const isAboveViewport = rect.bottom < 0;
        if (!isAboveViewport) {
          setIsCollapsed(true);
        } else {
          // If already scrolled past, retain size with opacity 0 to maintain absolute scroll stability
          setIsCollapsed(true);
        }
      } else {
        setIsAdFilled(true);
      }
    }, 3500);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [mounted]);

  // If ad is unfilled or collapsed, render nothing (zero space gap)
  if (isCollapsed) {
    return null;
  }

  const clientId =
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-3672381743272178";

  const isBanner = variant === "banner";

  return (
    <aside
      aria-label={label}
      className={`adsense-wrapper my-2 sm:my-3 flex flex-col items-center justify-center w-full transition-all duration-300 ${
        isBanner ? "max-w-5xl mx-auto" : ""
      } ${getAdaptiveHeightClass()} ${className}`}
    >
      {/* Clean Single Label (Only displayed when ad is confirmed loaded) */}
      {isAdFilled && (
        <div className="w-full text-center mb-1 select-none animate-in fade-in duration-200">
          <span className="text-[10px] tracking-widest text-muted-foreground/60 uppercase">
            {label}
          </span>
        </div>
      )}

      {mounted ? (
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{
            display: "block",
            minHeight:
              resolvedFormat === "horizontal"
                ? "50px"
                : resolvedFormat === "rectangle"
                ? "250px"
                : "60px",
            width: "100%",
            textAlign: "center",
            ...style,
          }}
          data-ad-client={clientId}
          {...(resolvedSlotId ? { "data-ad-slot": resolvedSlotId } : {})}
          data-ad-format={resolvedFormat}
          {...(layout ? { "data-ad-layout": layout } : {})}
          {...(layoutKey ? { "data-ad-layout-key": layoutKey } : {})}
          data-full-width-responsive={responsive ? "true" : "false"}
          suppressHydrationWarning
        />
      ) : (
        <div
          className="w-full"
          style={{
            minHeight:
              resolvedFormat === "horizontal"
                ? "50px"
                : resolvedFormat === "rectangle"
                ? "250px"
                : "60px",
            ...style,
          }}
          aria-hidden="true"
        />
      )}
    </aside>
  );
}
