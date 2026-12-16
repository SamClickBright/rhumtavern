import type { ClientConfig, LeadOutcome, RangeOption } from "@/config/types";
import { daysBetween, weekdayOf } from "./dates";

export type QualificationReason =
  | "guests_below_minimum"
  | "guests_above_capacity"
  | "guests_borderline"
  | "budget_below_minimum"
  | "budget_borderline"
  | "short_notice"
  | "outside_offer_days"
  | "timeframe_rule";

export interface QualificationInput {
  eventType: string;
  guests: string;
  budget: string;
  timeframe: string;
  /** YYYY-MM-DD, only when timeframe === "exact". */
  eventDate?: string;
}

export interface QualificationResult {
  outcome: LeadOutcome;
  reasons: QualificationReason[];
}

const SEVERITY: Record<LeadOutcome, number> = { qualified: 0, needs_review: 1, not_suitable: 2 };

function worst(a: LeadOutcome, b: LeadOutcome): LeadOutcome {
  return SEVERITY[b] > SEVERITY[a] ? b : a;
}

/**
 * Where a chosen range sits against a threshold. A range that only partly
 * clears it ("£2k – £5k" against a £3k minimum) is "borderline".
 */
function compareToMin(range: RangeOption, min: number): "ok" | "below" | "borderline" {
  if (range.max !== null && range.max < min) return "below";
  if (range.min < min) return "borderline";
  return "ok";
}

function compareToMax(range: RangeOption, max: number): "ok" | "above" | "borderline" {
  if (range.min > max) return "above";
  if (range.max === null || range.max > max) return "borderline";
  return "ok";
}

/**
 * Score an enquiry against the venue's rules. Runs in the browser for preview
 * only; the API route re-runs it and its answer is the one sent to GHL.
 */
export function qualify(
  config: ClientConfig,
  input: QualificationInput,
  today: string,
): QualificationResult {
  const f = config.funnel;
  const q = f.qualification;
  const event = f.eventTypes.find((e) => e.id === input.eventType);
  const guests = f.guestRanges.find((g) => g.id === input.guests);
  const budget = f.budgetRanges.find((b) => b.id === input.budget);
  const timeframe = f.timeframes.find((t) => t.id === input.timeframe);

  const minGuests = event?.minGuests ?? q.minGuests;
  const maxGuests = event?.maxGuests ?? q.maxGuests;
  const minBudget = event?.minBudget ?? q.minBudget;

  let outcome: LeadOutcome = "qualified";
  const reasons: QualificationReason[] = [];
  const flag = (o: LeadOutcome, r: QualificationReason) => {
    reasons.push(r);
    outcome = worst(outcome, o);
  };

  if (guests) {
    const low = compareToMin(guests, minGuests);
    if (low === "below") flag(q.belowMinGuests, "guests_below_minimum");
    else if (low === "borderline") flag(q.borderline, "guests_borderline");

    const high = compareToMax(guests, maxGuests);
    if (high === "above") flag(q.aboveMaxGuests, "guests_above_capacity");
    else if (high === "borderline") flag(q.borderline, "guests_borderline");
  }

  if (budget) {
    const b = compareToMin(budget, minBudget);
    if (b === "below") flag(q.belowMinBudget, "budget_below_minimum");
    else if (b === "borderline") flag(q.borderline, "budget_borderline");
  }

  if (input.timeframe === "exact" && input.eventDate) {
    if (daysBetween(today, input.eventDate) < q.minLeadDays) flag(q.shortNotice, "short_notice");
    if (q.offerWeekdays && !q.offerWeekdays.includes(weekdayOf(input.eventDate)))
      flag(q.offDay ?? "needs_review", "outside_offer_days");
  } else if (timeframe?.outcome && timeframe.outcome !== "qualified") {
    flag(timeframe.outcome, "timeframe_rule");
  }

  return { outcome, reasons: [...new Set(reasons)] };
}
