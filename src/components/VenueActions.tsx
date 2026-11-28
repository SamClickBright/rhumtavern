"use client";

import type { ReactNode } from "react";
import { pushEvent } from "@/lib/tracking";

/** Scrolls back up to the funnel and focuses the current question. */
export function BackToFunnel({
  children,
  className,
  location,
  venue,
}: {
  children: ReactNode;
  className?: string;
  location: string;
  venue: string;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        const funnel = document.getElementById("enquire");
        funnel?.scrollIntoView({ behavior: "smooth", block: "start" });
        window.setTimeout(() => funnel?.querySelector<HTMLElement>("h2[tabindex]")?.focus({ preventScroll: true }), 600);
        pushEvent("cta_click", { venue, location });
      }}
    >
      {children}
    </button>
  );
}

export function CallLink({
  href,
  children,
  className,
  location,
  venue,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  location: string;
  venue: string;
}) {
  return (
    <a href={href} className={className} onClick={() => pushEvent("click_to_call", { venue, location })}>
      {children}
    </a>
  );
}
