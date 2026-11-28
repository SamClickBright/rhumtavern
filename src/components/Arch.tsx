import type { ReactNode } from "react";
import { cn } from "./Brand";

/**
 * The page's signature shape: a photo framed like an arched conservatory
 * window, with a thin gilt keyline around it.
 */
export function Arch({
  children,
  className,
  tone = "light",
  reveal,
}: {
  children: ReactNode;
  className?: string;
  /** "dark" when the arch sits on the night-green background. */
  tone?: "light" | "dark";
  /** Play the one-off opening animation (use once per page). */
  reveal?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-t-full border p-2 sm:p-2.5",
        tone === "dark" ? "border-accent/55" : "border-accent/70",
        className,
      )}
    >
      <div className={cn("relative h-full w-full overflow-hidden rounded-t-full bg-brand", reveal && "animate-reveal")}>
        {children}
      </div>
    </div>
  );
}
