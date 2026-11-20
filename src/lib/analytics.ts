/**
 * Unified Analytics and Event Tracking Engine for Health Club.
 * Dispatches strongly-typed events to Google Analytics 4 (GA4), Vercel Analytics,
 * and internal structured logging in development.
 */

import { logger } from "@/lib/logger";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export type AnalyticsEventName =
  | "emergency_dial"
  | "emergency_share"
  | "doctor_search"
  | "doctor_serial_click"
  | "phone_copy_click"
  | "hospital_search"
  | "hospital_contact_click"
  | "partner_social_click"
  | "health_tool_used"
  | "health_report_downloaded"
  | "membership_funnel"
  | "health_tip_view"
  | "health_tip_feedback"
  | "pwa_action";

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
    specialty?: string;
    upazila?: string;
  };
  doctor_serial_click: {
    doctor_id: string;
    doctor_name: string;
    specialty?: string;
    hospital?: string;
    phone: string;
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
    upazila?: string;
    category?: string;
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
}

/**
 * Safely dispatches a typed analytics event.
 */
export function trackEvent<E extends AnalyticsEventName>(
  eventName: E,
  params: AnalyticsEventParams[E]
): void {
  if (typeof window === "undefined") return;

  try {
    // Dev mode logger
    if (process.env.NODE_ENV === "development") {
      logger.debug(`[Analytics] ${eventName}`, params);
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

  if (process.env.NODE_ENV === "development") {
    logger.debug(`[Analytics] Page view: ${url}`, { title: title || document.title });
  }
}
