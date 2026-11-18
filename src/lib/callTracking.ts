import { CallLogInput } from "@/lib/validations/callTracking";
import { trackEvent } from "@/lib/analytics";

/**
 * Universal Non-blocking Click-to-Call Tracker.
 * Emits call click telemetry to /api/track/call via sendBeacon/fetch(keepalive).
 * Never blocks, pauses, or throws errors during the native OS telephone dialer launch.
 */
export function trackCallClick(input: CallLogInput): void {
  if (typeof window === "undefined") return;

  const payload: CallLogInput = {
    ...input,
    sourcePage: input.sourcePage || window.location.pathname,
  };

  try {
    const jsonString = JSON.stringify(payload);
    let beaconSent = false;

    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      try {
        const blob = new Blob([jsonString], { type: "application/json" });
        beaconSent = navigator.sendBeacon("/api/track/call", blob);
      } catch {
        beaconSent = false;
      }
    }

    if (!beaconSent) {
      fetch("/api/track/call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: jsonString,
        keepalive: true,
      }).catch(() => {});
    }

    // Also dispatch to internal analytics/GA4 logger
    if (payload.entityType === "doctor") {
      trackEvent("doctor_serial_click", {
        doctor_id: payload.entityId || "",
        doctor_name: payload.entityName,
        phone: payload.phoneNumber,
      });
    } else if (payload.entityType === "hospital" || payload.entityType === "diagnostic") {
      trackEvent("hospital_contact_click", {
        partner_id: payload.entityId || "",
        partner_name: payload.entityName,
        phone: payload.phoneNumber,
      });
    }
  } catch {
    // Graceful silent fallback
  }
}
