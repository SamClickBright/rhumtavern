"use client";

import Image from "next/image";
import type { ReactNode, RefObject } from "react";
import { cn } from "@/components/Brand";
import { Check } from "@/components/icons";

/**
 * Native radio inputs (visually hidden) inside styled labels: screen readers
 * and keyboards get real radio-group behaviour for free.
 *
 * Tapping/clicking an option picks it and moves on. Arrow keys only pick, so
 * keyboard users aren't thrown to the next step while browsing options.
 */
export type Modality = RefObject<"pointer" | "keyboard">;

interface BaseProps {
  name: string;
  value: string;
  checked: boolean;
  modality: Modality;
  onPick: (value: string, advance: boolean) => void;
}

function radioHandlers({ value, modality, onPick }: Pick<BaseProps, "value" | "modality" | "onPick">) {
  return {
    onClick: () => {
      if (modality.current === "pointer") onPick(value, true);
    },
    onChange: () => {
      if (modality.current !== "pointer") onPick(value, false);
    },
  };
}

const focusRing =
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand";

/** Round radio marker: empty ring, or filled night-green with a tick. */
function Marker({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-[22px] shrink-0 place-items-center rounded-full border-[1.5px] transition-colors duration-200",
        checked ? "border-brand bg-brand text-brand-contrast" : "border-ink/30 bg-surface",
      )}
    >
      {checked ? <Check width={13} height={13} className="animate-pop" /> : null}
    </span>
  );
}

/* --------------------------------- photo card -------------------------------- */

/** Photo on top, label underneath: the label stays readable on any photo. */
export function ImageChoice({
  label,
  description,
  image,
  sizes,
  eager,
  ...base
}: BaseProps & {
  label: string;
  description?: string;
  image: { src: string; alt: string; position?: string };
  sizes: string;
  eager?: boolean;
}) {
  const { checked, name, value } = base;
  return (
    <label className={cn("group block cursor-pointer select-none rounded-[18px]", focusRing)}>
      <input type="radio" name={name} value={value} checked={checked} className="sr-only" {...radioHandlers(base)} />
      <span
        className={cn(
          "relative block aspect-[4/3] overflow-hidden rounded-[14px] bg-accent-soft/40 transition-shadow duration-200",
          checked ? "shadow-[0_0_0_2px_var(--c-background),0_0_0_4px_var(--c-brand)]" : "",
        )}
      >
        <Image
          src={image.src}
          alt=""
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          style={image.position ? { objectPosition: image.position } : undefined}
          className={cn("object-cover transition-[filter] duration-200", !checked && "group-hover:brightness-[1.06]")}
        />
        {checked ? (
          <span className="absolute top-2.5 right-2.5 grid size-7 animate-pop place-items-center rounded-full bg-brand text-brand-contrast">
            <Check width={15} height={15} />
          </span>
        ) : null}
      </span>
      <span className="mt-2.5 block px-0.5 text-[16.5px] leading-snug font-semibold text-ink">{label}</span>
      {description ? (
        <span className="mt-0.5 block px-0.5 text-[14.5px] leading-snug text-muted">{description}</span>
      ) : null}
    </label>
  );
}

/** Small photo at the start of a row option. Sharp even from small source photos. */
export function Thumbnail({ image }: { image: { src: string; alt: string; position?: string } }) {
  return (
    <span className="relative block h-[68px] w-[92px] shrink-0 overflow-hidden rounded-lg bg-accent-soft/40">
      <Image
        src={image.src}
        alt=""
        fill
        sizes="92px"
        loading="eager"
        style={image.position ? { objectPosition: image.position } : undefined}
        className="object-cover"
      />
    </span>
  );
}

/* ---------------------------------- text row ---------------------------------- */

export function TileChoice({
  label,
  description,
  leading,
  compact,
  ...base
}: BaseProps & { label: string; description?: string; leading?: ReactNode; compact?: boolean }) {
  const { checked, name, value } = base;
  return (
    <label
      className={cn(
        "relative flex cursor-pointer select-none items-center gap-4 rounded-xl border text-left transition-colors duration-200",
        compact ? "min-h-[58px] px-4 py-3" : "min-h-[66px] px-4 py-3.5 sm:px-5",
        checked
          ? "border-brand bg-[color-mix(in_srgb,var(--c-accent-soft)_42%,var(--c-surface))]"
          : "border-line bg-surface hover:border-ink/35",
        focusRing,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} className="sr-only" {...radioHandlers(base)} />
      {leading}
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] leading-snug font-semibold text-ink">{label}</span>
        {description ? <span className="mt-0.5 block text-[15px] leading-snug text-muted">{description}</span> : null}
      </span>
      <Marker checked={checked} />
    </label>
  );
}

/* ------------------------------- calendar block -------------------------------- */

/** A tear-off calendar block: weekday, big date, month. */
export function DateChoice({
  top,
  main,
  bottom,
  wide,
  className,
  ...base
}: BaseProps & { top: string; main: string; bottom: string; wide?: boolean; className?: string }) {
  const { checked, name, value } = base;
  return (
    <label
      className={cn(
        "relative flex cursor-pointer select-none flex-col items-center justify-center rounded-xl border px-2 text-center transition-colors duration-200",
        wide ? "min-h-[64px] py-3" : "min-h-[92px] py-3",
        checked ? "border-brand bg-brand text-brand-contrast" : "border-line bg-surface text-ink hover:border-ink/35",
        focusRing,
        className,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} className="sr-only" {...radioHandlers(base)} />
      {top ? (
        <span className={cn("text-[14px] font-semibold", checked ? "text-brand-contrast/85" : "text-muted")}>{top}</span>
      ) : null}
      <span
        className={cn(
          "tabular leading-none",
          wide ? "text-[17px] font-semibold" : "mt-1 font-display text-[1.9rem] font-medium",
        )}
      >
        {main}
      </span>
      <span className={cn("mt-1 text-[14px]", checked ? "text-brand-contrast/85" : "text-muted")}>{bottom}</span>
    </label>
  );
}

/* --------------------------------- scale meter -------------------------------- */

/** Little rising bars that hint at size: guests, budget. */
export function ScaleMeter({ level, max, active }: { level: number; max: number; active: boolean }) {
  return (
    <span aria-hidden className="flex h-7 w-9 shrink-0 items-end justify-center gap-[3px]">
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={cn(
            "w-[4px] rounded-full transition-colors duration-200",
            i < level ? (active ? "bg-brand" : "bg-accent") : "bg-line",
          )}
          style={{ height: `${28 + (i / Math.max(max - 1, 1)) * 72}%` }}
        />
      ))}
    </span>
  );
}
