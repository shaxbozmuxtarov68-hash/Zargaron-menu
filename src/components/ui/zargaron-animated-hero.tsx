import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MoveRight, PhoneCall, Sparkles } from 'lucide-react';

export interface ZargaronAnimatedHeroProps {
  badgeText?: string;
  staticTitle?: string;
  rotatingTitles?: string[];
  subtitle?: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  backgroundImages: string[];
  onPrimaryClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onSecondaryClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onBadgeClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const DEFAULT_TITLES = [
  "Samarqand ta'mi",
  'Bibixonim manzarasi',
  'Halol milliy oshxona',
  'Unutilmas banketlar',
];

export function ZargaronAnimatedHero({
  badgeText = "Samarqand · Bibixonim masjidi ro'parasida",
  staticTitle = 'Zargaron — bu',
  rotatingTitles = DEFAULT_TITLES,
  subtitle = "30 kishigacha shinam pastki zal, Bibixonim masjidiga qaragan yopiq terrasa va 100% halol mahsulotlardan tayyorlangan an'anaviy milliy taomlar.",
  primaryCtaLabel = "Menyuni ko'rish",
  secondaryCtaLabel = 'Stol bron qilish',
  backgroundImages,
  onPrimaryClick,
  onSecondaryClick,
  onBadgeClick,
}: ZargaronAnimatedHeroProps) {
  const [titleNumber, setTitleNumber] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setTitleNumber(0);
  }, [rotatingTitles]);

  useEffect(() => {
    if (!rotatingTitles || rotatingTitles.length <= 1) return;
    const timeoutId = setTimeout(() => {
      setTitleNumber((prev) =>
        prev >= rotatingTitles.length - 1 ? 0 : prev + 1,
      );
    }, 2800);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, rotatingTitles]);

  useEffect(() => {
    if (!backgroundImages || backgroundImages.length <= 1) return;
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [backgroundImages]);

  const currentBg = backgroundImages[bgIndex] ?? backgroundImages[0];

  return (
    <section
      aria-label="Zargaron Restaurant"
      data-testid="zargaron-animated-hero"
      className="relative flex min-h-[88svh] w-full items-center justify-center overflow-hidden bg-[#0B192C] pt-20 text-[#F7F4EE]"
    >
      {/* Background real Zargaron photo slideshow with deep Samarkand navy gradient scrim */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          {currentBg && (
            <motion.img
              key={currentBg}
              src={currentBg}
              alt="Zargaron Restaurant Samarkand"
              initial={
                prefersReducedMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 1.06 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B192C]/85 via-[#0B192C]/65 to-[#0B192C]/95" />
      </div>

      {/* Centered Editorial Foreground */}
      <div className="container relative z-10 mx-auto max-w-6xl px-5 py-20 sm:py-24 lg:py-32">
        <div className="flex flex-col items-center justify-center gap-7 text-center">
          <button
            type="button"
            onClick={onBadgeClick}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#C5A880]/35 bg-[#102542]/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[#C5A880] backdrop-blur-md transition-colors hover:border-[#C5A880]/70 hover:bg-[#102542] sm:text-xs"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{badgeText}</span>
            <MoveRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>

          <div className="flex w-full flex-col items-center gap-4">
            <h1 className="w-full max-w-4xl font-display text-4xl font-normal leading-[1.12] tracking-tight text-[#F7F4EE] sm:text-6xl md:text-7xl">
              <span className="block">{staticTitle}</span>
              <span className="relative mt-1 flex h-[1.42em] w-full items-center justify-center overflow-hidden text-[#C5A880]">
                &nbsp;
                {rotatingTitles.map((title, index) => (
                  <motion.span
                    key={`${title}-${index}`}
                    className="absolute max-w-full truncate px-2 py-0.5 font-display italic font-medium"
                    initial={
                      prefersReducedMotion || index === 0
                        ? { opacity: titleNumber === index ? 1 : 0, y: 0 }
                        : { opacity: 0, y: -100 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.25 }
                        : { type: 'spring', stiffness: 55, damping: 14 }
                    }
                    animate={
                      titleNumber === index
                        ? { y: 0, opacity: 1 }
                        : prefersReducedMotion
                          ? { y: 0, opacity: 0 }
                          : { y: titleNumber > index ? -120 : 120, opacity: 0 }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-[#F7F4EE]/82 sm:text-lg md:text-xl">
              {subtitle}
            </p>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onSecondaryClick}
              className="inline-flex cursor-pointer items-center gap-3 rounded-xl border border-[#C5A880]/45 bg-[#102542]/75 px-6 py-3.5 text-sm font-medium text-[#F7F4EE] backdrop-blur-md transition-all hover:border-[#C5A880] hover:bg-[#102542]"
            >
              <PhoneCall className="h-4 w-4 text-[#C5A880]" aria-hidden="true" />
              <span>{secondaryCtaLabel}</span>
            </button>

            <button
              type="button"
              onClick={onPrimaryClick}
              className="inline-flex cursor-pointer items-center gap-3 rounded-xl bg-[#C5A880] px-7 py-3.5 text-sm font-semibold text-[#0B192C] shadow-lg transition-all hover:bg-[#d4ba94]"
            >
              <span>{primaryCtaLabel}</span>
              <MoveRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
