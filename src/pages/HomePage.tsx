import { ArrowRight, Heart, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DishVisual } from '../components/DishVisual';
import { ScrollReveal } from '../components/ScrollReveal';
import { MENU_ITEMS } from '../data/menuItems';
import { HERO_SLIDES, PAGE_BANNER_SLIDES, RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type {
  GuestReview,
  Language,
  MenuSectionGroupId,
  PageId,
} from '../types/restaurant';
import { formatPriceUzs } from '../utils/menuLogic';

interface HomePageProps {
  lang: Language;
  t: TranslationBundle;
  favoriteIds: string[];
  reviews: GuestReview[];
  onToggleFavorite: (itemId: string) => void;
  onNavigate: (page: PageId, menuGroup?: MenuSectionGroupId) => void;
}

const SIGNATURE_DISH_IDS = [
  'samarkand-pilaf',
  'ribeye-steak-corn',
  'kazan-kebab-lamb',
  'cheesecake-san-sebastian',
] as const;

export function HomePage({
  lang,
  t,
  favoriteIds,
  reviews,
  onToggleFavorite,
  onNavigate,
}: HomePageProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [sectionSlideIndex, setSectionSlideIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const sectionInterval = window.setInterval(() => {
      setSectionSlideIndex((prev) => (prev + 1) % 3);
    }, 5200);
    return () => window.clearInterval(sectionInterval);
  }, []);

  const signatureDishes = SIGNATURE_DISH_IDS.map((id) =>
    MENU_ITEMS.find((item) => item.id === id),
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const previewReviews = reviews.slice(0, 3);
  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <div className="page-enter">
      {/* 1. FULL-SCREEN HERO SLIDESHOW */}
      <section
        aria-label={RESTAURANT_INFO.name}
        className="relative flex min-h-[680px] h-screen w-full items-end overflow-hidden bg-[#0A1628] pb-16 pt-32 sm:pb-24 sm:pt-36"
      >
        {/* Crossfading Ken Burns Slides */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === slideIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt[lang]}
                className={`h-full w-full object-cover object-center ${
                  isActive ? 'hero-slide-zoom' : ''
                }`}
              />
            </div>
          );
        })}

        {/* Deep Samarkand Navy Editorial Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0A1628]/92 via-[#0A1628]/45 to-[#0A1628]/42"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0A1628]/80 via-[#0A1628]/35 to-transparent"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col justify-end gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C5A880]">
              {t.home.heroKicker}
            </p>
            <h1
              className="mt-4 font-display text-4xl font-normal leading-[1.06] tracking-tight text-[#F5F2EB] sm:text-6xl lg:text-[68px]"
              style={{ textWrap: 'balance' }}
            >
              {t.home.heroTitleLeading}{' '}
              <em className="font-display italic font-normal text-[#E5D3B3]">
                {t.home.heroTitleItalic}
              </em>
              {t.home.heroTitleTrailing ? ` ${t.home.heroTitleTrailing}` : ''}
            </h1>
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#D8D3C9] sm:text-base">
              {t.home.heroSubtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('contacts')}
                className="inline-flex h-12 cursor-pointer items-center justify-center bg-[#C5A880] px-7 text-xs font-semibold tracking-[0.14em] uppercase text-[#0A1628] transition-colors hover:bg-[#F5F2EB]"
              >
                {t.home.reserveButton}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('menu', 'all')}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 border border-[#F5F2EB]/45 bg-[#0A1628]/65 px-7 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F2EB] transition-colors hover:border-[#F5F2EB] hover:bg-[#F5F2EB] hover:text-[#0A1628]"
              >
                <span>{t.home.menuButton}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Bottom-Right Slideshow Counter & Controls */}
          <div className="flex items-end justify-between gap-6 border-t border-[#F5F2EB]/20 pt-4 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
            <div className="text-left lg:text-right">
              <p
                data-testid="hero-slide-indicator"
                className="font-display text-2xl font-normal tracking-wider text-[#F5F2EB] tabular-nums"
              >
                0{slideIndex + 1}{' '}
                <span className="text-base text-[#95A7C2]">/ 0{HERO_SLIDES.length}</span>
              </p>
              <p className="mt-1 text-xs tracking-[0.06em] text-[#C8D4E6]">
                {currentSlide.caption[lang]}
              </p>
            </div>

            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIndex}
                  aria-label={`${idx + 1} / ${HERO_SLIDES.length}: ${slide.caption[lang]}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-0.5 cursor-pointer transition-all duration-300 ${
                    idx === slideIndex
                      ? 'w-10 bg-[#C5A880]'
                      : 'w-5 bg-[#F5F2EB]/35 hover:bg-[#F5F2EB]/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL PHILOSOPHY SPLIT (#F7F4EE) */}
      <section className="bg-[#F7F4EE] py-20 text-[#1A1A1A] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E1B24]">
                {t.home.philosophyKicker}
              </p>
              <h2
                className="mt-4 font-display text-3xl font-normal leading-[1.12] text-[#1A1A1A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {t.home.philosophyTitleLeading}{' '}
                <em className="font-display italic font-normal text-[#5C5852]">
                  {t.home.philosophyTitleItalic}
                </em>
              </h2>
              <div className="mt-7 space-y-4 text-sm leading-relaxed text-[#5C5852] sm:text-[15px]">
                <p>{t.home.philosophyBody1}</p>
                <p>{t.home.philosophyBody2}</p>
              </div>
              <div className="mt-9">
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="inline-flex items-center gap-2.5 border-b border-[#1A1A1A] pb-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#1A1A1A] transition-colors hover:border-[#9E1B24] hover:text-[#9E1B24]"
                >
                  <span>{t.home.philosophyLink}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </ScrollReveal>

            {/* Asymmetric 2-Photo Editorial Composition */}
            <ScrollReveal delayMs={120} className="lg:col-span-7">
              <div className="grid grid-cols-12 gap-4 sm:gap-6">
                <div className="col-span-7 overflow-hidden border border-[#E5DFD3] bg-[#FFFFFF] p-2">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src="/assets/aistudio/photo_2026-12-31_01-15-10_8f0aa8fa.jpg"
                      alt={HERO_SLIDES[0].alt[lang]}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <div className="col-span-5 flex flex-col justify-end pt-10 sm:pt-16">
                  <div className="overflow-hidden border border-[#E5DFD3] bg-[#FFFFFF] p-2">
                    <div className="aspect-[3/4] w-full overflow-hidden">
                      <img
                        src="/assets/aistudio/photo_2026-12-31_01-14-51_b6241d17.jpg"
                        alt={RESTAURANT_INFO.address[lang]}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] tracking-[0.12em] uppercase text-[#5C5852]">
                    {RESTAURANT_INFO.addressLandmark[lang]}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE DISHES (DEEP SAMARKAND NAVY WITH SUBTLE PHOTO BACKDROP) */}
      <section className="relative overflow-hidden border-y border-[#1E3352] bg-[#0A1628] py-20 text-[#F5F2EB] sm:py-28">
        {PAGE_BANNER_SLIDES.menu.map((slide, idx) => {
          const isActive = idx === sectionSlideIndex % PAGE_BANNER_SLIDES.menu.length;
          return (
            <div
              key={slide.id}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
          );
        })}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#0A1628]/88"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#1E3352] pb-8 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C5A880]">
                {t.home.signatureKicker}
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-[#F5F2EB] sm:text-5xl">
                {t.home.signatureTitleLeading}{' '}
                <em className="font-display italic font-normal text-[#E5D3B3]">
                  {t.home.signatureTitleItalic}
                </em>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B6C2D4]">
                {t.home.signatureSubtitle}
              </p>
            </div>
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('menu', 'all');
              }}
              className="inline-flex shrink-0 items-center gap-2 border-b border-[#C5A880] pb-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A880] transition-colors hover:border-[#F5F2EB] hover:text-[#F5F2EB]"
            >
              <span>{t.home.signatureViewAll}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {signatureDishes.map((dish, idx) => {
              const isFav = favoriteIds.includes(dish.id);
              return (
                <ScrollReveal key={dish.id} delayMs={idx * 70}>
                  <article className="group flex h-full flex-col border border-[#1E3352] bg-[#102038] transition-colors hover:border-[#C5A880]/60">
                    <div className="relative overflow-hidden">
                      <DishVisual
                        image={dish.image}
                        alt={dish.name[lang]}
                        artworkKey={dish.artworkKey}
                        categoryLabel={t.dishBadges[dish.category]}
                        theme="dark"
                      />
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(dish.id)}
                        aria-pressed={isFav}
                        aria-label={
                          isFav
                            ? `${t.menuPage.removeFromFavorites}: ${dish.name[lang]}`
                            : `${t.menuPage.addToFavorites}: ${dish.name[lang]}`
                        }
                        className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#1E3352] bg-[#0A1628]/90 text-[#F5F2EB] transition-colors hover:border-[#9E1B24]"
                      >
                        <Heart
                          className={`h-4 w-4 transition-colors ${
                            isFav ? 'fill-[#9E1B24] text-[#9E1B24]' : 'text-[#F5F2EB]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-[11px] tracking-[0.14em] uppercase text-[#C5A880]">
                          {t.dishBadges[dish.category]}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl font-normal leading-snug text-[#F5F2EB]">
                          {dish.name[lang]}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#B6C2D4]">
                          {dish.ingredients[lang]}
                        </p>
                      </div>
                      <div className="mt-5 flex items-baseline justify-between border-t border-[#1E3352] pt-3.5">
                        <span className="text-sm font-semibold text-[#F5F2EB] tabular-nums">
                          {formatPriceUzs(dish.priceUzs)} {t.currency}
                        </span>
                        {dish.portion[lang] && (
                          <span className="text-[11px] text-[#95A7C2] tabular-nums">
                            {dish.portion[lang]}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BANQUETS & TOUR GROUPS FULL-WIDTH AUTO-CYCLING BANNER */}
      <section className="relative overflow-hidden bg-[#0A1628] py-24 text-[#F5F2EB] sm:py-32">
        {PAGE_BANNER_SLIDES.banquets.map((slide, idx) => {
          const isActive = idx === sectionSlideIndex % PAGE_BANNER_SLIDES.banquets.length;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.alt[lang]}
                loading="lazy"
                className={`h-full w-full object-cover object-center ${
                  isActive ? 'hero-slide-zoom' : ''
                }`}
              />
            </div>
          );
        })}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/92 via-[#0A1628]/76 to-[#0A1628]/45"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <ScrollReveal className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C5A880]">
              {t.home.banquetKicker}
            </p>
            <h2
              className="mt-4 font-display text-3xl font-normal leading-[1.1] text-[#F5F2EB] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {t.home.banquetTitleLeading}{' '}
              <em className="font-display italic font-normal text-[#E5D3B3]">
                {t.home.banquetTitleItalic}
              </em>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#D8E2F0] sm:text-base">
              {t.home.banquetSubtitle}
            </p>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('banquets')}
                className="inline-flex h-12 cursor-pointer items-center gap-2.5 border border-[#C5A880] bg-[#0A1628]/75 px-7 text-xs font-semibold tracking-[0.16em] uppercase text-[#F5F2EB] transition-colors hover:bg-[#C5A880] hover:text-[#0A1628]"
              >
                <span>{t.home.banquetButton}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. GUEST REVIEWS PREVIEW (#F7F4EE) */}
      <section className="bg-[#F7F4EE] py-20 text-[#1A1A1A] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E5DFD3] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E1B24]">
                {t.home.reviewsKicker}
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal text-[#1A1A1A] sm:text-5xl">
                {t.home.reviewsTitleLeading}{' '}
                <em className="font-display italic font-normal text-[#5C5852]">
                  {t.home.reviewsTitleItalic}
                </em>
              </h2>
            </div>
            <a
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('gallery');
              }}
              className="inline-flex shrink-0 items-center gap-2 border-b border-[#1A1A1A] pb-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#1A1A1A] transition-colors hover:border-[#9E1B24] hover:text-[#9E1B24]"
            >
              <span>{t.home.reviewsViewAll}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {previewReviews.map((review, idx) => (
              <ScrollReveal key={review.id} delayMs={idx * 80}>
                <article className="flex h-full flex-col justify-between border border-[#E5DFD3] bg-[#FFFFFF] p-7">
                  <div>
                    <div className="flex items-center gap-1" aria-label={`${review.rating} / 5`}>
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`h-3.5 w-3.5 ${
                            starIdx < review.rating
                              ? 'fill-[#C5A880] text-[#C5A880]'
                              : 'text-[#E5DFD3]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-[#3B3834]">
                      “{review.comment}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-baseline justify-between border-t border-[#E5DFD3] pt-4">
                    <div>
                      <p className="font-display text-xl font-medium text-[#1A1A1A]">
                        {review.author}
                      </p>
                      <p className="text-xs text-[#5C5852]">{review.origin}</p>
                    </div>
                    <time className="text-[11px] text-[#8E8980] tabular-nums">
                      {review.date}
                    </time>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
