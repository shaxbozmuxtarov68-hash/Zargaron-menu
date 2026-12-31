import { ArrowRight, Check, Users } from 'lucide-react';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { ScrollReveal } from '../components/ScrollReveal';
import { PAGE_BANNER_SLIDES, RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language } from '../types/restaurant';

interface BanquetsPageProps {
  lang: Language;
  t: TranslationBundle;
  onRequestBanquet: (prefillNote: string) => void;
}

export function BanquetsPage({ lang, t, onRequestBanquet }: BanquetsPageProps) {
  const b = t.banquetsPage;
  const halls = t.aboutPage.halls;

  return (
    <div className="page-enter bg-[#F7F4EE] text-[#1A1A1A]">
      {/* Deep Navy Editorial Page Header with Auto-Cycling Banquet Hall Photos */}
      <PageHeroBanner slides={PAGE_BANNER_SLIDES.banquets} lang={lang}>
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C5A880]">
          {b.kicker}
        </p>
        <h1
          className="mt-4 max-w-3xl font-display text-4xl font-normal leading-[1.08] text-[#F5F2EB] sm:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          {b.titleLeading}{' '}
          <em className="font-display italic font-normal text-[#E5D3B3]">
            {b.titleItalic}
          </em>
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#C8D4E6] sm:text-base">
          {b.subtitle}
        </p>
      </PageHeroBanner>

      {/* Set-Menu Packages Grid (#F7F4EE) */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E1B24]">
              {b.formatsKicker}
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal text-[#1A1A1A] sm:text-5xl">
              {b.formatsTitleLeading}{' '}
              <em className="font-display italic font-normal text-[#5C5852]">
                {b.formatsTitleItalic}
              </em>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {b.packages.map((pkg, idx) => (
              <ScrollReveal key={pkg.id} delayMs={idx * 80}>
                <article className="flex h-full flex-col justify-between border border-[#E5DFD3] bg-[#FFFFFF] p-7 sm:p-8">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9E1B24]">
                      {pkg.tier}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-normal leading-snug text-[#1A1A1A]">
                      {pkg.title}
                    </h3>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-[#E5DFD3] py-3 text-xs text-[#5C5852]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#1A1A1A]">
                        <Users className="h-3.5 w-3.5 text-[#C5A880]" aria-hidden="true" />
                        {pkg.guests}
                      </span>
                      <span aria-hidden="true" className="text-[#D5CEC1]">
                        |
                      </span>
                      <span>{pkg.priceHint}</span>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#5C5852]">
                      {pkg.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {pkg.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#3B3834]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#9E1B24]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRequestBanquet(`${b.prefillNote}${pkg.title}`)}
                    className="mt-8 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 border border-[#0A1628] bg-[#FFFFFF] px-5 text-xs font-semibold tracking-[0.12em] uppercase text-[#0A1628] transition-colors hover:bg-[#0A1628] hover:text-[#F5F2EB]"
                  >
                    <span>{b.ctaButton}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tour Groups & Guides Spotlight (Deep Samarkand Navy with Restaurant Backdrop) */}
      <section className="relative overflow-hidden border-y border-[#1E3352] bg-[#0A1628] py-20 text-[#F5F2EB] sm:py-28">
        <img
          src="/assets/aistudio/photo_2026-12-31_01-14-26_b757dc5a.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0A1628]/88"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C5A880]">
                {b.tourKicker}
              </p>
              <h2 className="mt-4 font-display text-3xl font-normal leading-tight text-[#F5F2EB] sm:text-5xl">
                {b.tourTitle}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#C8D4E6] sm:text-base">
                {b.tourDescription}
              </p>

              <ul className="mt-7 space-y-3.5 border-t border-[#1E3352] pt-6">
                {b.tourAdvantages.map((adv) => (
                  <li
                    key={adv}
                    className="flex items-start gap-3 text-sm text-[#D8E2F0]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A880]"
                      aria-hidden="true"
                    />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onRequestBanquet(b.prefillNote)}
                  data-testid="banquet-request-cta"
                  className="inline-flex h-12 cursor-pointer items-center justify-center gap-2.5 bg-[#C5A880] px-7 text-xs font-semibold tracking-[0.14em] uppercase text-[#0A1628] transition-colors hover:bg-[#F5F2EB]"
                >
                  <span>{b.ctaButton}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100} className="lg:col-span-6">
              <div className="border border-[#1E3352] bg-[#102038] p-3">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={RESTAURANT_INFO.banquetBannerImage}
                    alt={RESTAURANT_INFO.address[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between pt-3 text-xs text-[#B6C2D4]">
                  <span>{RESTAURANT_INFO.addressLandmark[lang]}</span>
                  <span className="tabular-nums text-[#C5A880]">
                    {RESTAURANT_INFO.phoneDisplay}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Halls Capacity Summary + Closing CTA (#F7F4EE) */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E1B24]">
              {b.hallsKicker}
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal text-[#1A1A1A] sm:text-4xl">
              {b.hallsTitle}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {halls.map((hall) => (
              <div
                key={hall.id}
                className="border border-[#E5DFD3] bg-[#FFFFFF] p-6"
              >
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9E1B24]">
                  {hall.capacity}
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#1A1A1A]">
                  {hall.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                  {hall.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[#E5DFD3] bg-[#FFFFFF] p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <h3 className="font-display text-3xl font-normal text-[#1A1A1A]">
                {b.ctaTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                {b.ctaSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onRequestBanquet(b.prefillNote)}
              className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 bg-[#0A1628] px-7 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F2EB] transition-colors hover:bg-[#9E1B24]"
            >
              <span>{b.ctaButton}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
