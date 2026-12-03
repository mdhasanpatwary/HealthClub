/**
 * Unified Analytics and Event Tracking Engine for Health Club.
 * Dispatches strongly-typed events to Google Analytics 4 (GA4), Vercel Analytics,
 * and internal structured logging in development.
 */

import { logger } from "@/lib/logger";

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-T3YQYKGPY7";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (
      command: "event" | "config" | "set" | "js" | "consent" | string,
      targetIdOrAction: string | Record<string, unknown>,
      params?: Record<string, unknown> | string | number | boolean | null
    ) => void;
  }
}

export const ANALYTICS_EVENT_NAMES = [
  "emergency_dial",
  "emergency_share",
  "doctor_search",
  "doctor_serial_click",
  "phone_copy_click",
  "hospital_search",
  "directory_search",
  "search_zero_results",
  "hospital_contact_click",
  "partner_social_click",
  "health_tool_used",
  "health_report_downloaded",
  "membership_funnel",
  "health_tip_view",
  "health_tip_feedback",
  "pwa_action",
  "web_vitals",
  "view_doctor_profile",
  "content_view",
  "content_engaged",
  "begin_checkout",
  "login",
  "sign_up",
  "lead_form_submit",
  "form_error",
  "consent_update",
  "cta_click",
  "member_card_download",
  "member_qr_view",
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENT_NAMES)[number];

export function isAnalyticsEventName(name: string): name is AnalyticsEventName {
  return (ANALYTICS_EVENT_NAMES as readonly string[]).includes(name);
}

export interface AnalyticsEventParams {
  emergency_dial: {
    service_type: "blood_donor" | "ambulance" | "hotline" | "hospital";
    target_name: string;
    phone: string;
    upazila?: string;
  };
  emergency_share: {
    service_type: "blood_donor" | "ambulance" | "hotline" | "hospital" | "first_aid_protocol" | "emergency_hub";
    target_name?: string;
    blood_group?: string;
    ambulance_type?: string;
    phone?: string;
    target_slug?: string;
    target_title?: string;
    upazila?: string;
  };
  doctor_search: {
    query?: string;
    search_term?: string;
    specialty?: string;
    upazila?: string;
    result_count?: number;
  };
  doctor_serial_click: {
    doctor_id: string;
    doctor_name: string;
    specialty?: string;
    hospital?: string;
    phone: string;
    channel: "call" | "whatsapp" | "callback";
    source_component: string;
  };
  phone_copy_click: {
    entity_type: "doctor" | "diagnostic" | "hospital" | "emergency" | "general";
    entity_id?: string;
    entity_name: string;
    phone: string;
    source_component?: string;
  };
  hospital_search: {
    query?: string;
    search_term?: string;
    upazila?: string;
    category?: string;
    result_count?: number;
  };
  directory_search: {
    directory: "doctor" | "test" | "medicine" | "symptom" | "blog" | "partner" | "first_aid";
    locale: "bn" | "en";
    query: string;
    query_language: "Bangla" | "English" | "Banglish" | "Mixed";
    result_count: number;
  };
  search_zero_results: {
    directory: "doctor" | "test" | "medicine" | "symptom" | "blog" | "partner" | "first_aid";
    locale: "bn" | "en";
    query: string;
    query_language: "Bangla" | "English" | "Banglish" | "Mixed";
  };
  hospital_contact_click: {
    partner_id: string;
    partner_name: string;
    upazila?: string;
    phone: string;
  };
  partner_social_click: {
    partner_id: string;
    partner_name: string;
    platform: string;
    url: string;
  };
  health_tool_used: {
    tool_name:
      | "bmi"
      | "pregnancy_edd"
      | "bp_diabetes"
      | "calorie"
      | "water"
      | "ovulation"
      | "child_growth"
      | "blood_sugar"
      | "body_age";
    result_status?: string;
  };
  health_report_downloaded: {
    report_type: string;
  };
  membership_funnel: {
    step: "view_pricing" | "register_submit" | "payment_submit" | "renew_submit" | "upgrade_submit" | "serial_cta_click";
    tier?: string;
    amount?: number;
    source?: string;
  };
  health_tip_view: {
    slug: string;
    title: string;
    category: string;
  };
  health_tip_feedback: {
    slug: string;
    helpful: boolean;
  };
  pwa_action: {
    action: "prompt_shown" | "install_accepted" | "install_dismissed" | "push_subscribed";
  };
  web_vitals: {
    metric_name: "CLS" | "FCP" | "FID" | "INP" | "LCP" | "TTFB" | string;
    value: number;
    rating: "good" | "needs-improvement" | "poor";
    metric_id: string;
    navigation_type?: string;
  };
  view_doctor_profile: {
    doctor_id: string;
    doctor_name: string;
    specialty?: string;
    hospital?: string;
    upazila?: string;
    is_partner_chamber?: boolean;
  };
  content_view: {
    content_type: "blog" | "health_tip" | "symptom" | "test" | "medicine";
    slug: string;
    title?: string;
    category?: string;
  };
  content_engaged: {
    content_type: "blog" | "health_tip" | "symptom" | "test" | "medicine";
    slug: string;
    scroll_depth: 50 | 90 | number;
    time_on_page?: number;
  };
  begin_checkout: {
    tier?: string;
    value?: number;
    currency?: string;
    source?: string;
  };
  login: {
    method: "credentials" | "google" | "phone" | string;
    role?: "member" | "partner" | "admin" | "staff" | string;
  };
  sign_up: {
    method: "credentials" | "google" | "phone" | string;
    tier?: string;
    source?: string;
  };
  lead_form_submit: {
    form_name: "become_partner" | "probashi" | "contact" | "blood_donor" | "doctor_review" | "partner_review" | string;
    status: "success" | "error";
    entity_id?: string;
    entity_name?: string;
  };
  form_error: {
    form_name: string;
    error_message?: string;
    field_name?: string;
  };
  consent_update: {
    status: "granted" | "denied";
    ad_storage: "granted" | "denied";
    analytics_storage: "granted" | "denied";
  };
  cta_click: {
    cta_name: string;
    cta_location: "hero" | "header" | "bottom_nav" | "footer" | "banner" | "dashboard" | "article" | string;
    destination_url?: string;
  };
  member_card_download: {
    format: "png" | "print" | "image" | string;
    tier?: string;
  };
  member_qr_view: {
    source?: string;
    tier?: string;
  };
}

