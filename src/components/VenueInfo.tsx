import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import type { ClientConfig, InfoIcon } from "@/config/types";
import { Logo } from "./Brand";
import { BackToFunnel, CallLink } from "./VenueActions";
import {
  ArrowRight,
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
const eyebrow = "text-[13px] font-semibold tracking-[0.16em] uppercase";
const h2 = "font-display text-[2.1rem] leading-[1.08] font-medium tracking-[-0.02em] text-balance sm:text-[2.75rem]";

/**
 * Short venue information below the funnel: trust badges, about, how it
 * works, gallery, FAQs and where to find the venue. All content comes from
 * `config.landing`; each block renders only if it's configured.
 */
export function VenueInfo({ config }: { config: ClientConfig }) {
  const l = config.landing ?? {};
  const c = config.contact;
  const venue = config.id;

  return (
    <>
      {l.badges?.length ? (
        <section aria-label="Why the venue" className="bg-brand text-brand-contrast">
          <ul className={`${wrap} grid grid-cols-2 gap-x-5 gap-y-6 py-9 sm:py-10 lg:grid-cols-4`}>
            {l.badges.map((b) => {
              const Icon = ICONS[b.icon];
              return (
                <li key={b.label} className="flex items-center gap-3.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-accent-soft ring-1 ring-white/15">
                    <Icon width={22} height={22} />
                  </span>
                  <span className="text-[15.5px] leading-snug font-semibold">{b.label}</span>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {l.about ? (
        <section className="bg-canvas py-16 sm:py-24">
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-brand shadow-[0_30px_60px_-40px_var(--c-brand)] lg:aspect-[4/5]">
              <Image
                src={l.about.image.src}
                alt={l.about.image.alt}
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              {l.about.eyebrow ? <p className={`${eyebrow} text-muted`}>{l.about.eyebrow}</p> : null}
              <h2 className={`${h2} mt-3 text-brand`}>{l.about.title}</h2>
              <p className="mt-5 text-[17.5px] leading-relaxed text-muted text-pretty">{l.about.body}</p>
              <ul className="mt-9 grid gap-6 sm:grid-cols-2">
                {l.about.features.map((feat) => {
                  const Icon = ICONS[feat.icon];
                  return (
                    <li key={feat.title} className="flex gap-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface text-brand">
                        <Icon width={21} height={21} />
                      </span>
                      <div>
                        <p className="text-[17px] font-semibold text-ink">{feat.title}</p>
                        <p className="mt-1 text-[15.5px] leading-snug text-muted">{feat.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      {l.howItWorks ? (
        <section className="border-y border-line bg-surface py-16 sm:py-20">
          <div className={wrap}>
            <p className={`${eyebrow} text-center text-muted`}>How it works</p>
            <h2 className={`${h2} mx-auto mt-3 max-w-2xl text-center text-brand`}>{l.howItWorks.title}</h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
              {l.howItWorks.steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl border border-line bg-canvas p-6 sm:p-7">
                  <span className="grid size-10 place-items-center rounded-full bg-accent text-[16px] font-bold text-accent-contrast">
                    {i + 1}
                  </span>
                  <p className="mt-5 text-[18.5px] font-semibold text-ink">{s.title}</p>
                  <p className="mt-2 text-[16px] leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex justify-center">
              <BackToFunnel
                venue={venue}
                location="how_it_works"
                className="btn-accent group inline-flex h-14 items-center justify-center gap-2 rounded-full px-8 text-[17px] font-bold shadow-[0_14px_30px_-12px_var(--c-accent)] transition hover:brightness-105"
              >
                Check availability
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </BackToFunnel>
            </div>
          </div>
        </section>
      ) : null}

      {l.gallery?.images.length ? (
        <section className="bg-canvas pt-16 sm:pt-24">
          <div className={wrap}>
            <h2 className={`${h2} text-brand`}>{l.gallery.title}</h2>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {l.gallery.images.map((img) => (
                <div key={img.src} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-brand">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 270px, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {l.faqs?.items.length ? (
        <section className="bg-canvas py-16 sm:py-24">
          <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
            <h2 className={`${h2} text-brand`}>{l.faqs.title}</h2>
            <div className="mt-8 space-y-3">
              {l.faqs.items.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-2xl border border-line bg-surface open:shadow-[0_16px_36px_-28px_var(--c-brand)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[17px] font-semibold text-ink sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <Plus className="shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="px-5 pb-5 text-[16px] leading-relaxed text-muted sm:px-6 sm:pb-6">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="grain relative isolate bg-brand py-16 text-brand-contrast sm:py-20">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16`}>
          <div>
            <h2 className={h2}>Check availability for your date</h2>
            <p className="mt-4 max-w-lg text-[17.5px] leading-relaxed text-brand-contrast/90">
              Popular dates go quickly. Answer six quick questions and we&apos;ll call you at a time that suits you.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BackToFunnel
                venue={venue}
                location="footer_cta"
                className="btn-accent group inline-flex h-14 items-center justify-center gap-2 rounded-full px-8 text-[17px] font-bold transition hover:brightness-105"
              >
                Check availability
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </BackToFunnel>
              <CallLink
                href={`tel:${c.phoneHref}`}
                venue={venue}
                location="footer_cta"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/30 px-7 text-[16px] font-semibold transition hover:bg-white/10"
              >
                <Phone width={18} height={18} /> {c.phone}
              </CallLink>
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-8">
            {l.visit ? (
              <>
                <h3 className="font-display text-[1.6rem] leading-tight font-medium">{l.visit.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-brand-contrast/85">{l.visit.text}</p>
              </>
            ) : null}
            <ul className="mt-6 space-y-4 text-[16px]">
              {c.address ? (
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 shrink-0 text-accent-soft" />
                  <span>
                    {c.address}
                    {l.visit?.mapUrl ? (
                      <a
                        href={l.visit.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block font-semibold text-accent-soft underline-offset-4 hover:underline"
                      >
                        Open in Google Maps
                      </a>
                    ) : null}
                  </span>
                </li>
              ) : null}
              <li className="flex gap-3">
                <Phone className="mt-0.5 shrink-0 text-accent-soft" />
                <CallLink href={`tel:${c.phoneHref}`} venue={venue} location="visit_card" className="hover:underline">
                  {c.phone}
                </CallLink>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 shrink-0 text-accent-soft" />
                <a href={`mailto:${c.email}`} className="break-all hover:underline">
                  {c.email}
                </a>
              </li>
            </ul>
            {c.instagramUrl || c.facebookUrl ? (
              <div className="mt-6 flex gap-3 border-t border-white/15 pt-6">
                {c.instagramUrl ? (
                  <a
                    href={c.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${config.venue.name} on Instagram`}
                    className="grid size-11 place-items-center rounded-full border border-white/25 transition hover:bg-white/10"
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
                    className="grid size-11 place-items-center rounded-full border border-white/25 transition hover:bg-white/10"
                  >
                    <Facebook />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-brand text-brand-contrast/80">
        <div className={`${wrap} flex flex-col items-center justify-between gap-4 py-8 text-[14px] sm:flex-row`}>
          <Logo config={config} variant="light" className="h-12" />
          <p>
            © {config.venue.name}, {config.venue.location}
          </p>
          <nav className="flex gap-5">
            <a href={config.venue.privacyPolicyUrl ?? "/privacy"} className="hover:text-brand-contrast hover:underline">
              Privacy
            </a>
            <a href={config.venue.websiteUrl} className="hover:text-brand-contrast hover:underline">
              Main website
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
