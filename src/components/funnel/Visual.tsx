"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { ClientConfig, ImageAsset } from "@/config/types";
import { Arch } from "@/components/Arch";
import { cn, Headline, Logo } from "@/components/Brand";
import { Leaf, MapPin, Phone } from "@/components/icons";
import { pushEvent } from "@/lib/tracking";

/** Cross-fades to a new photo whenever `image` changes (a response to the visitor's choice). */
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
            className="object-cover"
          />
        </div>
      ))}
    </>
  );
}

/** Desktop: the night-green column with the arched window photo and the venue pitch. */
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
      <div className="sticky top-0 flex h-dvh flex-col bg-brand px-10 pt-9 pb-9 text-brand-contrast xl:px-14">
        <a href={config.venue.websiteUrl} className="block w-fit" aria-label={`${config.venue.name} website`}>
          <Logo config={config} variant="light" className="h-[68px]" preload />
        </a>

        <div className="flex min-h-0 flex-1 items-end pt-8">
          <Arch tone="dark" reveal className="h-full max-h-[540px] w-full max-w-[350px] xl:max-w-[390px]">
            {/* 1px on phones: the column is hidden there, so don't download a big image. */}
            <CrossfadeImage image={image} sizes="(min-width: 1024px) 390px, 1px" preload />
          </Arch>
        </div>

        {children ?? (
          <div className="mt-8 max-w-xl">
            {b.eyebrow ? <p className="text-[15px] font-medium text-accent-soft">{b.eyebrow}</p> : null}
            <h1 className="mt-2 font-display text-[2.7rem] leading-[1.04] font-medium tracking-[-0.015em] text-balance xl:text-[3.2rem]">
              <Headline text={b.headline} />
            </h1>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5">
              {b.trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2 text-[15.5px] text-brand-contrast/90">
                  <Leaf width={16} height={16} className="text-accent-soft" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-7 flex items-center justify-between gap-6 border-t border-white/15 pt-5 text-[14.5px] text-brand-contrast/85">
          <span className="inline-flex items-center gap-2">
            <MapPin width={16} height={16} />
            {config.venue.location}
          </span>
          <a
            href={`tel:${config.contact.phoneHref}`}
            onClick={() => pushEvent("click_to_call", { venue: config.id, location: "side_panel" })}
            className="tabular inline-flex items-center gap-2 transition-colors hover:text-brand-contrast"
          >
            <Phone width={16} height={16} />
            {config.contact.phone}
          </a>
        </div>
      </div>
    </aside>
  );
}

/** Mobile: the headline on linen, so the photo cards below are the first images seen. */
export function MobileHero({ config }: { config: ClientConfig }) {
  const b = config.branding;
  return (
    <section className="px-5 pt-6 sm:px-8 sm:pt-10 lg:hidden">
      {b.eyebrow ? (
        <p className="flex items-center gap-2 text-[15px] font-medium text-brand/80">
          <Leaf width={16} height={16} className="text-accent" />
          {b.eyebrow}
        </p>
      ) : null}
      <h1 className="mt-2 max-w-md font-display text-[2.35rem] leading-[1.04] font-medium tracking-[-0.02em] text-brand text-balance sm:text-[3.2rem]">
        <Headline text={b.headline} />
      </h1>
    </section>
  );
}
