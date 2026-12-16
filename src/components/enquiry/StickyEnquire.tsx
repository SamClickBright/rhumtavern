"use client";

import { useEffect, useState } from "react";
import { pushEvent } from "@/lib/tracking";

/**
 * Phones only: a bar with the enquiry button once the form has scrolled out
 * of view, so the next step is always one tap away. Hidden while the form is
 * on screen.
 */
export function StickyEnquire({ label, targetId = "enquire" }: { label: string; targetId?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const form = document.getElementById(targetId);
    const closing = document.getElementById("closing-cta");
    if (!form || typeof IntersectionObserver === "undefined") return;
    // Shown below the form (above it, the form is coming up anyway), and
    // hidden again where the closing section has its own button.
    let pastForm = false;
    let atClosing = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === form) pastForm = !e.isIntersecting && e.boundingClientRect.top < 0;
        if (e.target === closing) atClosing = e.isIntersecting;
      }
      setShow(pastForm && !atClosing);
    });
    io.observe(form);
    if (closing) io.observe(closing);
    return () => io.disconnect();
  }, [targetId]);

  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/92 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-300 sm:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <a
        href={`#${targetId}`}
        tabIndex={show ? 0 : -1}
        onClick={() => {
          pushEvent("sticky_cta_click", {});
          window.setTimeout(() => document.getElementById("name")?.focus({ preventScroll: true }), 450);
        }}
        className="btn-primary flex h-14 w-full items-center justify-center rounded-full text-[18px] font-semibold"
      >
        {label}
      </a>
    </div>
  );
}
