import "server-only";
import { z } from "zod";
import type { ClientConfig } from "@/config/types";
import { ATTRIBUTION_KEYS, type LeadRequest } from "@/lib/lead";
import { validateContact } from "@/lib/contact";
import { daysBetween, isIsoDate, todayIn, weekdayOf } from "@/lib/dates";

type Ids = [string, ...string[]];
const ids = (list: { id: string }[]) => list.map((o) => o.id) as Ids;

const shortText = z.string().trim().max(300).optional();

/** Build the request schema from the venue config so ids can't be spoofed. */
export function buildLeadSchema(config: ClientConfig) {
  const f = config.funnel;
  const tz = config.venue.timezone;
  // The single-page form asks only for contact details, so the quiz answers arrive blank.
  const form = f.mode === "form";
  const answer = <T extends z.ZodTypeAny>(schema: T) => (form ? z.union([schema, z.literal("")]) : schema);

  const attribution = z
    .object(Object.fromEntries(ATTRIBUTION_KEYS.map((k) => [k, shortText])) as Record<
      (typeof ATTRIBUTION_KEYS)[number],
      typeof shortText
    >)
    .extend({ landing_page: shortText, referrer: shortText })
    .strip()
    .optional();

  return z
    .object({
      submissionId: z.uuid(),
      elapsedMs: z.number().int().nonnegative().max(1000 * 60 * 60 * 24 * 7),
      eventType: answer(z.enum(ids(f.eventTypes))),
      guests: answer(z.enum(ids(f.guestRanges))),
      timeframe: answer(z.enum([...ids(f.timeframes), ...(f.allowExactDate ? ["exact"] : [])] as Ids)),
      eventDate: z.string().trim().max(10).optional(),
      // "none" when the funnel doesn't ask for a budget (no bands configured).
      budget: f.budgetRanges.length ? z.enum(ids(f.budgetRanges)) : z.literal("none"),
      callbackDay: z.string().trim().max(10),
      callbackTime: z.enum([...ids(f.callback.slots), "any"] as Ids),
      name: z.string().max(200),
      email: z.string().max(320),
      phone: z.string().max(40),
      website: z.string().max(500).optional(),
      attribution,
    })
    .strip()
    .superRefine((v, ctx) => {
      const today = todayIn(tz);

      if (v.timeframe === "exact") {
        if (!v.eventDate || !isIsoDate(v.eventDate)) {
          ctx.addIssue({ code: "custom", path: ["eventDate"], message: "Please choose your event date." });
        } else {
          const ahead = daysBetween(today, v.eventDate);
          if (ahead < 0)
            ctx.addIssue({ code: "custom", path: ["eventDate"], message: "That date has already passed." });
          if (ahead > 365 * 4)
            ctx.addIssue({ code: "custom", path: ["eventDate"], message: "Please choose a date within the next few years." });
        }
      }

      if (v.callbackDay !== "any") {
        // Allow one day of slack either side for visitors near midnight.
        const offset = isIsoDate(v.callbackDay) ? daysBetween(today, v.callbackDay) : NaN;
        const allowed =
          Number.isFinite(offset) &&
          offset >= -1 &&
          offset <= 31 &&
          f.callback.weekdays.includes(weekdayOf(v.callbackDay));
        if (!allowed)
          ctx.addIssue({ code: "custom", path: ["callbackDay"], message: "Please pick a day for our call." });
      }

      const contact = validateContact(v, config.venue.phoneCountryCode);
      for (const [field, message] of Object.entries(contact)) {
        ctx.addIssue({ code: "custom", path: [field], message });
      }
    });
}

/** Flatten zod issues to `{ field: message }` for the browser. */
export function fieldErrors(error: z.ZodError): Partial<Record<keyof LeadRequest, string>> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.code === "custom" ? issue.message : "Please check this answer.";
  }
  return out as Partial<Record<keyof LeadRequest, string>>;
}
