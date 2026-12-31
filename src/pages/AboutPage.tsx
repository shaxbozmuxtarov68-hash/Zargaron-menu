import { ArrowRight } from 'lucide-react';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { ScrollReveal } from '../components/ScrollReveal';
import { PAGE_BANNER_SLIDES, RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language, MenuSectionGroupId, PageId } from '../types/restaurant';

interface AboutPageProps {
  lang: Language;
  t: TranslationBundle;
  onNavigate: (page: PageId, menuGroup?: MenuSectionGroupId) => void;
}

export function AboutPage({ lang, t, onNavigate }: AboutPageProps) {
  const a = t.aboutPage;

  return (
    <div className="page-enter bg-[#F7F4EE] text-[#1A1A1A]">
      {/* Deep Navy Editorial Page Header with Auto-Cycling Restaurant Photos */}
      <PageHeroBanner slides={PAGE_BANNER_SLIDES.about} lang={lang}>
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C5A880]">
          {a.kicker}
        </p>
        <h1
          className="mt-4 max-w-3xl font-display text-4xl font-normal leading-[1.08] text-[#F5F2EB] sm:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          {a.titleLeading}{' '}
          <em className="font-display italic font-normal text-[#E5D3B3]">
            {a.titleItalic}
          </em>
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#C8D4E6] sm:text-base">
          {a.subtitle}
        </p>
      </PageHeroBanner>

      {/* Story Split Section (#F7F4EE) */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E1B24]">
                {a.storyKicker}
              </p>
              <h2 className="mt-4 font-display text-3xl font-normal leading-tight text-[#1A1A1A] sm:text-5xl">
                {a.storyTitle}
              </h2>
              <div className="mt-7 space-y-5 text-sm leading-relaxed text-[#5C5852] sm:text-[15px]">
                {a.storyParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100} className="lg:col-span-6">
              <div className="border border-[#E5DFD3] bg-[#FFFFFF] p-3">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/assets/aistudio/photo_2026-12-31_01-15-17_4e108db9.jpg"
                    alt={RESTAURANT_INFO.address[lang]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between pt-3 text-xs text-[#5C5852]">
                  <span>{RESTAURANT_INFO.address[lang]}</span>
                  <span className="tracking-[0.12em] uppercase text-[#8E7755]">
                    {RESTAURANT_INFO.city[lang]}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4 Big Editorial Numbers (Deep Samarkand Navy with Architectural Backdrop) */}
      <section className="relative overflow-hidden border-y border-[#1E3352] bg-[#0A1628] py-16 text-[#F5F2EB] sm:py-20">
        <img
          src="/assets/aistudio/photo_2026-12-31_01-14-51_b6241d17.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0A1628]/86"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 divide-y divide-[#1E3352] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {a.stats.map((stat) => (
              <div key={stat.label} className="px-4 py-6 text-center sm:px-6 sm:py-4">
                <p className="font-display text-5xl font-normal text-[#C5A880] tabular-nums sm:text-6xl">
                  {stat.value}
                </p>
                <p className="mt-3 text-xs leading-relaxed tracking-[0.06em] text-[#C8D4E6]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Halls Showcase (#FFFFFF / #F7F4EE) */}
      <section className="border-b border-[#E5DFD3] bg-[#FFFFFF] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E1B24]">
              {a.hallsKicker}
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal text-[#1A1A1A] sm:text-5xl">
              {a.hallsTitleLeading}{' '}
              <em className="font-display italic font-normal text-[#5C5852]">
                {a.hallsTitleItalic}
              </em>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {a.halls.map((hall, idx) => (
              <ScrollReveal key={hall.id} delayMs={idx * 90}>
                <article className="group flex h-full flex-col border border-[#E5DFD3] bg-[#F7F4EE]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={hall.image}
                      alt={hall.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9E1B24]">
                        {hall.capacity}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-medium text-[#1A1A1A]">
                        {hall.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">
                        {hall.description}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kitchen Philosophy 3 Pillars (#F7F4EE) */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E1B24]">
              {a.kitchenKicker}
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal text-[#1A1A1A] sm:text-5xl">
              {a.kitchenTitleLeading}{' '}
              <em className="font-display italic font-normal text-[#5C5852]">
                {a.kitchenTitleItalic}
              </em>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#E5DFD3] pt-10 md:grid-cols-3">
            {a.kitchenPillars.map((pillar) => (
              <div key={pillar.number} className="space-y-3">
                <span className="font-display text-3xl italic text-[#C5A880]">
                  {pillar.number}
                </span>
                <h3 className="font-display text-2xl font-medium text-[#1A1A1A]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5C5852]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Closing Editorial CTA */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-[#E5DFD3] bg-[#FFFFFF] p-8 sm:flex-row sm:items-center sm:p-10">
            <h3 className="font-display text-3xl font-normal text-[#1A1A1A]">
              {a.ctaTitle}
            </h3>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contacts')}
                className="inline-flex h-11 cursor-pointer items-center justify-center bg-[#0A1628] px-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F2EB] transition-colors hover:bg-[#9E1B24]"
              >
                {a.ctaReserve}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('menu', 'all')}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 border border-[#E5DFD3] bg-[#FFFFFF] px-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#1A1A1A] transition-colors hover:border-[#0A1628]"
              >
                <span>{a.ctaMenu}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
