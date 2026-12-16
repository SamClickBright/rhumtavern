import Image from "next/image";
import type { ReactNode } from "react";
import type { ClientConfig } from "@/config/types";
import { Logo } from "@/components/Brand";
import { ICONS } from "@/components/Mark";
import { Calendar, Check, Glass, MapPin, Phone, Plus, Star } from "@/components/icons";
import { StickyEnquire } from "@/components/enquiry/StickyEnquire";
import { QuizCard } from "./QuizCard";

const wrap = "mx-auto w-full max-w-[1100px] px-5 sm:px-8";
const h2 = "font-display text-[30px] leading-[1.12] text-ink text-balance sm:text-[40px]";
const STEP_ICONS = [Calendar, Phone, Glass];

/** Headline with one *word* underlined, as on the free-quote.uk pages. */
function Underlined({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("*") ? (
          <span key={i} className="underline decoration-[3px] underline-offset-[6px] sm:decoration-[4px] sm:underline-offset-[8px]">
            {p.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mx-auto w-fit rounded-full bg-[color-mix(in_srgb,var(--c-action)_14%,var(--c-background))] px-4 py-1.5 text-[13px] font-bold tracking-[0.06em] text-action uppercase">
      {children}
    </p>
  );
}

function Cta({ children }: { children: ReactNode }) {
  return (
    <div className="mt-10 text-center">
      <a
        href="#quote"
        className="btn-primary inline-flex h-[54px] items-center justify-center rounded-lg px-8 text-[17px] font-bold shadow-[0_6px_16px_-6px_color-mix(in_srgb,var(--c-action)_60%,transparent)] transition-colors"
      >
        {children}
      </a>
    </div>
  );
}

/**
 * Card layout (`funnel.mode: "card"`), after the free-quote.uk landing pages:
 * the questions in a white card over a full-width photo, a navy strip of
 * ticks, then centred sections with pill labels and a button back to the
 * card after each. Sections render only when configured.
 */
export function QuizLanding({ config }: { config: ClientConfig }) {
  const b = config.branding;
  const l = config.landing ?? {};
  const c = config.contact;
  const cta = b.ctaButton ?? "Check availability";

  return (
    <>
      <a
        href="#quote"
        className="sr-only rounded-lg bg-action text-[16px] font-bold text-action-contrast focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-5 focus:py-3"
      >
        Skip to the questions
      </a>

      <main>
        {/* Hero: photo, headline, the question card. */}
        <section className="relative overflow-hidden bg-panel pb-10 sm:pb-16">
          <Image
            src={b.heroImage.src}
            alt=""
            fill
            preload
            sizes="100vw"
            style={b.heroImage.position ? { objectPosition: b.heroImage.position } : undefined}
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.55),rgb(0_0_0/0.35)_45%,rgb(0_0_0/0.55))]" />

          <div className="relative mx-auto w-full max-w-[900px] px-4 sm:px-8">
            <div className="flex items-center justify-between pt-3 sm:pt-6">
              <a href={config.venue.websiteUrl} aria-label={`${config.venue.name} website`}>
                <Logo config={config} variant="light" className="h-11 sm:h-16" preload />
              </a>
              {l.rating ? (
                <p className="flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2 shadow-lg">
                  <Star width={22} height={22} className="text-[#F5A524]" />
                  <span className="text-[13px] leading-tight text-muted">
                    <span className="block font-bold text-ink">{l.rating.source}</span>
                    <span className="font-bold text-[#E07A00]">{l.rating.score}/5</span> from {l.rating.count} reviews
                  </span>
                </p>
              ) : null}
            </div>

            <h1 className="mx-auto mt-4 text-center font-display text-balance sm:max-w-[22ch] text-[29px] leading-[1.12] min-[400px]:text-[31px] text-white [text-shadow:0_2px_12px_rgb(0_0_0/0.35)] sm:mt-8 sm:text-[48px] lg:text-[54px]">
              <Underlined text={b.headline} />
            </h1>
            {b.subheadline ? (
              <p className="mx-auto mt-4 hidden max-w-[46ch] text-center text-[17px] leading-relaxed font-medium text-white/95 sm:block [text-shadow:0_1px_8px_rgb(0_0_0/0.4)] sm:text-[19px]">
                {b.subheadline}
              </p>
            ) : null}

            <div id="quote" className="mt-5 scroll-mt-4 rounded-lg border-4 border-action bg-canvas px-4 pt-5 pb-6 shadow-2xl sm:mt-8 sm:px-10 sm:pt-8 sm:pb-8">
              <div className="text-center">
                <h2 className="text-[22px] leading-tight font-bold text-ink sm:text-[28px]">{b.ctaTitle ?? "Check availability"}</h2>
                {b.reassurance ? (
                  <p className="mx-auto mt-2 w-fit rounded-md bg-[color-mix(in_srgb,var(--c-text)_8%,var(--c-background))] px-2.5 py-0.5 text-[15px] text-muted italic">{b.reassurance}</p>
                ) : null}
              </div>
              <div className="mt-4">
                <QuizCard config={config} />
              </div>
            </div>
          </div>
        </section>

        {l.badges?.length ? (
          <section aria-label="Why book with us" className="bg-panel py-7 text-panel-contrast sm:py-8">
            <ul className={`${wrap} flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-10`}>
              {l.badges.map((badge) => (
                <li key={badge.label} className="flex items-center gap-3 text-[17px] font-semibold">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-action text-action-contrast">
                    <Check width={16} height={16} />
                  </span>
                  {badge.label}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {l.howItWorks?.steps.length ? (
          <section className="bg-canvas py-16 sm:py-24">
            <div className={`${wrap} text-center`}>
              <Eyebrow>How it works</Eyebrow>
              <h2 className={`${h2} mx-auto mt-4 max-w-[20ch]`}>{l.howItWorks.title}</h2>
              <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
                {l.howItWorks.steps.map((s, i) => {
                  const Icon = STEP_ICONS[i % STEP_ICONS.length];
                  return (
                    <li key={s.title} className="flex flex-col items-center">
                      <span className="relative grid size-20 place-items-center rounded-full bg-action text-action-contrast shadow-[0_8px_20px_-8px_color-mix(in_srgb,var(--c-action)_60%,transparent)]">
                        <Icon width={34} height={34} />
                        <span className="absolute -right-1 -bottom-1 grid size-8 place-items-center rounded-full bg-panel text-[14px] font-bold text-panel-contrast ring-4 ring-canvas">
                          {i + 1}
                        </span>
                      </span>
                      <h3 className="mt-6 text-[20px] font-bold text-ink">{s.title}</h3>
                      <p className="mt-2 max-w-[34ch] text-[16.5px] leading-relaxed text-muted">{s.text}</p>
                    </li>
                  );
                })}
              </ol>
              <Cta>{cta}</Cta>
            </div>
          </section>
        ) : null}

        {l.reviews?.items.length ? (
          <section className="bg-surface py-16 sm:py-24">
            <div className={`${wrap} text-center`}>
              <Eyebrow>Reviews</Eyebrow>
              <h2 className={`${h2} mx-auto mt-4 max-w-[20ch]`}>{l.reviews.title}</h2>
              <ul className="mt-10 grid gap-5 text-left md:grid-cols-2">
                {l.reviews.items.map((r) => (
                  <li key={r.source} className="rounded-2xl bg-canvas p-6 shadow-sm ring-1 ring-line">
                    <p aria-label="5 stars" className="flex gap-1 text-[#F5A524]">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} width={20} height={20} />
                      ))}
                    </p>
                    <blockquote className="mt-4 text-[17px] leading-relaxed text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
                    <p className="mt-4 border-t border-line pt-4 text-[15px] font-bold text-ink">{r.source}</p>
                  </li>
                ))}
              </ul>
              <Cta>{cta}</Cta>
            </div>
          </section>
        ) : null}

        {l.about ? (
          <section className="bg-[color-mix(in_srgb,var(--c-action)_6%,var(--c-background))] py-16 sm:py-24">
            <div className={`${wrap} text-center`}>
              <Eyebrow>What’s included</Eyebrow>
              <h2 className={`${h2} mx-auto mt-4 max-w-[20ch]`}>{l.about.title}</h2>
              <p className="mx-auto mt-4 max-w-[58ch] text-[17.5px] leading-relaxed text-muted">{l.about.body}</p>
              <ul className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                {l.about.features.map((f) => {
                  const Icon = ICONS[f.icon];
                  return (
                    <li key={f.title} className="flex flex-col items-center">
                      {f.image ? (
                        <span className="relative">
                          <span className="relative block size-44 overflow-hidden rounded-full shadow-lg ring-4 ring-canvas">
                            <Image
                              src={f.image.src}
                              alt={f.image.alt}
                              fill
                              sizes="176px"
                              style={f.image.position ? { objectPosition: f.image.position } : undefined}
                              className="object-cover"
                            />
                          </span>
                          <span className="absolute right-1 bottom-1 grid size-12 place-items-center rounded-full bg-action text-action-contrast ring-4 ring-canvas">
                            <Icon width={22} height={22} />
                          </span>
                        </span>
                      ) : null}
                      <h3 className="mt-6 text-[19px] font-bold text-ink">{f.title}</h3>
                      <p className="mt-2 max-w-[32ch] text-[16.5px] leading-relaxed text-muted">{f.text}</p>
                    </li>
                  );
                })}
              </ul>
              <Cta>{cta}</Cta>
            </div>
          </section>
        ) : null}

        {l.spaces?.items.length ? (
          <section className="bg-surface py-16 sm:py-24">
            <div className={`${wrap} text-center`}>
              <Eyebrow>Spaces</Eyebrow>
              <h2 className={`${h2} mx-auto mt-4 max-w-[20ch]`}>{l.spaces.title}</h2>
              {l.spaces.intro ? (
                <p className="mx-auto mt-4 max-w-[56ch] text-[17.5px] leading-relaxed text-muted">{l.spaces.intro}</p>
              ) : null}
              <ul className="mt-10 grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
                {l.spaces.items.map((s) => (
                  <li key={s.name} className="overflow-hidden rounded-2xl bg-canvas shadow-sm ring-1 ring-line">
                    <span className="relative block aspect-[4/3] bg-panel">
                      <Image
                        src={s.image.src}
                        alt={s.image.alt}
                        fill
                        sizes="(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw"
                        style={s.image.position ? { objectPosition: s.image.position } : undefined}
                        className="object-cover"
                      />
                    </span>
                    <div className="p-5">
                      <h3 className="text-[19px] leading-tight font-bold text-ink">{s.name}</h3>
                      <p className="mt-1 text-[15.5px] font-bold text-action">{s.capacity}</p>
                      <p className="mt-2 text-[16px] leading-relaxed text-muted">{s.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Cta>{cta}</Cta>
            </div>
          </section>
        ) : null}

        {l.addOns?.items.length ? (
          <section className="bg-canvas py-16 sm:py-24">
            <div className={`${wrap} text-center`}>
              <Eyebrow>Make it special</Eyebrow>
              <h2 className={`${h2} mx-auto mt-4 max-w-[20ch]`}>{l.addOns.title}</h2>
              {l.addOns.intro ? (
                <p className="mx-auto mt-4 max-w-[52ch] text-[17.5px] leading-relaxed text-muted">{l.addOns.intro}</p>
              ) : null}
              <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {l.addOns.items.map((a) => (
                  <li key={a.name} className="flex flex-col items-center rounded-xl border-2 border-line bg-surface px-3 py-5">
                    <span aria-hidden className="text-[36px] leading-none">
                      {a.emoji}
                    </span>
                    <span className="mt-3 text-[16px] leading-tight font-bold text-ink">{a.name}</span>
                    {a.text ? <span className="mt-1 text-[14.5px] leading-snug text-muted">{a.text}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {l.gallery?.images.length ? (
          <section className="bg-surface py-16 sm:py-24">
            <div className={`${wrap} text-center`}>
              <Eyebrow>Gallery</Eyebrow>
              <h2 className={`${h2} mx-auto mt-4 max-w-[22ch]`}>{l.gallery.title}</h2>
              <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                {l.gallery.images.map((img) => (
                  <li key={img.src} className="relative aspect-square overflow-hidden rounded-xl">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 340px, 50vw"
                      style={img.position ? { objectPosition: img.position } : undefined}
                      className="object-cover"
                    />
                  </li>
                ))}
              </ul>
              <Cta>{cta}</Cta>
            </div>
          </section>
        ) : null}

        {l.faqs?.items.length ? (
          <section className="bg-canvas py-16 sm:py-24">
            <div className="mx-auto w-full max-w-[760px] px-5 text-center sm:px-8">
              <Eyebrow>FAQ</Eyebrow>
              <h2 className={`${h2} mt-4`}>{l.faqs.title}</h2>
              <div className="mt-10 space-y-3 text-left">
                {l.faqs.items.map((item) => (
                  <details key={item.question} className="group rounded-xl border-2 border-line bg-surface px-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <Plus className="shrink-0 text-action transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="pb-5 text-[16.5px] leading-relaxed text-muted">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {l.visit ? (
          <section className="bg-surface py-16 sm:py-20">
            <div className={`${wrap} text-center`}>
              <Eyebrow>Find us</Eyebrow>
              <h2 className={`${h2} mt-4`}>{l.visit.title}</h2>
              <p className="mx-auto mt-4 max-w-[50ch] text-[17.5px] leading-relaxed text-muted">{l.visit.text}</p>
              {c.address ? (
                <p className="mt-5 inline-flex items-center gap-2 text-[17px] font-semibold text-ink">
                  <MapPin width={18} height={18} className="text-action" /> {c.address}
                </p>
              ) : null}
              {l.visit.mapUrl ? (
                <p className="mt-5">
                  <a
                    href={l.visit.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center rounded-lg border-2 border-line bg-canvas px-6 text-[16px] font-bold text-ink transition-colors hover:border-[color-mix(in_srgb,var(--c-text)_40%,var(--c-border))]"
                  >
                    Open in Google Maps
                  </a>
                </p>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* Closing call to action on a darkened photo. */}
        <section id="closing-cta" className="relative overflow-hidden py-20 text-center sm:py-28">
          <Image
            src={(l.gallery?.images[0] ?? b.heroImage).src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-black/65" />
          <div className={`${wrap} relative`}>
            <h2 className="font-display text-[30px] leading-[1.15] text-white sm:text-[44px]">{b.ctaText ?? b.ctaTitle}</h2>
            <p className="mx-auto mt-4 max-w-[48ch] text-[17.5px] leading-relaxed text-white/90">{b.subheadline}</p>
            <Cta>{cta}</Cta>
          </div>
        </section>
      </main>

      <footer className="bg-panel text-panel-contrast/85">
        <div className={`${wrap} flex flex-col items-center gap-4 py-10 pb-28 text-center text-[15px] sm:flex-row sm:justify-between sm:pb-10 sm:text-left`}>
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

      <StickyEnquire label={cta} targetId="quote" />
    </>
  );
}
