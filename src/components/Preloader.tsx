import { useEffect, useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    const params = new URLSearchParams(window.location.search);
    if (
      params.get('skipPreloader') === '1' ||
      params.get('autostart') === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') {
      onComplete?.();
      return;
    }

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, 1000);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 1500);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase, onComplete]);

  if (phase === 'done') {
    return null;
  }

  return (
    <div
      data-testid="preloader"
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A1628] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'exiting' ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      <div className="preloader-fade-scale flex flex-col items-center px-6">
        <img
          src={RESTAURANT_INFO.logos.main}
          alt={RESTAURANT_INFO.name}
          className="h-48 w-auto object-contain sm:h-60"
        />
        <div className="preloader-gold-rule mt-6 h-px w-44 bg-[#C5A880]" />
      </div>
    </div>
  );
}
