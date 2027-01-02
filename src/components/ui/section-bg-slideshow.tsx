import { useEffect, useState } from 'react';
import type { HeroSlide } from '../../data/restaurantInfo';
import type { Language } from '../../types/restaurant';

interface SectionBgSlideshowProps {
  slides: readonly HeroSlide[];
  lang: Language;
  intervalMs?: number;
  activeIndex?: number;
  onSlideChange?: (index: number) => void;
  scrimClassName?: string;
  imageClassName?: string;
  eagerFirst?: boolean;
}

export function SectionBgSlideshow({
  slides,
  lang,
  intervalMs = 5500,
  activeIndex: controlledIndex,
  onSlideChange,
  scrimClassName = 'bg-gradient-to-b from-[#0B192C]/85 via-[#0B192C]/65 to-[#0B192C]/92',
  imageClassName = '',
  eagerFirst = false,
}: SectionBgSlideshowProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const isControlled = typeof controlledIndex === 'number';
  const currentIndex = isControlled
    ? controlledIndex % Math.max(1, slides.length)
    : internalIndex % Math.max(1, slides.length);

  useEffect(() => {
    if (!isControlled) {
      setInternalIndex(0);
    }
  }, [slides, isControlled]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      const next = (currentIndex + 1) % slides.length;
      if (isControlled) {
        onSlideChange?.(next);
      } else {
        setInternalIndex((prev) => (prev + 1) % slides.length);
      }
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs, isControlled, currentIndex, onSlideChange]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0B192C]"
    >
      {slides.map((slide, idx) => {
        const isActive = idx === currentIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt[lang]}
              loading={eagerFirst && idx === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className={`h-full w-full object-cover object-center ${
                isActive ? 'ken-burns-slow' : ''
              } ${imageClassName}`}
            />
          </div>
        );
      })}
      <div className={`pointer-events-none absolute inset-0 ${scrimClassName}`} />
    </div>
  );
}
