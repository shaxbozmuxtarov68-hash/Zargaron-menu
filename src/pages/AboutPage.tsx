import { ArrowRight } from 'lucide-react';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { ScrollReveal } from '../components/ScrollReveal';
import { DiaTextReveal } from '../components/ui/dia-text-reveal';
import { SectionBgSlideshow } from '../components/ui/section-bg-slideshow';
import {
  AnimatedCounter,
  BlurFadeText,
  TextReveal,
} from '../components/ui/text-motion';
import {
  PAGE_BANNER_SLIDES,
  RESTAURANT_INFO,
  SECTION_BG_SLIDES,
} from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language, MenuSectionGroupId, PageId } from '../types/restaurant';

interface AboutPageProps {
  lang: Language;
  t: TranslationBundle;
  onNavigate: (
    page: PageId,
    menuGroup?: MenuSectionGroupId,
    origin?: { x?: number; y?: number },
  ) => void;
}

function parseStatToken(raw: string): {
  value: number;
  suffix: string;
  decimals: number;
} {
  const match = /^(\d+(?:\.\d+)?)(.*)$/.exec(raw.trim());
  if (!match) {
    return { value: 0, suffix: raw, decimals: 0 };
  }
  const numStr = match[1];
  const suffix = match[2] ?? '';
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
  return {
    value: Number(numStr),
    suffix,
    decimals,
  };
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
          className="mt-4 max-w-3xl font-display text-4xl font-normal leading-[1.08] text-[#F7F4EE] sm:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          <TextReveal>
            {a.titleLeading}{' '}
            <em className="font-display italic font-normal text-[#E5D3B3]">
              <DiaTextReveal
                text={a.titleItalic}
                textColor="#E5D3B3"
                duration={1.4}
                triggerOnView={false}
              />
            </em>
          </TextReveal>
        </h1>
        <BlurFadeText delay={0.1}>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#F7F4EE]/75 sm:text-base">
            {a.subtitle}
          </p>
        </BlurFadeText>
      </PageHeroBanner>

      {/* Story Split Section (#F7F4EE) */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E1B24]">
                {a.storyKicker}
              </p>
              <h2 className="mt-4 font-display text-3xl font-normal leading-tight text-[#1A1A1A] sm:text-5xl">
                <TextReveal>{a.storyTitle}</TextReveal>
              </h2>
              <BlurFadeText
                delay={0.1}
                className="mt-7 space-y-5 text-sm leading-relaxed text-[#5C5852] sm:text-[15px]"
              >
                {a.storyParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </BlurFadeText>
            </div>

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

      {/* 4 Big Animated Editorial Numbers (Deep Samarkand Navy with Auto-Cycling Backdrop) */}
      <section
        data-testid="about-stats-section"
        className="relative overflow-hidden border-y border-[#C5A880]/20 bg-[#0B192C] py-16 text-[#F7F4EE] sm:py-20"
      >
        <SectionBgSlideshow
          slides={SECTION_BG_SLIDES.aboutStats}
          lang={lang}
          intervalMs={5500}
          scrimClassName="bg-gradient-to-b from-[#0B192C]/88 via-[#0B192C]/82 to-[#0B192C]/92"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 divide-y divide-[#C5A880]/20 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {a.stats.map((stat) => {
              const parsed = parseStatToken(stat.value);
              return (
                <div key={stat.label} className="px-4 py-6 text-center sm:px-6 sm:py-4">
                  <p className="font-display text-5xl font-normal text-[#C5A880] tabular-nums sm:text-6xl">
                    <AnimatedCounter
                      value={parsed.value}
                      suffix={parsed.suffix}
                      decimals={parsed.decimals}
                    />
                  </p>
                  <p className="mt-3 text-xs leading-relaxed tracking-[0.06em] text-[#F7F4EE]/75">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 Real Zargaron Zones Showcase (#FFFFFF / #F7F4EE, ZERO VIP/kabinka) */}
      <section className="border-b border-[#E5DFD3] bg-[#FFFFFF] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E1B24]">
              {a.hallsKicker}
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal text-[#1A1A1A] sm:text-5xl">
              <TextReveal>
                {a.hallsTitleLeading}{' '}
                <em className="font-display italic font-normal text-[#5C5852]">
                  {a.hallsTitleItalic}
                </em>
              </TextReveal>
            </h2>
          </div>

          <div
            data-testid="about-zones-grid"
            className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {a.halls.map((hall, idx) => (
              <ScrollReveal key={hall.id} delayMs={idx * 80}>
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
                onClick={(e) =>
                  onNavigate('contacts', undefined, { x: e.clientX, y: e.clientY })
                }
                className="inline-flex h-11 cursor-pointer items-center justify-center bg-[#0B192C] px-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#F7F4EE] transition-colors hover:bg-[#9E1B24]"
              >
                {a.ctaReserve}
              </button>
              <button
                type="button"
                onClick={(e) =>
                  onNavigate('menu', 'all', { x: e.clientX, y: e.clientY })
                }
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 border border-[#E5DFD3] bg-[#FFFFFF] px-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#1A1A1A] transition-colors hover:border-[#0B192C]"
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
