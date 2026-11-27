import Image from "next/image";
import { Fragment } from "react";
import type { ClientConfig } from "@/config/types";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Logo({
  config,
  variant,
  className,
  preload,
}: {
  config: ClientConfig;
  variant: "light" | "dark";
  className?: string;
  preload?: boolean;
}) {
  const logo = variant === "light" ? config.branding.logoLight : config.branding.logoDark;
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      className={cn("w-auto object-contain", className)}
      unoptimized={logo.src.endsWith(".svg")}
      preload={preload}
    />
  );
}

/** Renders "*word*" as accent italics, e.g. "Your private *garden venue*". */
export function Headline({ text, accentClassName }: { text: string; accentClassName?: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={i} className={cn("italic", accentClassName)}>
            {part.slice(1, -1)}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
