import "server-only";
import type { ClientConfig, LeadOutcome } from "@/config/types";
import type { LeadRequest } from "@/lib/lead";
import type { QualificationReason } from "@/lib/qualification";
import { formatLongDate } from "@/lib/dates";
import type { GhlPayload } from "./ghl";

interface BuildInput {
  config: ClientConfig;
  lead: LeadRequest;
  phoneE164: string;
  firstName: string;
  lastName: string;
  outcome: LeadOutcome;
  reasons: QualificationReason[];
  pageUrl: string;
}

const OUTCOME_LABEL: Record<LeadOutcome, string> = {
  qualified: "Qualified",
  needs_review: "Needs review",
  not_suitable: "Not suitable",
};

/**
 * Flat JSON for the GHL "Inbound Webhook" trigger. Flat keys are the easiest
 * to map in the workflow builder. Keep keys stable once a workflow is mapped.
 */
export function buildGhlPayload({ config, lead, phoneE164, firstName, lastName, outcome, reasons, pageUrl }: BuildInput): GhlPayload {
  const f = config.funnel;
  const event = f.eventTypes.find((e) => e.id === lead.eventType)!;
  const guests = f.guestRanges.find((g) => g.id === lead.guests)!;
  const budget = f.budgetRanges.find((b) => b.id === lead.budget)!;
  const slot = f.callback.slots.find((s) => s.id === lead.callbackTime);

  const exact = lead.timeframe === "exact" && lead.eventDate;
  const timeframeLabel = exact
    ? formatLongDate(lead.eventDate!)
    : (f.timeframes.find((t) => t.id === lead.timeframe)?.label ?? lead.timeframe);

  const callbackDayLabel = lead.callbackDay === "any" ? "Any day" : formatLongDate(lead.callbackDay);
  const callbackTimeLabel = slot ? `${slot.label} (${slot.description})` : "Any time";

  const a = lead.attribution ?? {};
  const tags = ["private-hire-funnel", `lead-${outcome.replace("_", "-")}`, `event-${event.id}`];

  const summary = [
    event.label,
    `${guests.label} guests`,
    timeframeLabel,
    `Budget ${budget.label}`,
    `Call ${callbackDayLabel}, ${callbackTimeLabel}`,
  ].join(" · ");

  return {
    // Contact
    first_name: firstName,
    last_name: lastName,
    full_name: lead.name.trim().replace(/\s+/g, " "),
    email: lead.email.trim().toLowerCase(),
    phone: phoneE164,

    // Event
    event_type: event.label,
    event_type_id: event.id,
    guest_count: guests.label,
    guest_count_min: guests.min,
    guest_count_max: guests.max,
    event_date: exact ? lead.eventDate! : "",
    event_timeframe: timeframeLabel,
    event_timeframe_id: lead.timeframe,
    budget: budget.label,
    budget_min: budget.min,
    budget_max: budget.max,

    // Callback
    callback_day: callbackDayLabel,
    callback_date: lead.callbackDay === "any" ? "" : lead.callbackDay,
    callback_time: callbackTimeLabel,
    callback_time_id: lead.callbackTime,

    // Qualification
    lead_outcome: outcome,
    lead_outcome_label: OUTCOME_LABEL[outcome],
    lead_outcome_reasons: reasons.join(", "),
    tags: tags.join(", "),
    summary,

    // Source
    venue: config.venue.name,
    client_id: config.id,
    source: "Private hire funnel",
    page_url: pageUrl,
    utm_source: a.utm_source ?? "",
    utm_medium: a.utm_medium ?? "",
    utm_campaign: a.utm_campaign ?? "",
    utm_term: a.utm_term ?? "",
    utm_content: a.utm_content ?? "",
    gclid: a.gclid ?? "",
    gbraid: a.gbraid ?? "",
    wbraid: a.wbraid ?? "",
    fbclid: a.fbclid ?? "",
    msclkid: a.msclkid ?? "",
    referrer: a.referrer ?? "",

    submission_id: lead.submissionId,
    submitted_at: new Date().toISOString(),
  };
}
