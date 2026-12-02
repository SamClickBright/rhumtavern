"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { LandingContent } from "@/config/types";
import { cn } from "./Brand";
import { pushEvent } from "@/lib/tracking";

type Groups = NonNullable<LandingContent["packages"]>["groups"];

/** Package menus in tabs, one framed card per package. */
export function PackageTabs({ groups, venue }: { groups: Groups; venue: string }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = groups[active];

  function select(i: number, focus = false) {
    setActive(i);
    if (focus) tabs.current[i]?.focus();
    pushEvent("packages_tab", { venue, tab: groups[i].id });
  }

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = groups.length - 1;
    const to =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (to === null) return;
    e.preventDefault();
    select(to, true);
  }

  return (
    <div className="mt-10">
      {/* Scrolls sideways on small phones rather than wrapping into a ragged block. */}
      <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <div role="tablist" aria-label="Package menus" className="inline-flex gap-1 rounded-full border border-line bg-surface p-1">
          {groups.map((g, i) => (
            <button
              key={g.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`${base}-tab-${g.id}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "h-12 shrink-0 rounded-full px-5 text-[16.5px] font-bold whitespace-nowrap transition-colors",
                i === active ? "bg-brand text-brand-contrast" : "text-brand hover:bg-canvas",
              )}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${group.id}`}
        tabIndex={0}
        className="mt-8 outline-none"
      >
        {group.intro ? <p className="max-w-[64ch] text-[17.5px] leading-relaxed text-ink">{group.intro}</p> : null}
        <ul
          key={group.id}
          className={cn(
            "mt-6 grid animate-fade gap-4 sm:grid-cols-2",
            group.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
          )}
        >
          {group.items.map((item) => (
            <li key={item.name} className="ticket flex flex-col px-6 pt-7 pb-6">
              <p className="font-display text-[1.65rem] leading-tight text-brand">{item.name}</p>
              <p className="mt-1.5 flex items-baseline gap-2">
                <span className="tabular font-display text-[2.3rem] leading-none text-brand">{item.price}</span>
                {item.unit ? <span className="text-[15.5px] font-bold text-muted">{item.unit}</span> : null}
              </p>
              <ul className="mt-5 space-y-3 border-t border-line pt-5">
                {item.lines.map((line) => (
                  <li key={line} className="flex gap-3 text-[17px] leading-snug text-ink">
                    <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rotate-45 bg-accent" />
                    {line}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
