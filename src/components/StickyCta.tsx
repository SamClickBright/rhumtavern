"use client";

import { useEffect, useState } from "react";
import type { ClientConfig } from "@/config/types";
import { cn, Logo } from "./Brand";
import { Phone } from "./icons";
import { BackToFunnel, CallLink } from "./VenueActions";

/**
 * Once the visitor has scrolled past the questions to read about the venue,
 * keeps a way back in reach: a bar along the bottom on phones, along the top
 * on desktop. Hidden again near the closing call to action, which says the
 * same thing (it's the only other "Check availability" button below the
 * funnel, so two gold buttons never show at once). Once some questions are
 * answered it says "Finish your enquiry" rather than starting over.
 */
export function StickyCta({ config }: { config: ClientConfig }) {
  const [show, setShow] = useState(false);
  // Questions still to answer, once the visitor has started (0 = not started).
  const [left, setLeft] = useState(0);

  useEffect(() => {
    const funnel = document.getElementById("enquire");
    const end = document.getElementById("final-cta");
    if (!funnel) return;
    let pastFunnel = false;
    let atEnd = false;
    const update = () => {
      // The funnel is off screen whenever the bar shows, so its step can't change meanwhile.
      const step = Number(funnel.dataset.progress ?? 0);
      const total = Number(funnel.dataset.steps ?? 0);
      setLeft(step > 0 && total > step ? total - step : 0);
      setShow(pastFunnel && !atEnd);
    };

    const funnelObserver = new IntersectionObserver(([e]) => {
      pastFunnel = !e.isIntersecting && e.boundingClientRect.bottom <= 0;
      update();
    });
    funnelObserver.observe(funnel);

    const endObserver = end
      ? new IntersectionObserver(
          ([e]) => {
            atEnd = e.isIntersecting;
            update();
          },
          { rootMargin: "0px 0px -20% 0px" },
        )
      : null;
    if (end) endObserver?.observe(end);

    return () => {
      funnelObserver.disconnect();
      endObserver?.disconnect();
    };
  }, []);

  const venue = config.id;
  const c = config.contact;

  return (
    <div
      inert={!show}
      aria-hidden={!show}
      className={cn(
        "fixed inset-x-0 z-40 border-line bg-canvas/94 backdrop-blur-xl transition-transform duration-300 ease-out-soft",
        // Phones: along the bottom, under the thumb.
        "pb-safe bottom-0 border-t px-5 pt-3 sm:px-8",
        // Desktop: along the top, out of the way of the reading.
        "lg:top-0 lg:bottom-auto lg:border-t-0 lg:border-b lg:px-0 lg:pt-0 lg:pb-0",
        show ? "translate-y-0" : "translate-y-full lg:-translate-y-full",
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 lg:h-[72px] lg:px-8">
        <a href={config.venue.websiteUrl} aria-label={`${config.venue.name} website`} className="hidden lg:block">
          <Logo config={config} variant="dark" className="h-12" />
        </a>
        <p className="hidden flex-1 text-[16px] font-bold text-ink lg:block">
          {left
            ? `${left} ${left === 1 ? "question" : "questions"} left. Your answers are saved.`
            : config.branding.reassurance}
        </p>
        {c.hidePhone ? null : (
          <CallLink
            href={`tel:${c.phoneHref}`}
            venue={venue}
            location="sticky_bar"
            className="tabular inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-full border border-line px-5 text-[16.5px] font-bold text-brand transition-colors hover:border-ink/50 lg:h-12"
          >
            <Phone width={18} height={18} />
            <span className="sr-only lg:not-sr-only">{c.phone}</span>
            <span className="lg:hidden">Call</span>
          </CallLink>
        )}
        <BackToFunnel
          venue={venue}
          location="sticky_bar"
          className="btn-primary inline-flex h-14 flex-1 items-center justify-center rounded-full px-7 text-[18px] font-bold transition-colors lg:h-12 lg:flex-none"
        >
          {left ? "Finish your enquiry" : (config.branding.ctaButton ?? "Check availability")}
        </BackToFunnel>
      </div>
    </div>
  );
}
