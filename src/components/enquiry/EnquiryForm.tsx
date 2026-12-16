"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type RefObject } from "react";
import type { ClientConfig } from "@/config/types";
import { cn } from "@/components/Brand";
import { Alert, Lock, Spinner } from "@/components/icons";
import { normalisePhone, splitName, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import type { LeadRequest, LeadResponse } from "@/lib/lead";
import { pushEvent } from "@/lib/tracking";
import { captureAttribution, keys, uuid, writeJson, type StoredResult } from "@/lib/storage";

const FIELDS = ["name", "phone", "email"] as const;

/**
 * The whole enquiry on one card: name, phone, email. The sales rep asks about
 * the occasion, date and numbers on the call, so nothing else is asked here.
 * Posts to the same /api/lead as the quiz, with the quiz answers blank.
 */
export function EnquiryForm({ config }: { config: ClientConfig }) {
  const router = useRouter();
  const cc = config.venue.phoneCountryCode;
  const [contact, setContact] = useState<ContactInput>({ name: "", email: "", phone: "" });
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [serverErrors, setServerErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const session = useRef({ submissionId: "", startedAt: 0 });
  const started = useRef(false);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  // Only called from event handlers, never during render.
  const focusField = (k: keyof ContactInput) => ({ name: nameRef, phone: phoneRef, email: emailRef })[k].current?.focus();

  useEffect(() => {
    session.current = { submissionId: uuid(), startedAt: Date.now() };
    captureAttribution();
    pushEvent("enquiry_form_view", { venue: config.id });
  }, [config.id]);

  const clientErrors = validateContact(contact, cc);
  const errorFor = (k: keyof ContactInput) => serverErrors[k] ?? (touched[k] ? clientErrors[k] : undefined);

  function onFirstFocus() {
    if (started.current) return;
    started.current = true;
    router.prefetch("/thank-you");
    pushEvent("enquiry_form_start", { venue: config.id });
  }

  function update(k: keyof ContactInput, v: string) {
    setContact((c) => ({ ...c, [k]: v }));
    setServerErrors((s) => ({ ...s, [k]: undefined }));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setTouched({ name: true, phone: true, email: true });
    setServerErrors({});
    setSubmitError(null);

    const errors = validateContact(contact, cc);
    const firstBad = FIELDS.find((k) => errors[k]);
    if (firstBad) {
      focusField(firstBad);
      return;
    }

    setSubmitting(true);
    const body: LeadRequest = {
      submissionId: session.current.submissionId,
      elapsedMs: Math.max(0, Date.now() - session.current.startedAt),
      eventType: "",
      guests: "",
      timeframe: "",
      budget: "none",
      callbackDay: "any",
      callbackTime: "any",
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
            eventType: "",
            guests: "",
            budget: "",
            timeframe: "",
            callbackDay: "any",
            callbackTime: "any",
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
          const bad = FIELDS.find((k) => fe[k]);
          if (bad) focusField(bad);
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

  return (
    <form noValidate onSubmit={submit} onFocus={onFirstFocus} className="space-y-4" aria-describedby="enquiry-help">
      <Field
        id="name"
        label="Your name"
        autoComplete="name"
        inputRef={nameRef}
        value={contact.name}
        error={errorFor("name")}
        onChange={(v) => update("name", v)}
        onBlur={() => setTouched((t) => ({ ...t, name: true }))}
      />
      <Field
        id="phone"
        label="Phone number"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        inputRef={phoneRef}
        value={contact.phone}
        error={errorFor("phone")}
        onChange={(v) => update("phone", v)}
        onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
      />
      <Field
        id="email"
        label="Email"
        type="email"
        inputMode="email"
        autoComplete="email"
        enterKeyHint="send"
        inputRef={emailRef}
        value={contact.email}
        error={errorFor("email")}
        onChange={(v) => update("email", v)}
        onBlur={() => setTouched((t) => ({ ...t, email: true }))}
      />

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {submitError ? (
        <p role="alert" className="flex gap-2.5 rounded-xl bg-danger/12 p-3.5 text-[16px] leading-snug text-ink">
          <Alert className="mt-0.5 shrink-0 text-danger" width={18} height={18} />
          {submitError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary flex h-[58px] w-full items-center justify-center gap-2 rounded-full text-[18px] font-semibold transition-colors disabled:cursor-wait"
      >
        {submitting ? (
          <>
            <Spinner /> Sending…
          </>
        ) : (
          (config.funnel.submitLabel ?? "Check availability")
        )}
      </button>

      <p id="enquiry-help" className="flex gap-2 text-[14.5px] leading-snug text-muted">
        <Lock width={15} height={15} className="mt-0.5 shrink-0" />
        <span>
          We’ll only use these to call you about your party.{" "}
          <a
            href={config.venue.privacyPolicyUrl ?? "/privacy"}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-ink"
          >
            Privacy
          </a>
        </span>
      </p>
    </form>
  );
}

function Field({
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
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[15.5px] font-medium text-ink">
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
          "mt-1.5 block h-14 w-full rounded-xl border bg-canvas px-4 text-[17px] text-ink transition-[border-color,box-shadow] outline-none placeholder:text-muted focus:border-action focus:ring-4 focus:ring-action/25",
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
