import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import type { ClientConfig, InfoIcon } from "@/config/types";
import { Arch } from "./Arch";
import { Logo } from "./Brand";
import { BackToFunnel, CallLink } from "./VenueActions";
import {
  Calendar,
  Car,
  Clock,
  Facebook,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  Music,
  Phone,
  Plus,
  Sparkle,
  Users,
  Utensils,
  Wallet,
} from "./icons";

const ICONS: Record<InfoIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  users: Users,
  car: Car,
  leaf: Leaf,
  music: Music,
  utensils: Utensils,
  wallet: Wallet,
  pin: MapPin,
  sparkle: Sparkle,
  calendar: Calendar,
  clock: Clock,
  phone: Phone,
};

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const h2 = "font-display text-[2.15rem] leading-[1.06] font-medium tracking-[-0.02em] text-balance sm:text-[2.9rem]";

/**
 * Short venue information below the funnel: key facts, about, how it works,
 * gallery, FAQs and where to find the venue. All content comes from
 * `config.landing`; each block renders only if it's configured.
 */
export function VenueInfo({ config }: { config: ClientConfig }) {
  const l = config.landing ?? {};
  const c = config.contact;
  const venue = config.id;
  const arch = (config.theme.frame ?? "arch") === "arch";

  return (
    <>
      {l.badges?.length ? (
        <section aria-label="Key facts" className="border-t border-line bg-surface">
          <ul className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>
            {l.badges.map((b, i) => {
              const Icon = ICONS[b.icon];
              return (
                <li
                  key={b.label}
                  className={`flex items-center gap-3 py-5 text-[15.5px] font-semibold text-ink sm:text-[16.5px] lg:justify-center lg:py-6 ${
                    i % 2 === 1 ? "pl-4 lg:pl-0" : ""
                  } ${i > 0 ? "lg:border-l lg:border-line" : ""}`}
                >
                  <Icon width={22} height={22} className="shrink-0 text-accent" />
                  {b.label}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {l.about ? (
        <section className="border-t border-line bg-canvas py-16 sm:py-24">
          <div className={`${wrap} grid items-end gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20`}>
            {arch ? (
              <Arch className="mx-auto aspect-[4/5] w-full max-w-[380px] lg:mx-0 lg:max-w-none">
                <Image
                  src={l.about.image.src}
                  alt={l.about.image.alt}
                  fill
                  sizes="(min-width: 1024px) 420px, 380px"
                  style={l.about.image.position ? { objectPosition: l.about.image.position } : undefined}
                  className="object-cover"
                />
              </Arch>
            ) : (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-surface">
                <Image
                  src={l.about.image.src}
                  alt={l.about.image.alt}
                  fill
                  sizes="(min-width: 1024px) 460px, 100vw"
                  style={l.about.image.position ? { objectPosition: l.about.image.position } : undefined}
                  className="object-cover"
                />
              </div>
            )}
            <div className="pb-2">
              <h2 className={`${h2} text-brand`}>{l.about.title}</h2>
              <p className="mt-5 max-w-[60ch] text-[18px] leading-relaxed text-muted text-pretty">{l.about.body}</p>
              <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">
                {l.about.features.map((feat) => (
                  <div key={feat.title} className="border-t border-line py-5">
                    <dt className="text-[17.5px] font-semibold text-ink">{feat.title}</dt>
                    <dd className="mt-1.5 text-[16px] leading-relaxed text-muted">{feat.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      ) : null}

      {l.howItWorks ? (
        <section className="border-t border-line bg-surface py-16 sm:py-24">
          <div className={wrap}>
            <h2 className={`${h2} max-w-2xl text-brand`}>{l.howItWorks.title}</h2>
            {/* A real sequence, so it's numbered and joined by a line. */}
            <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              <span
                aria-hidden
                className="absolute top-5 bottom-5 left-5 w-px bg-line md:top-5 md:right-[calc(33.333%-41px)] md:bottom-auto md:left-5 md:h-px md:w-auto"
              />
              {l.howItWorks.steps.map((s, i) => (
                <li key={s.title} className="relative flex gap-5 md:block">
                  <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-brand bg-surface font-display text-[1.25rem] text-brand">
                    {i + 1}
                  </span>
                  <div className="md:mt-6 md:pr-6">
                    <p className="text-[19px] font-semibold text-ink">{s.title}</p>
                    <p className="mt-2 max-w-[38ch] text-[16.5px] leading-relaxed text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <BackToFunnel
              venue={venue}
              location="how_it_works"
              className="btn-primary mt-12 inline-flex h-14 items-center justify-center rounded-full px-8 text-[17px] font-semibold transition-colors"
            >
              Check availability
            </BackToFunnel>
          </div>
        </section>
      ) : null}

      {l.gallery?.images.length ? (
        <section className="border-t border-line bg-canvas py-16 sm:py-24">
          <div className={wrap}>
            <h2 className={`${h2} text-brand`}>{l.gallery.title}</h2>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:h-[560px] lg:grid-cols-[1.35fr_1fr_1fr] lg:grid-rows-2">
              {l.gallery.images.slice(0, 4).map((img, i) => (
                <div
                  key={img.src}
                  className={[
                    "relative overflow-hidden bg-brand",
                    i === 0
                      ? `col-span-2 aspect-[16/10] lg:col-span-1 lg:row-span-2 lg:aspect-auto ${arch ? "rounded-t-full" : "rounded-[14px]"}`
                      : "",
                    i === 1 || i === 2 ? "aspect-square rounded-[14px] lg:aspect-auto" : "",
                    i === 3 ? "col-span-2 aspect-[16/9] rounded-[14px] lg:aspect-auto" : "",
                  ].join(" ")}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes={i === 0 || i === 3 ? "(min-width: 1024px) 480px, 100vw" : "(min-width: 1024px) 340px, 50vw"}
                    style={img.position ? { objectPosition: img.position } : undefined}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {l.faqs?.items.length ? (
        <section className="border-t border-line bg-canvas py-16 sm:py-24">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20`}>
            <h2 className={`${h2} text-brand`}>{l.faqs.title}</h2>
            <div className="border-b border-line">
              {l.faqs.items.map((item) => (
                <details key={item.question} className="group border-t border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[18px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <Plus className="shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="max-w-[62ch] pb-6 text-[16.5px] leading-relaxed text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-panel py-16 text-panel-contrast sm:py-24">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-20`}>
          <div>
            <h2 className={h2}>Check availability for your date</h2>
            <p className="mt-4 max-w-[52ch] text-[18px] leading-relaxed text-panel-contrast/90">
              Popular dates go quickly. Answer six quick questions and we&apos;ll call you at a time that suits you.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BackToFunnel
                venue={venue}
                location="footer_cta"
                className="btn-light inline-flex h-14 items-center justify-center rounded-full px-8 text-[17px] font-semibold transition-colors"
              >
                Check availability
              </BackToFunnel>
              <CallLink
                href={`tel:${c.phoneHref}`}
                venue={venue}
                location="footer_cta"
                className="tabular inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/35 px-7 text-[17px] font-semibold transition-colors hover:border-white/70"
              >
                <Phone width={18} height={18} /> Call {c.phone}
              </CallLink>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            {l.visit ? (
              <>
                <h3 className="font-display text-[1.75rem] leading-tight font-medium">{l.visit.title}</h3>
                <p className="mt-2 text-[16.5px] leading-relaxed text-panel-contrast/85">{l.visit.text}</p>
              </>
            ) : null}
            <ul className="mt-6 space-y-4 text-[16.5px]">
              {c.address ? (
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 shrink-0 text-panel-accent" />
                  <span>
                    {c.address}
                    {l.visit?.mapUrl ? (
                      <a
                        href={l.visit.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block font-semibold text-panel-accent underline underline-offset-4"
                      >
                        Open in Google Maps
                      </a>
                    ) : null}
                  </span>
                </li>
              ) : null}
              <li className="flex gap-3">
                <Phone className="mt-0.5 shrink-0 text-panel-accent" />
                <CallLink href={`tel:${c.phoneHref}`} venue={venue} location="visit_card" className="tabular hover:underline">
                  {c.phone}
                </CallLink>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 shrink-0 text-panel-accent" />
                <a href={`mailto:${c.email}`} className="break-all hover:underline">
                  {c.email}
                </a>
              </li>
            </ul>
            {c.instagramUrl || c.facebookUrl ? (
              <div className="mt-6 flex gap-3">
                {c.instagramUrl ? (
                  <a
                    href={c.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${config.venue.name} on Instagram`}
                    className="grid size-11 place-items-center rounded-full border border-white/30 transition-colors hover:border-white/70"
                  >
                    <Instagram />
                  </a>
                ) : null}
                {c.facebookUrl ? (
                  <a
                    href={c.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${config.venue.name} on Facebook`}
                    className="grid size-11 place-items-center rounded-full border border-white/30 transition-colors hover:border-white/70"
                  >
                    <Facebook />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-panel text-panel-contrast/80">
        <div className={`${wrap} flex flex-col items-center justify-between gap-4 py-8 text-[14.5px] sm:flex-row`}>
          <Logo config={config} variant="light" className="h-12" />
          <p>
            © {config.venue.name}, {config.venue.location}
          </p>
          <nav className="flex gap-6">
            <a href={config.venue.privacyPolicyUrl ?? "/privacy"} className="hover:text-panel-contrast hover:underline">
              Privacy
            </a>
            <a href={config.venue.websiteUrl} className="hover:text-panel-contrast hover:underline">
              Main website
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
