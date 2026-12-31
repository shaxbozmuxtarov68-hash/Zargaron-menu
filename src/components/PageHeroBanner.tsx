import { useEffect, useState, type ReactNode } from 'react';
import type { HeroSlide } from '../data/restaurantInfo';
import type { Language } from '../types/restaurant';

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
  intervalMs = 4500,
  className = '',
}: PageHeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [slides]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs]);

  return (
    <section
      className={`relative overflow-hidden border-b border-[#1E3352] bg-[#0A1628] pt-32 pb-16 text-[#F5F2EB] sm:pt-40 sm:pb-20 ${className}`}
    >
      {/* Auto-cycling Restaurant Photo Backdrop */}
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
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
              className={`h-full w-full object-cover object-center ${
                isActive ? 'hero-slide-zoom' : ''
              }`}
            />
          </div>
        );
      })}

      {/* Deep Samarkand Navy Editorial Gradient Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0A1628]/92 via-[#0A1628]/78 to-[#0A1628]/58"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0A1628]/90 via-transparent to-[#0A1628]/65"
      />

      {/* Foreground Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
        {children}

        {/* Subtle Slide Indicators */}
        {slides.length > 1 && (
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#F5F2EB]/15 pt-4">
            <p className="text-[11px] tracking-[0.12em] uppercase text-[#C8D4E6]">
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
                      : 'w-4 bg-[#F5F2EB]/35 hover:bg-[#F5F2EB]/70'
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
