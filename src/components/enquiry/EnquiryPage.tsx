import Image from "next/image";
import type { ClientConfig } from "@/config/types";
import { Logo } from "@/components/Brand";
import { Facebook, Instagram, MapPin, Plus } from "@/components/icons";
import { EnquiryForm } from "./EnquiryForm";
import { StickyEnquire } from "./StickyEnquire";

const wrap = "mx-auto w-full max-w-[1160px] px-5 sm:px-8";
const h2 = "font-display text-[2rem] leading-[1.05] text-ink text-balance sm:text-[2.75rem]";

/**
 * Single-page enquiry layout (`funnel.mode: "form"`), after The Bank's page:
 * the offer and the form first, then what's included, who it's for, photos,
 * how it works and questions. One decorative device, the Copacabana wave
 * band; everything else is type, space and photos.
 */
export function EnquiryPage({ config }: { config: ClientConfig }) {
  const b = config.branding;
  const l = config.landing ?? {};
  const c = config.contact;

  return (
    <>
      <a
        href="#enquire"
        className="sr-only rounded-full bg-action text-[16px] font-semibold text-action-contrast focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-5 focus:py-3"
      >
        Skip to the form
      </a>

      <header className={`${wrap} flex h-[72px] items-center sm:h-24`}>
        <a href={config.venue.websiteUrl} aria-label={`${config.venue.name} website`}>
          <Logo config={config} variant="light" className="h-11 sm:h-14" preload />
        </a>
      </header>

      <main>
        {/* Offer and form. Phones: photo, headline, form. Desktop: copy and photo left, form right. */}
        <section className={`${wrap} grid gap-y-7 pb-12 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-x-16 lg:pb-20`}>
          <div className="flex flex-col lg:pt-6">
            <div className="relative -mx-5 aspect-[2/1] overflow-hidden sm:mx-0 sm:rounded-[28px] lg:order-last lg:mt-10 lg:aspect-[16/10]">
              <Image
                src={b.heroImage.src}
                alt={b.heroImage.alt}
                fill
                preload
                sizes="(min-width: 1024px) 620px, (min-width: 640px) 90vw, 100vw"
                style={b.heroImage.position ? { objectPosition: b.heroImage.position } : undefined}
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="mt-7 max-w-[13ch] font-display text-[2.6rem] leading-[1.02] text-ink sm:text-[3.6rem] lg:mt-0 lg:text-[4.4rem]">
                {b.headline}
              </h1>
              <p className="mt-4 max-w-[34ch] text-[18px] leading-[1.5] text-muted text-pretty sm:text-[20px]">
                {b.subheadline}
              </p>
              {b.keyFacts?.length ? (
                // Phones: the subheadline already says this, so the form comes up sooner.
                <dl className="mt-7 hidden max-w-[30rem] grid-cols-3 border-y border-line sm:grid">
                  {b.keyFacts.map((f, i) => (
                    <div key={f.label} className={`py-4 ${i > 0 ? "border-l border-line pl-4" : ""}`}>
                      <dt className="text-[14px] text-muted">{f.label}</dt>
                      <dd className="tabular mt-0.5 text-[18px] font-semibold text-ink">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </div>

          <div id="enquire" className="scroll-mt-6 lg:pt-6">
            <div className="rounded-[28px] bg-surface p-5 sm:p-8 lg:sticky lg:top-8">
              <h2 className="font-display text-[1.75rem] leading-tight text-ink">{b.ctaTitle ?? "Check availability"}</h2>
              {b.ctaText ? <p className="mt-2 mb-6 text-[16.5px] leading-relaxed text-muted">{b.ctaText}</p> : null}
              <EnquiryForm config={config} />
            </div>
          </div>
        </section>

        <div aria-hidden className="waves h-9" />

        {l.about ? (
          <section className="py-16 sm:py-24">
            <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-20`}>
              <div>
                <h2 className={h2}>{l.about.title}</h2>
                <p className="mt-4 max-w-[58ch] text-[18px] leading-relaxed text-muted text-pretty">{l.about.body}</p>
                <dl className="mt-8 grid gap-x-10 sm:grid-cols-2">
                  {l.about.features.map((f) => (
                    <div key={f.title} className="border-t border-line py-5">
                      <dt className="text-[18px] font-semibold text-ink">{f.title}</dt>
                      <dd className="mt-1.5 text-[16.5px] leading-relaxed text-muted">{f.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] max-lg:mx-auto max-lg:w-full max-lg:max-w-[460px]">
                <Image
                  src={l.about.image.src}
                  alt={l.about.image.alt}
                  fill
                  sizes="(min-width: 1024px) 460px, (min-width: 520px) 460px, 100vw"
                  style={l.about.image.position ? { objectPosition: l.about.image.position } : undefined}
                  className="object-cover"
                />
              </div>
            </div>
          </section>
        ) : null}

        {l.occasions?.items.length ? (
          <section className="border-t border-line py-16 sm:py-24">
            <div className={wrap}>
              <h2 className={h2}>{l.occasions.title}</h2>
              <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
                {l.occasions.items.map((o) => (
                  <li key={o.name} className="border-t border-line py-5">
                    <p className="text-[18px] font-semibold text-ink">{o.name}</p>
                    <p className="mt-1.5 text-[16.5px] leading-relaxed text-muted">{o.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {l.gallery?.images.length ? (
          <section aria-label={l.gallery.title} className="pb-16 sm:pb-24">
            {/* Phones: a swipeable row. Desktop: one even row. */}
            <ul
              className={`mx-auto flex max-w-[1160px] snap-x snap-mandatory gap-3 overflow-x-auto px-5 [scrollbar-width:none] sm:px-8 lg:grid lg:gap-5 lg:overflow-visible ${
                l.gallery.images.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
              }`}
            >
              {l.gallery.images.slice(0, 4).map((img) => (
                <li
                  key={img.src}
                  className="relative aspect-[4/5] w-[78%] shrink-0 snap-center overflow-hidden rounded-[22px] sm:w-[44%] lg:w-auto"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 270px, 78vw"
                    style={img.position ? { objectPosition: img.position } : undefined}
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {l.howItWorks?.steps.length ? (
          <section className="border-t border-line py-16 sm:py-24">
            <div className={wrap}>
              <h2 className={h2}>{l.howItWorks.title}</h2>
              <ol className="mt-8 grid gap-x-10 md:grid-cols-3">
                {l.howItWorks.steps.map((s, i) => (
                  <li key={s.title} className="border-t border-line py-5">
                    <span className="tabular font-display text-[1.5rem] text-action">{i + 1}</span>
                    <p className="mt-2 text-[18px] font-semibold text-ink">{s.title}</p>
                    <p className="mt-1.5 text-[16.5px] leading-relaxed text-muted">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        ) : null}

        {l.faqs?.items.length ? (
          <section className="border-t border-line py-16 sm:py-24">
            <div className={`${wrap} grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20`}>
              <h2 className={h2}>{l.faqs.title}</h2>
              <div className="border-b border-line">
                {l.faqs.items.map((item) => (
                  <details key={item.question} className="group border-t border-line">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[18px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <Plus className="shrink-0 text-muted transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="max-w-[60ch] pb-6 text-[16.5px] leading-relaxed text-muted">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section id="closing-cta" className="bg-surface py-16 sm:py-24">
          <div className={`${wrap} grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end`}>
            <div>
              <h2 className={h2}>{b.ctaTitle ?? "Check availability"}</h2>
              <p className="mt-4 max-w-[46ch] text-[18px] leading-relaxed text-muted">{b.reassurance}</p>
              <a
                href="#enquire"
                className="btn-primary mt-8 inline-flex h-[58px] items-center justify-center rounded-full px-9 text-[18px] font-semibold transition-colors max-sm:w-full"
              >
                {b.ctaButton ?? "Check availability"}
              </a>
            </div>
            <div className="text-[16.5px] leading-relaxed text-muted">
              {c.address ? (
                <p className="flex gap-2.5">
                  <MapPin className="mt-1 shrink-0" width={17} height={17} />
                  <span>
                    {c.address}
                    {l.visit?.mapUrl ? (
                      <a
                        href={l.visit.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block font-medium text-ink underline underline-offset-4"
                      >
                        Open in Google Maps
                      </a>
                    ) : null}
                  </span>
                </p>
              ) : null}
              {c.instagramUrl || c.facebookUrl ? (
                <div className="mt-6 flex gap-3">
                  {c.instagramUrl ? (
                    <a
                      href={c.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${config.venue.name} on Instagram`}
                      className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink/60"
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
                      className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink/60"
                    >
                      <Facebook />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className={`${wrap} flex flex-col items-center justify-between gap-4 py-8 pb-28 text-[15px] text-muted sm:flex-row sm:pb-8`}>
          <p>
            © {config.venue.name}, {config.venue.location}
          </p>
          <nav className="flex gap-6">
            <a href={config.venue.privacyPolicyUrl ?? "/privacy"} className="hover:text-ink hover:underline">
              Privacy
            </a>
            <a href={config.venue.websiteUrl} className="hover:text-ink hover:underline">
              Main website
            </a>
          </nav>
        </div>
      </footer>

      <StickyEnquire label={b.ctaButton ?? "Check availability"} />
    </>
  );
}