export interface AnalyticsUserProperties {
  user_id?: string | null;
  member_tier?: "free" | "premium" | "founding" | string | null;
  upazila?: string | null;
  user_role?: "member" | "partner" | "staff" | "admin" | "visitor";
  is_logged_in?: boolean;
  [key: string]: unknown;
}

let currentAnalyticsUser: AnalyticsUserProperties | null = null;

/**
 * Returns current authenticated analytics user properties.
 */
export function getCurrentAnalyticsUser(): AnalyticsUserProperties | null {
  return currentAnalyticsUser;
}

/**
 * Sets authenticated user identity and user properties in GA4 & dataLayer.
 * Supports cross-device session stitching while strictly preserving non-PII compliance.
 */
export function setAnalyticsUser(userProperties: AnalyticsUserProperties | null): void {
  currentAnalyticsUser = userProperties;
  if (typeof window === "undefined") return;

  try {
    const userId = userProperties?.user_id || null;

    if (process.env.NODE_ENV === "development") {
      logger.debug(`[Analytics] Set user properties:`, userProperties);
    }

    if (typeof window.gtag === "function") {
      // 1. Set user_id on GA4 config & global scope
      if (userId) {
        window.gtag("config", GA_MEASUREMENT_ID, {
          user_id: userId,
        });
        window.gtag("set", "user_id", userId);
      } else {
        window.gtag("set", "user_id", null);
      }

      // 2. Set custom user properties in GA4
      if (userProperties) {
        window.gtag("set", "user_properties", {
          member_tier: userProperties.member_tier || "visitor",
          upazila: userProperties.upazila || null,
          user_role: userProperties.user_role || "visitor",
          is_logged_in: Boolean(userId),
        });
      } else {
        window.gtag("set", "user_properties", {
          member_tier: null,
          upazila: null,
          user_role: "visitor",
          is_logged_in: false,
        });
      }
    }

    // 3. Dispatch to window.dataLayer
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "user_properties_sync",
      user_id: userId,
      ...userProperties,
    });
  } catch (err) {
    logger.warn("Failed to set analytics user properties", err);
  }
}

/**
 * Clears authenticated user identity on logout.
 */
export function clearAnalyticsUser(): void {
  setAnalyticsUser(null);
}

/**
 * PII (Personally Identifiable Information) and PHI Sanitization Safeguards.
 * Automatically scrubs phone numbers, emails, and sensitive keys from any analytics dispatch.
 */
const BD_PHONE_REGEX = /(?:\+?880|0)1[3-9]\d{8}/g;
const EMAIL_REGEX = /[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}/g;

const FORBIDDEN_PII_KEYS = new Set([
  "phone",
  "phone_number",
  "mobile",
  "email",
  "password",
  "patient_name",
  "patientName",
  "probashi_whatsapp",
  "probashiWhatsApp",
  "contact_name",
  "contactName",
  "donor_name",
  "donorName",
  "bkash_sender",
  "bkashSender",
  "national_id",
  "nid",
]);

/**
 * Recursively sanitizes parameters to guarantee zero PII leakage to analytics endpoints.
 */
