"use client";

export type TrackingEventName =
  | "generate_lead"
  | "collaborator_signup"
  | "whatsapp_click"
  | "phone_click"
  | "view_case";

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrName: string | Date,
      params?: EventParams
    ) => void;
    fbq?: (
      command: "track" | "init" | "trackCustom",
      eventName: string,
      params?: EventParams
    ) => void;
  }
}

const META_EVENT_MAP: Partial<Record<TrackingEventName, string>> = {
  generate_lead: "Lead",
  collaborator_signup: "CompleteRegistration",
};

/**
 * Central analytics dispatcher for GA4 (gtag) and Meta Pixel (fbq).
 * Never throws if blockers or missing IDs prevent client scripts from loading.
 */
export function track(
  eventName: TrackingEventName,
  params?: EventParams
): void {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }

    if (typeof window.fbq === "function") {
      const metaStandard = META_EVENT_MAP[eventName];
      if (metaStandard) {
        window.fbq("track", metaStandard, params);
      } else {
        window.fbq("trackCustom", eventName, params);
      }
    }
  } catch {
    // Analytics must never interrupt user navigation or form submission.
  }
}
