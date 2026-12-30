import { ArrowDown, ArrowUpRight, Instagram, Phone, QrCode, Send } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language } from '../types/restaurant';

interface HeroSectionProps {
  lang: Language;
  t: TranslationBundle;
  onOpenQr: () => void;
}

export function HeroSection({ lang, t, onOpenQr }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Full-screen Ken Burns real restaurant background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={RESTAURANT_INFO.heroImage}
          alt=""
          referrerPolicy="no-referrer"
          className="hero-ken-burns h-full w-full object-cover object-center"
        />
        {/* Warm obsidian-charcoal & subtle burgundy fine-dining editorial scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(102deg, rgba(10, 9, 8, 0.94) 0%, rgba(10, 9, 8, 0.80) 46%, rgba(20, 18, 16, 0.48) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/25 to-[#0A0908]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_18%_75%,rgba(139,30,36,0.22),transparent_70%)]" />
      </div>

      {/* Main editorial left-aligned content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
        <div className="max-w-3xl">
          {/* Transparent Zargaron Gold Emblem + Location Kicker */}
          <div className="mb-7 flex flex-wrap items-center gap-5">
            <img
              src={RESTAURANT_INFO.logos.main}
              alt="Zargaron Restaurant official gold logo"
              referrerPolicy="no-referrer"
              className="h-24 w-auto object-contain drop-shadow-[0_8px_28px_rgba(212,175,55,0.34)] sm:h-28"
            />
            <div className="space-y-1.5">
              <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF37]">
                {t.hero.kicker}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#E8D5B5]/80">
                <span className="tabular-nums">{RESTAURANT_INFO.hoursMonSat[lang]}</span>
                <span aria-hidden="true" className="text-[#D4AF37]/50">·</span>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="font-medium text-[#E8D5B5] tabular-nums transition-colors hover:text-[#D4AF37]"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Grand luxury Serif Display Headline */}
          <h1
            className="font-display font-semibold tracking-tight text-[#F7F3EB]"
            style={{
              fontSize: 'clamp(2.6rem, 5.2vw, 4.6rem)',
              lineHeight: 1.04,
              textWrap: 'balance',
            }}
          >
            {t.hero.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E8D5B5]/85 sm:text-lg">
            {t.hero.subheadline}
          </p>

          {/* 2 Primary Editorial CTAs + quiet QR trigger */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#reservation"
              className="btn-gold-shimmer inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#0A0908] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E8D5B5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5B5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0908] sm:w-auto"
            >
              <span>{t.hero.reserveTable}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#menu"
              className="btn-gold-shimmer inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/55 bg-[#141210]/75 px-7 py-3 text-sm font-medium text-[#F7F3EB] whitespace-nowrap shrink-0 backdrop-blur-sm transition-colors duration-150 hover:border-[#E8D5B5] hover:bg-[#8B1E24]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:w-auto"
            >
              <span>{t.hero.exploreMenu}</span>
            </a>

            <button
              type="button"
              onClick={onOpenQr}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/25 bg-transparent px-4 py-2.5 text-sm font-medium text-[#E8D5B5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4AF37]/65 hover:text-[#F7F3EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:w-auto"
            >
              <QrCode className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>{t.hero.openQrMenu}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Rotating "SCROLL DOWN ↓" badge (bottom-left) + Official Socials & Contact (bottom-right) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-[#D4AF37]/20 pt-6 sm:flex-row sm:items-end">
          {/* Animated Rotating SCROLL DOWN ↓ circular medallion */}
          <a
            href="#menu"
            aria-label={t.hero.exploreMenu}
            className="group inline-flex items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-full"
          >
            <div className="relative flex h-24 w-24 items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="scroll-ring-spin h-full w-full text-[#D4AF37]"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="zargaron-scroll-circle"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="rgba(10, 9, 8, 0.55)"
                  stroke="currentColor"
                  strokeOpacity="0.35"
                  strokeWidth="0.9"
                />
                <text
                  fill="#E8D5B5"
                  fontSize="8.5"
                  fontWeight="600"
                >
                  <textPath
                    href="#zargaron-scroll-circle"
                    startOffset="0%"
                    textLength="254"
                    lengthAdjust="spacing"
                  >
                    {t.hero.scrollDown}
                  </textPath>
                </text>
              </svg>
              <span className="scroll-arrow-bounce absolute inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#141210]/90 text-[#D4AF37] transition-colors group-hover:bg-[#8B1E24] group-hover:text-[#F7F3EB]">
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-medium text-[#D4AF37]">{t.hero.addressLabel}</p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#E8D5B5]/85">
                {RESTAURANT_INFO.address[lang]}
              </p>
            </div>
          </a>

          {/* Direct Phone, Instagram & Telegram quick links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-[#E8D5B5]/90">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="inline-flex min-h-[38px] items-center gap-2 font-medium whitespace-nowrap transition-colors hover:text-[#D4AF37]"
            >
              <Phone className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span className="tabular-nums">{RESTAURANT_INFO.phoneDisplay}</span>
            </a>
            <span aria-hidden="true" className="hidden text-[#D4AF37]/40 sm:inline">·</span>
            <a
              href={RESTAURANT_INFO.socials.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[#D4AF37]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>{RESTAURANT_INFO.socials.instagramHandle}</span>
            </a>
            <span aria-hidden="true" className="hidden text-[#D4AF37]/40 sm:inline">·</span>
            <a
              href={RESTAURANT_INFO.socials.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[#D4AF37]"
            >
              <Send className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>{RESTAURANT_INFO.socials.telegramHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