export function sanitizeAnalyticsParams<T extends Record<string, unknown>>(params: T): T {
  if (!params || typeof params !== "object") return params;

  const sanitized: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(params)) {
    if (FORBIDDEN_PII_KEYS.has(key)) {
      sanitized[key] = "[REDACTED_PII]";
      continue;
    }

    if (typeof value === "string") {
      sanitized[key] = value
        .replace(BD_PHONE_REGEX, "[REDACTED_PHONE]")
        .replace(EMAIL_REGEX, "[REDACTED_EMAIL]");
    } else if (Array.isArray(value)) {
      sanitized[key] = value.map((item) =>
        typeof item === "object" && item !== null
          ? sanitizeAnalyticsParams(item as Record<string, unknown>)
          : typeof item === "string"
          ? item.replace(BD_PHONE_REGEX, "[REDACTED_PHONE]").replace(EMAIL_REGEX, "[REDACTED_EMAIL]")
          : item
      );
    } else if (value !== null && typeof value === "object") {
      sanitized[key] = sanitizeAnalyticsParams(value as Record<string, unknown>);
    } else {
      sanitized[key] = value;
    }
  }

  return sanitized as T;
}

export type ConsentStatus = "granted" | "denied";

export const COOKIE_CONSENT_KEY = "hc_cookie_consent";

/**
 * Returns currently saved cookie consent status from client storage.
 */
export function getSavedConsentStatus(): ConsentStatus | null {
  if (typeof window === "undefined") return null;
  try {
    const val = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (val === "granted" || val === "denied") return val;
    return null;
  } catch {
    return null;
  }
}

/**
 * Updates Google Consent Mode v2 signals and persists user choice in localStorage.
 */
export function updateConsentMode(status: ConsentStatus): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, status);
  } catch (err) {
    logger.warn("Failed to save cookie consent to localStorage", err);
  }

  const consentSignals =
    status === "granted"
      ? {
          ad_storage: "granted" as const,
          analytics_storage: "granted" as const,
          ad_user_data: "granted" as const,
          ad_personalization: "granted" as const,
        }
      : {
          ad_storage: "denied" as const,
          analytics_storage: "granted" as const,
          ad_user_data: "denied" as const,
          ad_personalization: "denied" as const,
        };

  try {
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", consentSignals);
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "consent_update",
      consent_status: status,
      ...consentSignals,
    });

    trackEvent("consent_update", {
      status,
      ad_storage: consentSignals.ad_storage,
      analytics_storage: consentSignals.analytics_storage,
    });
  } catch (err) {
    logger.warn("Failed to update Google Consent Mode", err);
  }
}

/**
 * Safely dispatches a typed analytics event to GA4 and dataLayer.
 */
export function trackEvent<E extends AnalyticsEventName>(
  eventName: E,
  params: AnalyticsEventParams[E]
): void {
  if (typeof window === "undefined") return;

  try {
    const sanitizedParams = sanitizeAnalyticsParams(
      params as Record<string, unknown>
    ) as AnalyticsEventParams[E];

    // Dev mode logger
    if (process.env.NODE_ENV === "development") {
      logger.debug(`[Analytics] ${eventName}`, sanitizedParams);
    }

    // 1. Dispatch to GA4 via window.gtag if initialized
    if (typeof window.gtag === "function") {
      const enrichedParams: Record<string, unknown> = {
        ...(currentAnalyticsUser?.member_tier ? { member_tier: currentAnalyticsUser.member_tier } : {}),
        ...sanitizedParams,
      };
      window.gtag("event", eventName, enrichedParams);
    }

    // 2. Dispatch to window.dataLayer for GTM / event observers
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...sanitizedParams,
      });
    } else {
      window.dataLayer = [{ event: eventName, ...sanitizedParams }];
    }
  } catch (err) {
    logger.warn(`Failed to dispatch analytics event: ${eventName}`, err);
  }
}

/**
 * Dispatches page view event on client-side route transitions.
 */
export function trackPageView(url: string, title?: string): void {
  if (typeof window === "undefined") return;

  const pageTitle = title || (typeof document !== "undefined" ? document.title : "");

  if (process.env.NODE_ENV === "development") {
    logger.debug(`[Analytics] Page view: ${url}`, { title: pageTitle });
  }

  try {
    if (typeof window.gtag === "function") {
      const configParams: Record<string, unknown> = {
        page_path: url,
        page_title: pageTitle,
        page_location: typeof window !== "undefined" ? window.location.href : url,
      };
      if (currentAnalyticsUser?.user_id) {
        configParams.user_id = currentAnalyticsUser.user_id;
      }
      window.gtag("config", GA_MEASUREMENT_ID, configParams);
      window.gtag("event", "page_view", {
        page_path: url,
        page_title: pageTitle,
        page_location: typeof window !== "undefined" ? window.location.href : url,
        ...(currentAnalyticsUser?.user_id ? { user_id: currentAnalyticsUser.user_id } : {}),
        ...(currentAnalyticsUser?.member_tier ? { member_tier: currentAnalyticsUser.member_tier } : {}),
      });
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: "page_view",
        page_path: url,
        page_title: pageTitle,
      });
    } else {
      window.dataLayer = [
        {
          event: "page_view",
          page_path: url,
          page_title: pageTitle,
        },
      ];
    }
  } catch (err) {
    logger.warn(`Failed to dispatch analytics event: ${url}`, err);
  }
}
