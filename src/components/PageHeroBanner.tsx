import { useEffect, useState, type ReactNode } from 'react';
import type { HeroSlide } from '../data/restaurantInfo';
import type { Language } from '../types/restaurant';
import { SectionBgSlideshow } from './ui/section-bg-slideshow';

interface PageHeroBannerProps {
  slides: readonly HeroSlide[];
  lang: Language;
  children: ReactNode;
  intervalMs?: number;
  className?: string;
}

export function PageHeroBanner({
  slides,
  lang,
  children,
  intervalMs = 5500,
  className = '',
}: PageHeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [slides]);

  return (
    <section
      className={`relative overflow-hidden border-b border-[#C5A880]/20 bg-[#0B192C] pt-32 pb-16 text-[#F7F4EE] sm:pt-40 sm:pb-20 ${className}`}
    >
      {/* Auto-Cycling Real Restaurant Photo Backdrop with Deep Navy Scrim */}
      <SectionBgSlideshow
        slides={slides}
        lang={lang}
        intervalMs={intervalMs}
        activeIndex={activeIndex}
        onSlideChange={setActiveIndex}
        eagerFirst
        scrimClassName="bg-gradient-to-b from-[#0B192C]/85 via-[#0B192C]/65 to-[#0B192C]/92"
      />

      {/* Foreground Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
        {children}

        {/* Subtle Slide Caption & Indicators */}
        {slides.length > 1 && (
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#F7F4EE]/15 pt-4">
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#F7F4EE]/72">
              {slides[activeIndex]?.caption[lang]}
            </p>
            <div className="flex items-center gap-2">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`${idx + 1} / ${slides.length}: ${slide.caption[lang]}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-0.5 cursor-pointer transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-8 bg-[#C5A880]'
                      : 'w-4 bg-[#F7F4EE]/35 hover:bg-[#F7F4EE]/70'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
