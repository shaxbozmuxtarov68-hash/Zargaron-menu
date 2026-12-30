import { useEffect, useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';

interface PreloaderProps {
  onComplete?: () => void;
}

/**
 * 1.8s fine-dining curtain preloader on obsidian #0A0908 canvas:
 * Scales the transparent Zargaron gold logo with a metallic shimmer sweep,
 * then lifts smoothly upward like a theater curtain.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<'active' | 'lifting' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    const params = new URLSearchParams(window.location.search);
    if (
      params.get('skipPreloader') === '1' ||
      params.get('autostart') === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'active';
  });

  useEffect(() => {
    if (phase === 'done') {
      onComplete?.();
      return;
    }

    const liftTimer = window.setTimeout(() => {
      setPhase('lifting');
    }, 1800);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 2550);

    return () => {
      window.clearTimeout(liftTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase, onComplete]);

  if (phase === 'done') {
    return null;
  }

  return (
    <div
      data-testid="zargaron-preloader"
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0908] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'lifting' ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      {/* Subtle radial burgundy & gold candlelight ambiance */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(139,30,36,0.22)_0%,rgba(212,175,55,0.06)_36%,transparent_70%)]" />

      {/* Center transparent Zargaron gold logo with scale + shimmer */}
      <div className="relative flex flex-col items-center px-6">
        <div className="preloader-logo-grow preloader-shimmer relative overflow-hidden p-4">
          <img
            src={RESTAURANT_INFO.logos.main}
            alt="Zargaron Restaurant"
            referrerPolicy="no-referrer"
            className="h-44 w-auto object-contain drop-shadow-[0_12px_36px_rgba(212,175,55,0.34)] sm:h-52"
          />
        </div>

        {/* Fine gold editorial hairline reveal */}
        <div className="mt-5 flex items-center gap-3">
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#D4AF37]/75" />
          <span className="font-display text-xs tracking-[0.28em] text-[#E8D5B5]/85">
            SAMARKAND
          </span>
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#D4AF37]/75" />
        </div>
      </div>
    </div>
  );
}
