import { ArrowDownRight, Phone, QrCode } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language } from '../types/restaurant';

interface HeroSectionProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  t: TranslationBundle;
  onOpenQr: () => void;
}

const LANGUAGES: { code: Language; label: string; aria: string }[] = [
  { code: 'uz', label: 'UZ', aria: 'O‘zbek tili' },
  { code: 'ru', label: 'RU', aria: 'Русский язык' },
  { code: 'en', label: 'EN', aria: 'English language' },
];

export function HeroSection({
  lang,
  onLanguageChange,
  t,
  onOpenQr,
}: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-hidden pt-6 pb-14 sm:pt-8 sm:pb-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top utility row: location kicker + UZ / RU / EN language switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF37]/15 pb-4">
          <p className="text-sm font-medium text-[#D4AF37]">{t.hero.kicker}</p>

          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/20 bg-[#0D261F] p-1"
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
                  className={`min-h-[36px] min-w-[44px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    active
                      ? 'bg-[#D4AF37] text-[#071A15]'
                      : 'text-[#C8D4CE] hover:bg-[#13332A] hover:text-[#F5F1E8]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 2-column hero split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between py-2 lg:col-span-6">
            <div>
              <h1
                className="font-display font-semibold tracking-tight text-[#F5F1E8]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                {t.hero.headline}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#C2D0C9] sm:text-lg">
                {t.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#menu"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#071A15] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E5C86B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C86B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071A15] sm:w-auto"
                >
                  <span>{t.hero.exploreMenu}</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenQr}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/35 bg-[#0D261F] px-5 py-3 text-sm font-medium text-[#F5F1E8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4AF37] hover:bg-[#13332A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:w-auto"
                >
                  <QrCode className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>{t.hero.openQrMenu}</span>
                </button>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#D4AF37]/15 pt-5 text-sm text-[#B6C5BD]">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex min-h-[40px] items-center gap-2 font-medium text-[#E5C86B] whitespace-nowrap transition-colors hover:text-[#F5F1E8]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="hidden text-[#D4AF37]/40 sm:inline">·</span>
              <span className="whitespace-nowrap tabular-nums">{RESTAURANT_INFO.hoursMonSat[lang]}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#0D261F] sm:min-h-[380px]">
              <img
                src={RESTAURANT_INFO.heroImage}
                alt="Zargaron Restaurant terrace overlooking Bibi-Khanym Mosque in Samarkand"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A15]/80 via-[#071A15]/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="font-display text-xl font-semibold text-[#F5F1E8]">
                    {RESTAURANT_INFO.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#D4DCD7]">
                    {RESTAURANT_INFO.address[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column essential info strip below hero split */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-y border-[#D4AF37]/20 py-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-[#D4AF37]">{t.hero.addressLabel}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F5F1E8]">
              {RESTAURANT_INFO.address[lang]}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#D4AF37]">{t.hero.hoursLabel}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F5F1E8] tabular-nums">
              {RESTAURANT_INFO.hoursMonSat[lang]}
            </p>
            <p className="text-sm leading-relaxed text-[#B6C5BD] tabular-nums">
              {RESTAURANT_INFO.hoursSun[lang]}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#D4AF37]">{t.hero.phoneLabel}</p>
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="mt-1.5 inline-block text-sm font-semibold text-[#F5F1E8] tabular-nums transition-colors hover:text-[#E5C86B]"
            >
              {RESTAURANT_INFO.phoneDisplay}
            </a>
          </div>
          <div>
            <p className="text-xs font-medium text-[#D4AF37]">{t.hero.viewLabel}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F5F1E8]">
              {t.hero.viewValue}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
