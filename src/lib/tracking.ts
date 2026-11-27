/**
 * Browser-side tracking helpers. Only non-personal values are ever passed in:
 * option ids, step names and outcomes. Never names, emails or phone numbers.
 */

type Params = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
  }
}

const debug = process.env.NEXT_PUBLIC_TRACKING_DEBUG === "1";

function clean(params: Params) {
  return Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ""));
}

/** Push a GTM dataLayer event. Harmless if GTM isn't installed. */
export function pushEvent(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  const data = clean(params);
  (window.dataLayer ||= []).push({ event, ...data });
  if (debug) console.info("[dataLayer]", event, data);
}

/** Fire a Meta Pixel event if the pixel is loaded directly (not via GTM). */
export function metaEvent(name: string, params: Params = {}, opts: { eventId?: string; custom?: boolean } = {}) {
  if (typeof window === "undefined") return;
  const data = clean(params);
  if (debug) console.info("[meta]", name, data, opts.eventId ?? "");
  if (typeof window.fbq !== "function") return;
  window.fbq(opts.custom ? "trackCustom" : "track", name, data, opts.eventId ? { eventID: opts.eventId } : undefined);
}
