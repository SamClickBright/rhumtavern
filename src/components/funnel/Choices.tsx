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
  "has-focus-visible:ring-2 has-focus-visible:ring-accent has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-canvas";

function Tick({ checked, className }: { checked: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-6 shrink-0 place-items-center rounded-full border transition-colors duration-300",
        checked ? "border-accent bg-accent text-accent-contrast" : "border-line bg-surface",
        className,
      )}
    >
      {checked ? <Check width={14} height={14} className="animate-pop" /> : null}
    </span>
  );
}

/* --------------------------------- photo card -------------------------------- */

export function ImageChoice({
  label,
  description,
  image,
  sizes,
  ...base
}: BaseProps & { label: string; description?: string; image: { src: string; alt: string }; sizes: string }) {
  const { checked, name, value } = base;
  return (
    <label
      className={cn(
        "group relative isolate block aspect-[4/5] cursor-pointer select-none overflow-hidden rounded-[20px] bg-brand shadow-sm transition-all duration-500 ease-out-soft sm:aspect-square",
        checked
          ? "shadow-[0_18px_40px_-18px_var(--c-brand)] ring-2 ring-accent ring-offset-2 ring-offset-canvas"
          : "hover:-translate-y-1 hover:shadow-xl",
        focusRing,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} className="sr-only" {...radioHandlers(base)} />
      <Image
        src={image.src}
        alt=""
        fill
        sizes={sizes}
        className={cn(
          "-z-10 object-cover transition-transform duration-[1.2s] ease-out-soft",
          checked ? "scale-110" : "group-hover:scale-105",
        )}
      />
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-brand from-0% via-brand/80 via-50% to-brand/10 to-85%"
      />
      <span className="absolute inset-x-0 bottom-0 p-3.5 text-brand-contrast [text-shadow:0_1px_12px_rgb(0_0_0/0.35)] sm:p-4">
        <span className="block font-display text-[1.28rem] leading-[1.1] font-semibold tracking-[-0.01em] sm:text-[1.45rem] xl:text-[1.24rem]">
          {label}
        </span>
        {description ? (
          <span className="mt-1 block text-[13.5px] leading-snug text-brand-contrast/95 sm:text-[14px] xl:text-[13.5px]">
            {description}
          </span>
        ) : null}
      </span>
      <Tick
        checked={checked}
        className={cn(
          "absolute top-3 right-3 backdrop-blur-sm",
          !checked && "border-white/50 bg-white/15",
        )}
      />
    </label>
  );
}

/* ---------------------------------- text tile --------------------------------- */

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
        "group relative flex cursor-pointer select-none items-center gap-4 rounded-2xl border text-left transition-all duration-300 ease-out-soft",
        compact ? "min-h-14 px-4 py-3" : "min-h-[68px] px-4 py-3.5 sm:px-5",
        checked
          ? "border-accent bg-[color-mix(in_srgb,var(--c-accent-soft)_26%,var(--c-surface))] shadow-[0_12px_32px_-18px_var(--c-accent)]"
          : "border-line bg-surface hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--c-accent)_55%,var(--c-border))] hover:shadow-[0_10px_24px_-18px_var(--c-brand)]",
        focusRing,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} className="sr-only" {...radioHandlers(base)} />
      {leading}
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] leading-snug font-semibold text-ink sm:text-[18px]">{label}</span>
        {description ? <span className="mt-0.5 block text-[15px] leading-snug text-muted">{description}</span> : null}
      </span>
      <Tick checked={checked} />
    </label>
  );
}

/* ---------------------------------- day chip ---------------------------------- */

export function ChipChoice({
  top,
  bottom,
  className,
  ...base
}: BaseProps & { top: string; bottom: string; className?: string }) {
  const { checked, name, value } = base;
  return (
    <label
      className={cn(
        "relative flex min-h-[76px] cursor-pointer select-none flex-col items-center justify-center rounded-2xl border px-2 py-3 text-center transition-all duration-300 ease-out-soft",
        checked
          ? "border-brand bg-brand text-brand-contrast shadow-[0_14px_30px_-16px_var(--c-brand)]"
          : "border-line bg-surface text-ink hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--c-accent)_55%,var(--c-border))]",
        focusRing,
        className,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} className="sr-only" {...radioHandlers(base)} />
      <span className="text-[16.5px] font-semibold">{top}</span>
      <span className={cn("mt-0.5 text-[14px]", checked ? "text-brand-contrast/85" : "text-muted")}>{bottom}</span>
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
            "w-[4px] rounded-full transition-colors duration-300",
            i < level ? (active ? "bg-brand" : "bg-accent") : "bg-line",
          )}
          style={{ height: `${28 + (i / Math.max(max - 1, 1)) * 72}%` }}
        />
      ))}
    </span>
  );
}
