"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode, type RefObject } from "react";
import type { ClientConfig } from "@/config/types";
import { cn } from "@/components/Brand";
import { Alert, ArrowLeft, ArrowRight, Lock, Spinner } from "@/components/icons";
import { normalisePhone, splitName, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import type { LeadRequest, LeadResponse } from "@/lib/lead";
import { todayIn } from "@/lib/dates";
import { qualify } from "@/lib/qualification";
import { metaEvent, pushEvent } from "@/lib/tracking";
import { captureAttribution, keys, uuid, writeJson, type StoredResult } from "@/lib/storage";

type Field = "eventType" | "guests" | "timeframe" | "budget" | "callbackTime";
type Answers = Partial<Record<Field, string>>;

interface Option {
  id: string;
  label: string;
  emoji?: string;
  sub?: string;
}

interface Question {
  field: Field;
  title: string;
  subtitle?: string;
  options: Option[];
}

const ADVANCE_MS = 280;

/** The quiz layout's step names, so GTM and GA4 see the same `step_id` values from either layout. */
const STEP_ID: Record<Field, string> = {
  eventType: "event",
  guests: "guests",
  timeframe: "date",
  budget: "budget",
  callbackTime: "callback",
};

function elapsedSince(start: number) {
  return Math.max(0, Date.now() - start);
}
const CONTACT_FIELDS = ["name", "phone", "email"] as const;

/** The questions, from the venue config. Steps with no options are left out. */
function questionsFor(config: ClientConfig): Question[] {
  const f = config.funnel;
  const copy = f.stepCopy ?? {};
  const qs: Question[] = [
    {
      field: "eventType",
      title: copy.event?.title ?? "What’s the occasion?",
      subtitle: copy.event?.subtitle,
      options: f.eventTypes.map((o) => ({ id: o.id, label: o.label, emoji: o.emoji })),
    },
    {
      field: "guests",
      title: copy.guests?.title ?? "How many guests?",
      subtitle: copy.guests?.subtitle,
      options: f.guestRanges.map((o) => ({ id: o.id, label: o.label, emoji: o.emoji })),
    },
    {
      field: "timeframe",
      title: copy.date?.title ?? "When is it?",
      subtitle: copy.date?.subtitle,
      options: f.timeframes.map((o) => ({ id: o.id, label: o.label, emoji: o.emoji })),
    },
    {
      field: "budget",
      title: copy.budget?.title ?? "What’s your rough budget?",
      subtitle: copy.budget?.subtitle,
      options: f.budgetRanges.map((o) => ({ id: o.id, label: o.label, emoji: o.emoji })),
    },
    {
      field: "callbackTime",
      title: copy.callback?.title ?? "When’s best to call you?",
      subtitle: copy.callback?.subtitle,
      options: [
        ...f.callback.slots.map((s) => ({ id: s.id, label: s.label, emoji: s.emoji, sub: s.description })),
        { id: "any", label: "Any time", emoji: "👍" },
      ],
    },
  ];
  return qs.filter((q) => q.options.length > (q.field === "callbackTime" ? 1 : 0));
}

/**
 * The quote-style question card: one question at a time, big tap targets,
 * a progress bar, then contact details. Posts the same LeadRequest as the
 * quiz, so GHL gets every answer.
 */
export function QuizCard({ config }: { config: ClientConfig }) {
  const router = useRouter();
  const cc = config.venue.phoneCountryCode;
  const questions = questionsFor(config);
  const total = questions.length + 1;

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [contact, setContact] = useState<ContactInput>({ name: "", email: "", phone: "" });
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [serverErrors, setServerErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [advancing, setAdvancing] = useState(false);
  // Answers so far rule the enquiry out (e.g. a budget under the minimum): show `funnel.exit` and send nothing.
  const [exited, setExited] = useState(false);

  const session = useRef({ submissionId: "", startedAt: 0 });
  const timer = useRef<number | undefined>(undefined);
  // Taps move on by themselves; arrow keys only select, then Continue.
  const modality = useRef<"pointer" | "keyboard">("pointer");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const focusField = (k: keyof ContactInput) => ({ name: nameRef, phone: phoneRef, email: emailRef })[k].current?.focus();

  useEffect(() => {
    session.current = { submissionId: uuid(), startedAt: Date.now() };
    captureAttribution();
    pushEvent("funnel_view", { venue: config.id });
    const pointer = () => (modality.current = "pointer");
    const keyboard = () => (modality.current = "keyboard");
    window.addEventListener("pointerdown", pointer, true);
    window.addEventListener("keydown", keyboard, true);
    return () => {
      window.clearTimeout(timer.current);
      window.removeEventListener("pointerdown", pointer, true);
      window.removeEventListener("keydown", keyboard, true);
    };
  }, [config.id]);

  // After a step change, bring the card's question into view and focus it for screen readers.
  useEffect(() => {
    if (!moved.current) return;
    const card = document.getElementById("quote");
    if (card && card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: "start", behavior: "smooth" });
    headingRef.current?.focus({ preventScroll: true });
    if (step === questions.length) router.prefetch("/thank-you");
  }, [step, exited, questions.length, router]);

  function go(to: number) {
    window.clearTimeout(timer.current);
    setAdvancing(false);
    moved.current = true;
    setStep(to);
  }

  function next(q: Question, index: number, id = answers[q.field]) {
    const stepId = STEP_ID[q.field];
    const exit = config.funnel.exit;
    // Same rule as the quiz layout: stop as soon as the answers rule the enquiry
    // out. The server scores every submission again, so this only saves time.
    if (exit && q.field !== "callbackTime") {
      const latest = { ...answers, [q.field]: id };
      const score = qualify(
        config,
        { eventType: latest.eventType ?? "", guests: latest.guests ?? "", budget: latest.budget ?? "", timeframe: latest.timeframe ?? "" },
        todayIn(config.venue.timezone, new Date()),
      );
      if (score.outcome === "not_suitable") {
        pushEvent("funnel_exit", { venue: config.id, step_id: stepId, step_number: index + 1, answer: id, reasons: score.reasons.join(",") });
        window.clearTimeout(timer.current);
        setAdvancing(false);
        moved.current = true;
        setExited(true);
        return;
      }
    }
    pushEvent("funnel_step_complete", { venue: config.id, step_id: stepId, step_number: index + 1, answer: id });
    if (index === 0) metaEvent("FunnelStart", { content_name: id }, { custom: true });
    go(index + 1);
  }

  function pick(q: Question, id: string, index: number) {
    setAnswers((a) => ({ ...a, [q.field]: id }));
    window.clearTimeout(timer.current);
    if (modality.current === "keyboard") return;
    setAdvancing(true);
    timer.current = window.setTimeout(() => next(q, index, id), ADVANCE_MS);
  }

  const clientErrors = validateContact(contact, cc);
  const errorFor = (k: keyof ContactInput) => serverErrors[k] ?? (touched[k] ? clientErrors[k] : undefined);
  const update = (k: keyof ContactInput, v: string) => {
    setContact((c) => ({ ...c, [k]: v }));
    setServerErrors((s) => ({ ...s, [k]: undefined }));
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setTouched({ name: true, phone: true, email: true });
    setServerErrors({});
    setSubmitError(null);

    const missing = questions.findIndex((q) => !answers[q.field]);
    if (missing >= 0) {
      go(missing);
      return;
    }
    const errors = validateContact(contact, cc);
    const bad = CONTACT_FIELDS.find((k) => errors[k]);
    if (bad) {
      focusField(bad);
      return;
    }

    setSubmitting(true);
    const body: LeadRequest = {
      submissionId: session.current.submissionId,
      elapsedMs: elapsedSince(session.current.startedAt),
      eventType: answers.eventType ?? "",
      guests: answers.guests ?? "",
      timeframe: answers.timeframe ?? "",
      budget: answers.budget ?? "none",
      callbackDay: "any",
      callbackTime: answers.callbackTime ?? "any",
      name: contact.name.trim(),
      email: contact.email.trim(),
      phone: normalisePhone(contact.phone, cc) ?? contact.phone.trim(),
      website: honeypotRef.current?.value || undefined,
      attribution: captureAttribution(),
    };

    const fallback = `Your details didn’t send. Try again, or call us on ${config.contact.phone}.`;
    let leaving = false;
    try {
      for (let attempt = 0; attempt < 4; attempt++) {
        const res = await fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          signal: typeof AbortSignal.timeout === "function" ? AbortSignal.timeout(35_000) : undefined,
        });
        const data = (await res.json().catch(() => null)) as LeadResponse | null;
        if (data?.ok) {
          const result: StoredResult = {
            outcome: data.outcome,
            eventId: data.eventId,
            conversion: data.conversion,
            firstName: splitName(contact.name).first,
            eventType: body.eventType,
            guests: body.guests,
            budget: body.budget,
            timeframe: body.timeframe,
            callbackDay: "any",
            callbackTime: body.callbackTime,
            tracked: false,
          };
          writeJson(keys.result(config.id), result);
          leaving = true;
          router.push("/thank-you");
          return;
        }
        if (data && !data.ok && data.error === "in_progress") {
          await new Promise((r) => setTimeout(r, 2_000));
          continue;
        }
        pushEvent("funnel_submit_error", { venue: config.id, error_type: data?.ok === false ? data.error : `http_${res.status}` });
        if (data && !data.ok && data.error === "validation" && data.fieldErrors) {
          const fe = data.fieldErrors;
          setServerErrors({ name: fe.name, email: fe.email, phone: fe.phone });
          const badField = CONTACT_FIELDS.find((k) => fe[k]);
          if (badField) focusField(badField);
          else setSubmitError(data.message);
        } else {
          setSubmitError(data && !data.ok ? data.message : fallback);
        }
        return;
      }
      setSubmitError(fallback);
    } catch {
      pushEvent("funnel_submit_error", { venue: config.id, error_type: "network" });
      setSubmitError(`We couldn’t connect. Check your signal and try again, or call us on ${config.contact.phone}.`);
    } finally {
      if (!leaving) setSubmitting(false);
    }
  }

  const q = questions[step];
  const onContact = step >= questions.length;
  const progress = Math.round(((step + (onContact ? 1 : 0.5)) / total) * 100);

  return (
    <div>
      {/* Progress: a share of the whole, not "1 of 6", so the first tap feels small. */}
      <div
        role="progressbar"
        aria-label="Your progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="h-2 overflow-hidden rounded-full bg-line"
      >
        <div className="h-full rounded-full bg-action transition-[width] duration-500 ease-out-soft" style={{ width: `${progress}%` }} />
      </div>

      {/* No empty Back row on question 1, so its answers start higher on a phone. */}
      <div className={cn("flex items-center", step > 0 ? "mt-2 h-8" : "h-3")}>
        {step > 0 && !exited ? (
          <button
            type="button"
            onClick={() => go(step - 1)}
            disabled={submitting}
            className="-ml-2 inline-flex h-8 items-center gap-1.5 rounded-full px-2 text-[15px] font-semibold text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft width={16} height={16} /> Back
          </button>
        ) : null}
      </div>

      <div key={exited ? "exit" : step} className="animate-step-in">
        {exited && config.funnel.exit ? (
          <ExitPanel
            config={config}
            exit={config.funnel.exit}
            headingRef={headingRef}
            onChange={() => {
              moved.current = true;
              setExited(false);
            }}
          />
        ) : !onContact && q ? (
          <fieldset>
            <legend className="sr-only">{q.title}</legend>
            <h3 ref={headingRef} tabIndex={-1} className="text-center text-[22px] leading-tight font-bold text-ink outline-none sm:text-[26px]">
              {q.title}
            </h3>
            {q.subtitle ? <p className="mt-1.5 text-center text-[16px] leading-snug text-muted sm:text-[17px]">{q.subtitle}</p> : null}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-4">
              {q.options.map((o, i) => (
                <Tile
                  key={o.id}
                  name={q.field}
                  option={o}
                  checked={answers[q.field] === o.id}
                  wide={q.options.length % 2 === 1 && i === q.options.length - 1}
                  onPick={() => pick(q, o.id, step)}
                />
              ))}
            </div>
            {/* After a keyboard pick, or when coming back to an answered question. */}
            {answers[q.field] && !advancing ? (
              <button
                type="button"
                onClick={() => next(q, step)}
                className="btn-primary mt-5 flex h-[52px] w-full items-center justify-center gap-2 rounded-lg text-[17px] font-bold transition-colors"
              >
                Continue <ArrowRight width={18} height={18} />
              </button>
            ) : null}
          </fieldset>
        ) : (
          <form noValidate onSubmit={submit} className="space-y-4">
            <div className="text-center">
              <h3 ref={headingRef} tabIndex={-1} className="text-[22px] leading-tight font-bold text-ink outline-none sm:text-[26px]">
                {config.funnel.stepCopy?.contact?.title ?? "Where should we call you?"}
              </h3>
              {config.funnel.stepCopy?.contact?.subtitle ? (
                <p className="mt-1.5 text-[16px] leading-snug text-muted sm:text-[17px]">{config.funnel.stepCopy.contact.subtitle}</p>
              ) : null}
            </div>
            <Input id="name" label="Your name" autoComplete="name" inputRef={nameRef} value={contact.name} error={errorFor("name")}
              onChange={(v) => update("name", v)} onBlur={() => setTouched((t) => ({ ...t, name: true }))} />
            <Input id="phone" label="Phone number" type="tel" inputMode="tel" autoComplete="tel" inputRef={phoneRef} value={contact.phone}
              error={errorFor("phone")} onChange={(v) => update("phone", v)} onBlur={() => setTouched((t) => ({ ...t, phone: true }))} />
            <Input id="email" label="Email" type="email" inputMode="email" autoComplete="email" enterKeyHint="send" inputRef={emailRef}
              value={contact.email} error={errorFor("email")} onChange={(v) => update("email", v)}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))} />

            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Website
                <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            {submitError ? (
              <p role="alert" className="flex gap-2.5 rounded-lg bg-danger/10 p-3.5 text-[16px] leading-snug text-ink">
                <Alert className="mt-0.5 shrink-0 text-danger" width={18} height={18} />
                {submitError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary flex h-[56px] w-full items-center justify-center gap-2 rounded-lg text-[18px] font-bold shadow-[0_6px_16px_-6px_color-mix(in_srgb,var(--c-action)_60%,transparent)] transition-colors disabled:cursor-wait"
            >
              {submitting ? (
                <>
                  <Spinner /> Sending…
                </>
              ) : (
                <>
                  {config.funnel.submitLabel ?? "Check availability"} <ArrowRight width={18} height={18} />
                </>
              )}
            </button>
            <p className="flex items-start justify-center gap-2 text-center text-[14px] leading-snug text-muted">
              <Lock width={14} height={14} className="mt-0.5 shrink-0" />
              <span>
                We only use your details to call you about your event.{" "}
                <a href={config.venue.privacyPolicyUrl ?? "/privacy"} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  Privacy
                </a>
              </span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

function Tile({
  name,
  option,
  checked,
  wide,
  onPick,
}: {
  name: string;
  option: Option;
  checked: boolean;
  wide: boolean;
  onPick: () => void;
}) {
  return (
    <label
      className={cn(
        "relative flex min-h-[112px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 bg-canvas px-3 py-4 text-center shadow-[0_2px_0_0_var(--c-border)] transition-[border-color,transform,box-shadow] select-none active:translate-y-px has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-action/30",
        checked
          ? "border-action bg-[color-mix(in_srgb,var(--c-action)_12%,var(--c-background))]"
          : "border-line hover:border-[color-mix(in_srgb,var(--c-text)_40%,var(--c-border))]",
        wide && "col-span-2 min-h-[84px]",
        !option.emoji && "min-h-[76px]",
      )}
    >
      {/* onClick also catches a tap on the answer already picked (onChange wouldn't fire). */}
      <input type="radio" name={name} value={option.id} checked={checked} onChange={() => {}} onClick={onPick} className="sr-only" />
      {option.emoji ? (
        <span aria-hidden className="text-[38px] leading-none">
          {option.emoji}
        </span>
      ) : null}
      <span className={cn("text-[16px] leading-tight font-bold text-ink sm:text-[17px]", option.emoji && "mt-2.5")}>{option.label}</span>
      {option.sub ? <span className="mt-1 text-[14px] text-muted">{option.sub}</span> : null}
    </label>
  );
}

function Input({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  inputRef,
  type = "text",
  inputMode,
  autoComplete,
  enterKeyHint = "next",
}: {
  id: keyof ContactInput;
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  inputRef: RefObject<HTMLInputElement | null>;
  type?: string;
  inputMode?: "text" | "email" | "tel";
  autoComplete: string;
  enterKeyHint?: "next" | "send";
}): ReactNode {
  return (
    <div>
      <label htmlFor={id} className="block text-[15px] font-semibold text-ink">
        {label}
      </label>
      <input
        ref={inputRef}
        id={id}
        name={id}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        autoCapitalize={id === "name" ? "words" : "off"}
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint={enterKeyHint}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "mt-1.5 block h-14 w-full rounded-lg border-2 bg-canvas px-4 text-[17px] text-ink transition-[border-color,box-shadow] outline-none focus:border-action focus:ring-4 focus:ring-action/20",
          error ? "border-danger" : "border-[var(--c-input)]",
        )}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-[15px] font-medium text-danger">
          <Alert width={16} height={16} className="mt-0.5 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Shown in the card when the answers rule the enquiry out (`funnel.exit`). Nothing is sent to GHL. */
function ExitPanel({
  config,
  exit,
  headingRef,
  onChange,
}: {
  config: ClientConfig;
  exit: NonNullable<ClientConfig["funnel"]["exit"]>;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onChange: () => void;
}) {
  const [main, ...rest] = exit.actions;
  return (
    <div className="text-center">
      <h3 ref={headingRef} tabIndex={-1} className="text-[22px] leading-tight font-bold text-ink outline-none text-balance sm:text-[26px]">
        {exit.headline}
      </h3>
      <p className="mx-auto mt-3 max-w-[46ch] text-[16.5px] leading-relaxed text-muted text-pretty sm:text-[17px]">{exit.body}</p>
      {main ? (
        <a
          href={main.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => pushEvent("exit_action", { venue: config.id, action: main.label })}
          className="btn-primary mt-6 flex h-[54px] w-full items-center justify-center gap-2 rounded-lg text-[17px] font-bold transition-colors"
        >
          {main.label} <ArrowRight width={18} height={18} />
        </a>
      ) : null}
      {rest.length ? (
        <p className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {rest.map((a) => (
            <a
              key={a.href}
              href={a.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => pushEvent("exit_action", { venue: config.id, action: a.label })}
              className="text-[16px] font-bold text-ink underline underline-offset-4"
            >
              {a.label}
            </a>
          ))}
        </p>
      ) : null}
      <button
        type="button"
        onClick={onChange}
        className="mt-5 inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[15.5px] font-semibold text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft width={16} height={16} /> Change my answer
      </button>
    </div>
  );
}
