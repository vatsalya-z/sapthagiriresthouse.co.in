"use client";

export type AnalyticsEventName =
  | "whatsapp_click"
  | "phone_click"
  | "enquiry_form_submit"
  | "room_details_open"
  | "google_maps_click"
  | "google_reviews_click";

export type AnalyticsParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Privacy-safe conversion tracking helper.
 * Never pass PII (names, phone numbers, emails, or free-text messages).
 * Safely becomes a no-op when GA4/GTM is not configured or during SSR.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params: AnalyticsParams = {}
): void {
  if (typeof window === "undefined") return;

  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") {
      cleanParams[key] = value;
    }
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, cleanParams);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...cleanParams,
    });
  }
}
