import type { TranslationBundle } from '../data/translations';

interface NavbarProps {
  t: TranslationBundle;
  onOpenQr: () => void;
}

export function Navbar({ t, onOpenQr }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[#D4AF37]/15 bg-[#071A15]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-wide text-[#F5F1E8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
        >
          Zargaron
        </a>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#C8D4CE]"
        >
          <a
            href="#menu"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#F5F1E8]"
          >
            {t.nav.menu}
          </a>
          <button
            type="button"
            onClick={onOpenQr}
            className="whitespace-nowrap shrink-0 cursor-pointer border-b border-transparent py-1 transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#F5F1E8]"
          >
            {t.nav.qrMenu}
          </button>
          <a
            href="#reservation"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#F5F1E8]"
          >
            {t.nav.reserve}
          </a>
          <a
            href="#location"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors duration-150 hover:border-[#D4AF37] hover:text-[#F5F1E8]"
          >
            {t.nav.location}
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <a
            href="#reservation"
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#071A15] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5C86B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C86B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A15]"
          >
            {t.nav.reserveCta}
          </a>
        </div>
      </div>
    </header>
  );
}
