import type { LeadOutcome } from "@/config/types";
import { ATTRIBUTION_KEYS, type Attribution } from "./lead";

/**
 * sessionStorage helpers. Personal details (name, email, phone) are never
 * stored; only option ids and the first name for the thank-you greeting.
 */

export const keys = {
  progress: (clientId: string) => `phf:${clientId}:progress`,
  result: (clientId: string) => `phf:${clientId}:result`,
  attribution: "phf:attribution",
};

/** Saved funnel answers are resumed for a day. */
export const PROGRESS_TTL_MS = 24 * 60 * 60_000;

export function readJson<T>(key: string): T | null {
  try {
    const raw = window.sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function writeJson(key: string, value: unknown) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode or storage full: the funnel still works */
  }
}

export function removeKey(key: string) {
  try {
    window.sessionStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

export function uuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/** Keep the first landing's UTMs / click ids for the session; newer ad clicks win. */
export function captureAttribution(): Attribution {
  const saved = readJson<Attribution>(keys.attribution);
  const params = new URLSearchParams(window.location.search);
  const fromUrl: Attribution = {};
  for (const k of ATTRIBUTION_KEYS) {
    const v = params.get(k);
    if (v) fromUrl[k] = v.slice(0, 300);
  }
  if (saved && Object.keys(fromUrl).length === 0) return saved;

  let referrer: string | undefined;
  try {
    const ref = document.referrer ? new URL(document.referrer) : null;
    if (ref && ref.origin !== window.location.origin) referrer = ref.origin;
  } catch {
    /* ignore */
  }

  const attribution: Attribution = { ...fromUrl, landing_page: window.location.pathname, referrer };
  writeJson(keys.attribution, attribution);
  return attribution;
}

export interface StoredResult {
  outcome: LeadOutcome;
  eventId: string;
  conversion: boolean;
  firstName: string;
  eventType: string;
  guests: string;
  budget: string;
  timeframe: string;
  callbackDay: string;
  callbackTime: string;
  tracked: boolean;
}
