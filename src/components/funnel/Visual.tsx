"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { ClientConfig, ImageAsset } from "@/config/types";
import { cn, Headline, Logo } from "@/components/Brand";
import { Check, MapPin, Phone } from "@/components/icons";
import { pushEvent } from "@/lib/tracking";

/** Cross-fades to a new photo whenever `image` changes. */
function CrossfadeImage({ image, sizes, preload }: { image: ImageAsset; sizes: string; preload?: boolean }) {
  const [layers, setLayers] = useState<ImageAsset[]>([image]);
  const [current, setCurrent] = useState(image.src);

  if (image.src !== current) {
    setCurrent(image.src);
    setLayers((prev) => [...prev.slice(-1), image]);
  }

  return (
    <>
      {layers.map((layer, i) => (
        <div
          key={layer.src}
          className={cn("absolute inset-0", i > 0 && "animate-fade")}
          onAnimationEnd={i > 0 ? () => setLayers((l) => l.slice(-1)) : undefined}
        >
          <Image
            src={layer.src}
            alt={layer.alt}
            fill
            sizes={sizes}
            preload={preload && layer.src === layers[0].src && layers.length === 1}
            className="animate-drift object-cover"
          />
        </div>
      ))}
    </>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[13.5px] font-medium tracking-wide text-brand-contrast backdrop-blur-md">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-accent" />
      </span>
      {children}
    </span>
  );
}

/** Desktop: sticky photo column with the venue pitch. */
export function DesktopVisual({
  config,
  image,
  children,
}: {
  config: ClientConfig;
  image: ImageAsset;
  children?: ReactNode;
}) {
  const b = config.branding;
  return (
    <aside className="relative hidden lg:block">
      <div className="grain sticky top-0 isolate flex h-dvh flex-col justify-between overflow-hidden bg-brand p-10 text-brand-contrast xl:p-14">
        <div className="absolute inset-0 -z-10">
          <CrossfadeImage image={image} sizes="(min-width: 1280px) 50vw, 46vw" preload />
          <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/70 to-brand/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand/60 to-transparent" />
        </div>

        <a href={config.venue.websiteUrl} className="block w-fit animate-fade" aria-label={`${config.venue.name} website`}>
          <Logo config={config} variant="light" className="h-[86px] xl:h-[100px]" preload />
        </a>

        {children ?? (
          <div className="max-w-xl animate-fade-up">
            {b.eyebrow ? <Eyebrow>{b.eyebrow}</Eyebrow> : null}
            <h1 className="mt-6 font-display text-[3.2rem] leading-[1.02] font-medium tracking-[-0.02em] text-balance xl:text-[4rem]">
              <Headline text={b.headline} accentClassName="text-accent-soft" />
            </h1>
            <p className="mt-5 max-w-md text-[18px] leading-relaxed text-brand-contrast/95 text-pretty">
              {b.subheadline}
            </p>
            <ul className="mt-9 grid max-w-lg grid-cols-2 gap-x-6 gap-y-3.5">
              {b.trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-[15.5px] leading-snug text-brand-contrast">
                  <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-accent/90 text-accent-contrast">
                    <Check width={12} height={12} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex items-center justify-between gap-6 border-t border-white/20 pt-5 text-[14px] text-brand-contrast/90">
          <span className="inline-flex items-center gap-2">
            <MapPin width={16} height={16} />
            {config.venue.location}
          </span>
          <a
            href={`tel:${config.contact.phoneHref}`}
            onClick={() => pushEvent("click_to_call", { venue: config.id, location: "side_panel" })}
            className="inline-flex items-center gap-2 transition-colors hover:text-brand-contrast"
          >
            <Phone width={16} height={16} />
            {config.contact.phone}
          </a>
        </div>
      </div>
    </aside>
  );
}

/** Mobile: photo band with the headline, shown on the first step only. */
export function MobileHero({ config }: { config: ClientConfig }) {
  const b = config.branding;
  return (
    <section className="grain relative isolate overflow-hidden bg-brand text-brand-contrast lg:hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={b.heroImage.src}
          alt={b.heroImage.alt}
          fill
          sizes="100vw"
          preload
          className="animate-drift object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/75 to-brand/40" />
      </div>
      <div className="px-5 pt-[calc(5.25rem+env(safe-area-inset-top))] pb-12 sm:px-8 sm:pt-32">
        {b.eyebrow ? <Eyebrow>{b.eyebrow}</Eyebrow> : null}
        <h1 className="mt-3.5 max-w-md font-display text-[2.2rem] leading-[1.05] font-medium tracking-[-0.02em] text-balance sm:text-[3.4rem]">
          <Headline text={b.headline} accentClassName="text-accent-soft" />
        </h1>
        <p className="mt-3 hidden max-w-md text-[17px] leading-relaxed text-brand-contrast/95 text-pretty sm:block">
          {b.subheadline}
        </p>
      </div>
    </section>
  );
}
