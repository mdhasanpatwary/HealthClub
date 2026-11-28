import { CallLogInput } from "@/lib/validations/callTracking";
import { trackEvent } from "@/lib/analytics";
import { toEnglishDigits } from "@/lib/doctorChamberUtils";

/**
 * Universal Non-blocking Click-to-Call Tracker.
 * Emits call click telemetry to /api/track/call via fetch(keepalive) with sendBeacon fallback.
 * Never blocks, pauses, or throws errors during the native OS telephone dialer launch.
 */
export function trackCallClick(input: CallLogInput): void {
  if (typeof window === "undefined") return;

  const normalizedPhone = toEnglishDigits(input.phoneNumber || "")
    .trim()
    .replace(/^[,;.\s]+|[,;.\s]+$/g, "");

  const payload: CallLogInput = {
    ...input,
    phoneNumber: normalizedPhone || input.phoneNumber,
    sourcePage: input.sourcePage || window.location.pathname,
  };

  try {
    const jsonString = JSON.stringify(payload);
    let sent = false;

    // Modern standard: fetch with keepalive: true (reliable across all modern mobile & desktop browsers)
    if (typeof fetch === "function") {
      try {
        fetch("/api/track/call", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: jsonString,
          keepalive: true,
        }).catch(() => {});
        sent = true;
      } catch {
        sent = false;
      }
    }

    // Graceful fallback: navigator.sendBeacon
    if (!sent && typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      try {
        const blob = new Blob([jsonString], { type: "text/plain" });
        navigator.sendBeacon("/api/track/call", blob);
      } catch {
        // silent fallback
      }
    }

    // Also dispatch to internal analytics/GA4 logger
    if (payload.entityType === "doctor") {
      trackEvent("doctor_serial_click", {
        doctor_id: payload.entityId || "",
        doctor_name: payload.entityName,
        phone: payload.phoneNumber,
        channel: "call",
        source_component: payload.sourceComponent || "call_tracking",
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

/**
 * Universal Phone Number Copy Tracker.
 * Emits copy telemetry to /api/track/call with a ':copy' sourceComponent suffix
 * and dispatches 'phone_copy_click' to GA4 / internal analytics.
 * Non-blocking, fails gracefully.
 */
export function trackPhoneCopy(input: CallLogInput): void {
  if (typeof window === "undefined") return;

  const normalizedPhone = toEnglishDigits(input.phoneNumber || "")
    .trim()
    .replace(/^[,;.\s]+|[,;.\s]+$/g, "");

  const baseComponent = input.sourceComponent || "copy";
  const sourceComponent = baseComponent.includes(":copy")
    ? baseComponent
    : `${baseComponent}:copy`;

  const payload: CallLogInput = {
    ...input,
    phoneNumber: normalizedPhone || input.phoneNumber,
    sourceComponent,
    sourcePage: input.sourcePage || window.location.pathname,
  };

  try {
    const jsonString = JSON.stringify(payload);
    let sent = false;

    if (typeof fetch === "function") {
      try {
        fetch("/api/track/call", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: jsonString,
          keepalive: true,
        }).catch(() => {});
        sent = true;
      } catch {
        sent = false;
      }
    }

    if (!sent && typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      try {
        const blob = new Blob([jsonString], { type: "text/plain" });
        navigator.sendBeacon("/api/track/call", blob);
      } catch {
        // silent fallback
      }
    }

    // Dispatch to internal analytics / GA4 logger
    trackEvent("phone_copy_click", {
      entity_type: payload.entityType,
      entity_id: payload.entityId || "",
      entity_name: payload.entityName,
      phone: payload.phoneNumber,
      source_component: sourceComponent,
    });
  } catch {
    // Graceful silent fallback
  }
}
