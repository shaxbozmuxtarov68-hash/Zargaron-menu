import { useEffect, useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language } from '../types/restaurant';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationBundle;
}

const LANGUAGES: { code: Language; label: string; aria: string }[] = [
  { code: 'uz', label: 'UZ', aria: 'O‘zbek tili' },
  { code: 'ru', label: 'RU', aria: 'Русский язык' },
  { code: 'en', label: 'EN', aria: 'English language' },
  { code: 'es', label: 'ES', aria: 'Idioma español' },
  { code: 'zh', label: 'ZH', aria: '中文' },
];

export function Navbar({ lang, onLanguageChange, t }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-18 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#D4AF37]/20 bg-[#0A0908]/92 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.55)]'
          : 'border-b border-transparent bg-gradient-to-b from-[#0A0908]/85 via-[#0A0908]/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:gap-8">
        {/* Zone 1: Brand mark with transparent rotating Zargaron gold rosette */}
        <a
          href="#top"
          className="group inline-flex items-center gap-3 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center">
            <img
              src={RESTAURANT_INFO.logos.rosette}
              alt="Zargaron gold rosette"
              referrerPolicy="no-referrer"
              className="logo-rosette-spin h-10 w-10 object-contain drop-shadow-[0_2px_12px_rgba(212,175,55,0.4)] transition-transform duration-300 group-hover:scale-105"
            />
          </span>
          <span className="font-display text-2xl font-semibold tracking-wider text-[#F7F3EB]">
            Zargaron
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#E8D5B5]/85"
        >
          <a
            href="#menu"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#F7F3EB]"
          >
            {t.nav.menu}
          </a>
          <a
            href="#gallery"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#F7F3EB]"
          >
            {t.nav.gallery}
          </a>
          <a
            href="#reviews"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#F7F3EB]"
          >
            {t.nav.reviews}
          </a>
          <a
            href="#reservation"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#F7F3EB]"
          >
            {t.nav.reserve}
          </a>
          <a
            href="#location"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#F7F3EB]"
          >
            {t.nav.location}
          </a>
        </nav>

        {/* Zone 3: 5-language switcher + primary metallic gold reservation button */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* Desktop 5-language segmented selector */}
          <div
            role="group"
            aria-label="Language selection"
            className="hidden md:inline-flex items-center gap-0.5 rounded-lg border border-[#D4AF37]/25 bg-[#141210]/85 p-0.5 backdrop-blur-sm"
          >
            {LANGUAGES.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onLanguageChange(item.code)}
                  aria-label={item.aria}
                  aria-pressed={active}
                  className={`min-h-[34px] min-w-[36px] cursor-pointer rounded-md px-2 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    active
                      ? 'bg-[#8B1E24] text-[#F7F3EB] ring-1 ring-[#D4AF37]/60'
                      : 'text-[#B6ABA0] hover:bg-[#1D1A17] hover:text-[#E8D5B5]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Mobile compact 5-language selector (keeps mobile sticky header strictly single-row) */}
          <label htmlFor="mobile-lang-select" className="sr-only">
            Language selection
          </label>
          <select
            id="mobile-lang-select"
            value={lang}
            onChange={(event) => onLanguageChange(event.target.value as Language)}
            className="md:hidden min-h-[40px] cursor-pointer rounded-lg border border-[#D4AF37]/35 bg-[#141210]/90 px-2.5 text-xs font-semibold text-[#E8D5B5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {LANGUAGES.map((item) => (
              <option key={item.code} value={item.code} className="bg-[#141210] text-[#F7F3EB]">
                {item.label}
              </option>
            ))}
          </select>

          <a
            href="#reservation"
            className="btn-gold-shimmer inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#0A0908] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E8D5B5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5B5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0908] sm:px-5 sm:text-sm"
          >
            {t.nav.reserveCta}
          </a>
        </div>
      </div>
    </header>
  );
}
