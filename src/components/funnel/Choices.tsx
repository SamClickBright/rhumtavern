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

/**
 * Round radio marker on every option, so each one reads as "pick one":
 * an empty ring, or filled in the action colour with a tick.
 */
function Marker({ checked, onPhoto, small }: { checked: boolean; onPhoto?: boolean; small?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center rounded-full border-2 transition-colors duration-200",
        small ? "size-5" : "size-6",
        // Hover brightens the ring but never turns it gold: gold means picked.
        checked
          ? "border-action bg-action text-action-contrast"
          : onPhoto
            ? "border-white/85 bg-black/35 group-hover:border-white group-hover:bg-black/55"
            : "border-ink/60 bg-canvas group-hover:border-ink/85",
      )}
    >
      {checked ? <Check width={small ? 12 : 14} height={small ? 12 : 14} className="animate-pop" /> : null}
    </span>
  );
}

/**
 * Option frame. At rest the edge is at least 3:1 against the page so each
 * option reads as something to tap; hover makes it brighter, still neutral;
 * only a picked option goes gold.
 */
const frame = (checked: boolean) =>
  checked
    ? "border-action bg-[color-mix(in_srgb,var(--c-action)_9%,var(--c-surface))] shadow-[0_0_0_1px_var(--c-action)]"
    : "border-ink/50 bg-surface hover:border-ink/75";

/* --------------------------------- photo card -------------------------------- */

/** A framed card: photo on top, label underneath so it stays readable on any photo. */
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
    <label
      className={cn(
        "group flex h-full cursor-pointer select-none flex-col rounded-[16px] border p-1.5 transition-[border-color,background-color,box-shadow] duration-200",
        frame(checked),
        focusRing,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} className="sr-only" {...radioHandlers(base)} />
      <span className="relative block aspect-[4/3] overflow-hidden rounded-[11px] bg-accent-soft/40">
        <Image
          src={image.src}
          alt=""
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          style={image.position ? { objectPosition: image.position } : undefined}
          className="object-cover transition-[filter] duration-200 group-hover:brightness-[1.06]"
        />
        <span className="absolute top-2 right-2">
          <Marker checked={checked} onPhoto />
        </span>
      </span>
      <span className="block px-2 pt-3 pb-2 sm:px-2.5">
        <span className="block text-[17px] leading-[1.25] font-bold text-brand sm:text-[18px]">{label}</span>
        {description ? (
          <span className="mt-1 block text-[15px] leading-snug text-muted sm:text-[15.5px]">{description}</span>
        ) : null}
      </span>
    </label>
  );
}

/**
 * Big photo card, two to a row on phones, with the label on the photo. On
 * phones the height follows the screen so all three rows of six fit on the
 * first screen under the photo band; desktop uses a fixed shape.
 */
export function PhotoTile({
  label,
  image,
  sizes,
  eager,
  ...base
}: BaseProps & {
  label: string;
  image: { src: string; alt: string; position?: string };
  sizes: string;
  eager?: boolean;
}) {
  const { checked, name, value } = base;
  return (
    <label
      className={cn(
        "group relative block cursor-pointer select-none overflow-hidden rounded-2xl bg-panel transition-shadow duration-200",
        // A fixed height first: older Facebook and Instagram webviews ignore svh.
        "max-lg:h-[132px] max-lg:supports-[height:1svh]:h-[clamp(100px,calc((100svh_-_282px)/3),190px)] lg:aspect-[4/3]",
        checked
          ? "shadow-[0_0_0_3px_var(--c-canvas),0_0_0_6px_var(--c-action)]"
          : "shadow-[0_1px_2px_rgb(0_0_0/0.12),0_4px_14px_-4px_rgb(0_0_0/0.18)]",
        focusRing,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} className="sr-only" {...radioHandlers(base)} />
      <Image
        src={image.src}
        alt=""
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        style={image.position ? { objectPosition: image.position } : undefined}
        className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.04]"
      />
      {/* Dark at the foot so the white label reads on any photo. */}
      <span
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.82)_0%,rgb(0_0_0/0.5)_34%,rgb(0_0_0/0)_62%)]"
      />
      <span className="absolute top-2 right-2">
        <Marker checked={checked} onPhoto />
      </span>
      <span className="absolute inset-x-0 bottom-0 px-3 pb-2.5 text-[17px] leading-[1.15] font-bold text-white text-balance min-[400px]:text-[18px] lg:text-[17px]">
        {label}
      </span>
    </label>
  );
}

/** Compact answer button, two to a row: label, optional small line, radio marker. */
export function PillChoice({
  label,
  sub,
  leading,
  className,
  ...base
}: BaseProps & { label: string; sub?: string; leading?: ReactNode; className?: string }) {
  const { checked, name, value } = base;
  return (
    <label
      className={cn(
        "group relative flex min-h-[62px] cursor-pointer select-none items-center gap-3 rounded-[14px] border px-4 py-2.5 text-left transition-[border-color,background-color,box-shadow] duration-200",
        frame(checked),
        focusRing,
        className,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} className="sr-only" {...radioHandlers(base)} />
      {leading}
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] leading-snug font-bold text-brand min-[400px]:text-[18px]">{label}</span>
        {sub ? <span className="block text-[14.5px] leading-snug text-muted">{sub}</span> : null}
      </span>
      <Marker checked={checked} />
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
        "group relative flex cursor-pointer select-none items-center gap-4 rounded-[14px] border text-left transition-[border-color,background-color,box-shadow] duration-200",
        compact ? "min-h-[62px] px-4 py-3" : "min-h-[70px] px-4 py-3.5 sm:px-5",
        frame(checked),
        focusRing,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} className="sr-only" {...radioHandlers(base)} />
      {leading}
      <span className="min-w-0 flex-1">
        <span className="block text-[18px] leading-snug font-bold text-brand">{label}</span>
        {description ? <span className="mt-0.5 block text-[15.5px] leading-snug text-muted">{description}</span> : null}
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
        "relative flex cursor-pointer select-none flex-col items-center justify-center rounded-[14px] border px-2 text-center transition-colors duration-200",
        wide ? "min-h-[64px] py-3" : "min-h-[96px] py-3",
        checked
          ? "border-action bg-action text-action-contrast"
          : "border-ink/50 bg-surface text-brand hover:border-ink/75",
        focusRing,
        className,
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} className="sr-only" {...radioHandlers(base)} />
      {top ? (
        <span className={cn("text-[15px] font-bold", checked ? "text-action-contrast/85" : "text-muted")}>{top}</span>
      ) : null}
      <span
        className={cn(
          "tabular leading-none",
          wide ? "text-[18px] font-bold" : "mt-1 font-display text-[2rem] font-bold",
        )}
      >
        {main}
      </span>
      <span className={cn("mt-1 text-[15px]", checked ? "text-action-contrast/85" : "text-muted")}>{bottom}</span>
    </label>
  );
}
