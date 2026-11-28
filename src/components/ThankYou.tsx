"use client";

import Link from "next/link";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import type { ClientConfig, ImageAsset } from "@/config/types";
import { cn, Logo } from "@/components/Brand";
import { ArrowLeft, Calendar, Check, Clock, Mail, Phone } from "@/components/icons";
import { formatLongDate, isIsoDate } from "@/lib/dates";
import { metaEvent, pushEvent } from "@/lib/tracking";
import { keys, readJson, writeJson, type StoredResult } from "@/lib/storage";
import { DesktopVisual } from "./funnel/Visual";

const noopSubscribe = () => () => {};

function readRaw(key: string) {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

export function ThankYou({ config }: { config: ClientConfig }) {
  const key = keys.result(config.id);
  // undefined on the server / first paint, then the stored result (or null).
  const raw = useSyncExternalStore(noopSubscribe, () => readRaw(key), () => undefined);
  const result = useMemo<StoredResult | null | undefined>(() => {
    if (raw === undefined) return undefined;
    try {
      return raw ? (JSON.parse(raw) as StoredResult) : null;
    } catch {
      return null;
    }
  }, [raw]);

  useEffect(() => {
    const stored = readJson<StoredResult>(key);
    if (!stored || stored.tracked) return;

    // Fire once per enquiry. Refreshing this page or visiting it directly never re-fires.
    const params = {
      venue: config.id,
      lead_outcome: stored.outcome,
      event_type: stored.eventType,
      guest_band: stored.guests,
      budget_band: stored.budget,
      timeframe: stored.timeframe,
    };
    pushEvent("funnel_complete", { ...params, event_id: stored.eventId });
    if (stored.conversion) {
      pushEvent("generate_lead", { ...params, event_id: stored.eventId, currency: config.venue.currency });
      metaEvent(
        "Lead",
        { content_category: "private_hire", content_name: stored.eventType, lead_outcome: stored.outcome },
        { eventId: stored.eventId },
      );
    }
    writeJson(key, { ...stored, tracked: true });
  }, [key, config.id, config.venue.currency]);

  const f = config.funnel;
  const outcome = result?.outcome;
  const copy = outcome ? f.outcomes[outcome] : null;
  const firstName = result?.firstName?.trim();
  const fill = (s: string) =>
    firstName ? s.replaceAll("{firstName}", firstName) : s.replace(/,?\s*\{firstName\}/g, "");

  const event = f.eventTypes.find((e) => e.id === result?.eventType);
  const image: ImageAsset = event?.image ?? config.branding.heroImage;
  const slot = f.callback.slots.find((s) => s.id === result?.callbackTime);
  const dayLabel =
    result?.callbackDay && isIsoDate(result.callbackDay) ? formatLongDate(result.callbackDay) : "Any day";
  const timeLabel = slot ? `${slot.label}, ${slot.description}` : "Any time";

  const headline = copy ? fill(copy.headline) : "Thank you for your enquiry.";
  const body = copy
    ? fill(copy.body)
    : "Our events team will be in touch within one working day. If you'd like to talk sooner, give us a call.";
  const showCallback = outcome === "qualified" || outcome === "needs_review";

  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <DesktopVisual config={config} image={image}>
        <div />
      </DesktopVisual>

      <main className="flex min-h-dvh flex-col overflow-x-clip">
        <header className="flex h-16 items-center justify-between border-b border-line/60 px-5 sm:px-8 lg:hidden">
          <Logo config={config} variant="dark" className="h-10" />
        </header>

        <div className="flex flex-1 flex-col justify-center px-5 py-10 sm:px-8 lg:px-14 xl:px-20">
          <div
            className={cn(
              "mx-auto w-full max-w-[560px] transition-opacity duration-500",
              result === undefined ? "opacity-0" : "opacity-100",
            )}
          >
            <span className="grid size-16 animate-pop place-items-center rounded-full bg-brand text-accent-soft shadow-[0_18px_40px_-16px_var(--c-brand)]">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M5 12.5l4.5 4.5L19 7.5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="48"
                  className="animate-draw"
                />
              </svg>
            </span>

            <p className="mt-8 text-[13px] font-semibold tracking-[0.16em] text-muted uppercase">Enquiry received</p>
            <h1 className="mt-2.5 font-display text-[2.3rem] leading-[1.06] font-medium tracking-[-0.02em] text-brand text-balance sm:text-[2.9rem]">
              {headline}
            </h1>
            <p className="mt-4 text-[17.5px] leading-relaxed text-muted text-pretty">{body}</p>

            {showCallback ? (
              <div className="mt-8 animate-fade-up rounded-2xl border border-line bg-surface p-5 shadow-[0_18px_40px_-28px_var(--c-brand)]">
                <p className="text-[13px] font-semibold tracking-[0.14em] text-muted uppercase">Your call</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <p className="flex items-center gap-3 text-[16px] font-semibold text-ink">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-canvas text-brand">
                      <Calendar width={18} height={18} />
                    </span>
                    {dayLabel}
                  </p>
                  <p className="flex items-center gap-3 text-[16px] font-semibold text-ink">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-canvas text-brand">
                      <Clock width={18} height={18} />
                    </span>
                    {timeLabel}
                  </p>
                </div>
                <p className="mt-4 border-t border-line pt-4 text-[14.5px] text-muted">
                  We&apos;ll call from <span className="font-semibold text-ink">{config.contact.phone}</span>. Save
                  it so you know it&apos;s us.
                </p>
              </div>
            ) : null}

            {showCallback ? (
              <ol className="mt-8 space-y-4">
                {[
                  { title: "We check your date", text: "Our team looks at availability for your event." },
                  { title: "We call you", text: "A quick chat about your plans, menu and guests." },
                  { title: "You get your package", text: "Tailored to your numbers and your budget." },
                ].map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full text-[13px] font-bold",
                        i === 0 ? "bg-accent text-accent-contrast" : "border border-line bg-surface text-muted",
                      )}
                    >
                      {i === 0 ? <Check width={14} height={14} /> : i + 1}
                    </span>
                    <div>
                      <p className="text-[16.5px] font-semibold text-ink">{s.title}</p>
                      <p className="text-[15px] text-muted">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : null}

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${config.contact.phoneHref}`}
                onClick={() => pushEvent("click_to_call", { venue: config.id, location: "thank_you" })}
                className="btn-accent inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full px-6 text-[16px] font-bold shadow-[0_14px_30px_-12px_var(--c-accent)] transition hover:brightness-105"
              >
                <Phone width={18} height={18} /> Call {config.contact.phone}
              </a>
              <a
                href={`mailto:${config.contact.email}`}
                className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 text-[16px] font-semibold text-brand transition hover:border-accent"
              >
                <Mail width={18} height={18} /> Email us
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[15px]">
              <a
                href={config.venue.websiteUrl}
                className="inline-flex items-center gap-2 font-semibold text-brand underline-offset-4 hover:underline"
              >
                <ArrowLeft width={16} height={16} /> Back to {config.venue.name}
              </a>
              {result === null ? (
                <Link href="/" className="text-muted underline-offset-4 hover:underline">
                  Start an enquiry
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
