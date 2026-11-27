import type { LeadOutcome } from "@/config/types";

/** Marketing attribution captured on landing. No personal data. */
export interface Attribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  fbclid?: string;
  msclkid?: string;
  /** Path of the first page seen, without query string. */
  landing_page?: string;
  /** Origin of the referring site, if any. */
  referrer?: string;
}

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
  "msclkid",
] as const;

/** Body the browser POSTs to /api/lead. */
export interface LeadRequest {
  /** Random UUID per funnel run. Used for duplicate protection and event dedup. */
  submissionId: string;
  /** ms between starting the funnel and submitting (bot time-trap; clock-skew safe). */
  elapsedMs: number;
  eventType: string;
  guests: string;
  /** A timeframe id, or "exact" when a date was picked. */
  timeframe: string;
  eventDate?: string;
  budget: string;
  /** YYYY-MM-DD or "any". */
  callbackDay: string;
  /** Slot id or "any". */
  callbackTime: string;
  name: string;
  email: string;
  phone: string;
  /** Honeypot. Real people never see or fill it. */
  website?: string;
  attribution?: Attribution;
}

export type LeadResponse =
  | {
      ok: true;
      outcome: LeadOutcome;
      /** Shared by the browser pixel and the Conversions API for dedup. */
      eventId: string;
      /** Whether this outcome should fire conversion tags. */
      conversion: boolean;
    }
  | {
      ok: false;
      error: "validation" | "rate_limited" | "in_progress" | "upstream" | "bad_request" | "forbidden";
      message: string;
      fieldErrors?: Partial<Record<keyof LeadRequest, string>>;
    };

export function eventIdFor(submissionId: string) {
  return `lead_${submissionId}`;
}
