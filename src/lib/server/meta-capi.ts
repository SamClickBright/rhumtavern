import "server-only";
import type { ClientConfig } from "@/config/types";
import { sha256 } from "./guards";

interface CapiLeadInput {
  config: ClientConfig;
  eventId: string;
  eventSourceUrl: string;
  ip?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
  /** Only used when tracking.capiSendHashedContact is on. Hashed before sending. */
  contact?: { email: string; phoneE164: string; firstName: string; lastName: string };
  customData: Record<string, string | number>;
}

const norm = {
  email: (v: string) => v.trim().toLowerCase(),
  phone: (v: string) => v.replace(/\D/g, ""),
  name: (v: string) => v.trim().toLowerCase().normalize("NFKC").replace(/[^\p{L}]/gu, ""),
};

function capiEnabled() {
  if (!process.env.META_CAPI_ACCESS_TOKEN) return false;
  // Keep preview deployments out of live ad data unless a test code is set.
  if (process.env.VERCEL_ENV === "preview" && !process.env.META_CAPI_TEST_EVENT_CODE) return false;
  return true;
}

/**
 * Send a server-side `Lead` event to the Meta Conversions API. Uses the same
 * event_id as the browser pixel so Meta counts it once.
 */
export async function sendMetaLead(input: CapiLeadInput): Promise<void> {
  const pixelId = process.env.META_PIXEL_ID?.trim() || input.config.tracking.metaPixelId;
  if (!pixelId || !capiEnabled()) return;

  const version = process.env.META_GRAPH_API_VERSION?.trim() || "v24.0";
  const userData: Record<string, unknown> = {
    client_ip_address: input.ip,
    client_user_agent: input.userAgent,
    fbp: input.fbp,
    fbc: input.fbc,
    country: [sha256(input.config.venue.countryCode.toLowerCase())],
  };

  if (input.config.tracking.capiSendHashedContact && input.contact) {
    const c = input.contact;
    userData.em = [sha256(norm.email(c.email))];
    userData.ph = [sha256(norm.phone(c.phoneE164))];
    if (c.firstName) userData.fn = [sha256(norm.name(c.firstName))];
    if (c.lastName) userData.ln = [sha256(norm.name(c.lastName))];
  }

  const body: Record<string, unknown> = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: input.eventId,
        action_source: "website",
        event_source_url: input.eventSourceUrl,
        user_data: userData,
        custom_data: { currency: input.config.venue.currency, ...input.customData },
      },
    ],
    access_token: process.env.META_CAPI_ACCESS_TOKEN,
  };
  if (process.env.META_CAPI_TEST_EVENT_CODE) body.test_event_code = process.env.META_CAPI_TEST_EVENT_CODE;

  try {
    const res = await fetch(`https://graph.facebook.com/${version}/${pixelId}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(6_000),
      cache: "no-store",
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error(JSON.stringify({ msg: "meta_capi_failed", status: res.status, detail: text.slice(0, 300) }));
    }
  } catch (err) {
    console.error(JSON.stringify({ msg: "meta_capi_error", error: err instanceof Error ? err.name : "unknown" }));
  }
}
