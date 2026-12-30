import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language } from '../types/restaurant';

interface LocationFooterProps {
  lang: Language;
  t: TranslationBundle;
}

export function LocationFooter({ lang, t }: LocationFooterProps) {
  return (
    <>
      <section
        id="location"
        aria-labelledby="location-heading"
        className="scroll-mt-20 border-t border-[#D4AF37]/15 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2
              id="location-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[#F5F1E8] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {t.location.sectionTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B6C5BD] sm:text-base">
              {t.location.sectionSubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-xl border border-[#D4AF37]/20 bg-[#0D261F] p-6 sm:p-8 lg:col-span-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-[#D4AF37]">
                    {t.location.addressTitle}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-[#F5F1E8]">
                    {RESTAURANT_INFO.address[lang]}
                  </p>
                  <p className="mt-2 text-xs text-[#9BB0A5]">
                    {t.location.landmarkNote}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#D4AF37]">
                    {t.location.hoursTitle}
                  </p>
                  <p className="mt-2 text-base text-[#F5F1E8] tabular-nums">
                    {RESTAURANT_INFO.hoursMonSat[lang]}
                  </p>
                  <p className="mt-1 text-base text-[#B6C5BD] tabular-nums">
                    {RESTAURANT_INFO.hoursSun[lang]}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-[#D4AF37]/15 pt-6 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={RESTAURANT_INFO.maps.yandex}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#071A15] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E5C86B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C86B] sm:w-auto"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{t.location.yandexMaps}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={RESTAURANT_INFO.maps.google}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/35 bg-[#071A15] px-5 py-2.5 text-sm font-semibold text-[#F5F1E8] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:bg-[#13332A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:w-auto"
                >
                  <MapPin className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>{t.location.googleMaps}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#D4AF37]/20 bg-[#0D261F] p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#D4AF37]">{t.location.phoneTitle}</p>
                <p className="mt-3 font-display text-3xl font-semibold text-[#F5F1E8] tabular-nums sm:text-4xl">
                  {RESTAURANT_INFO.phoneDisplay}
                </p>
                <p className="mt-2 text-sm text-[#B6C5BD]">
                  {RESTAURANT_INFO.hoursMonSat[lang]}
                </p>
              </div>

              <div className="mt-8">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg border border-[#D4AF37] bg-[#071A15] px-5 py-3 text-sm font-semibold text-[#E5C86B] whitespace-nowrap transition-colors hover:bg-[#D4AF37] hover:text-[#071A15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.location.callButton}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#D4AF37]/15 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 text-sm text-[#9BB0A5] sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-display text-xl font-semibold text-[#F5F1E8]">
              {RESTAURANT_INFO.name}
            </p>
            <p className="mt-0.5 text-xs text-[#9BB0A5]">{t.footer.tagline}</p>
          </div>
          <p className="text-xs text-[#8BA096]">© 2026 {t.footer.rights}</p>
        </div>
      </footer>
    </>
  );
}
