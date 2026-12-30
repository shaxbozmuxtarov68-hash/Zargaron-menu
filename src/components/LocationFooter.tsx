import { ExternalLink, Instagram, MapPin, Phone, Send } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language } from '../types/restaurant';
import { CornerNaqshFiligree } from './OrientalOrnaments';
import { ScrollReveal } from './ScrollReveal';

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
        className="scroll-mt-20 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <h2
                id="location-heading"
                className="font-display text-3xl font-semibold tracking-tight text-[#F7F3EB] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {t.location.sectionTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B6ABA0] sm:text-base">
                {t.location.sectionSubtitle}
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Address, Hours & Map Links */}
            <ScrollReveal className="lg:col-span-7">
              <div className="relative h-full rounded-xl border border-[#D4AF37]/25 bg-[#141210] p-6 sm:p-8">
                <CornerNaqshFiligree />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium text-[#D4AF37]">
                        {t.location.addressTitle}
                      </p>
                      <p className="mt-2 text-base leading-relaxed text-[#F7F3EB]">
                        {RESTAURANT_INFO.address[lang]}
                      </p>
                      <p className="mt-2 text-xs text-[#9E9388]">
                        {t.location.landmarkNote}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-[#D4AF37]">
                        {t.location.hoursTitle}
                      </p>
                      <p className="mt-2 text-base text-[#F7F3EB] tabular-nums">
                        {RESTAURANT_INFO.hoursMonSat[lang]}
                      </p>
                      <p className="mt-1 text-base text-[#B6ABA0] tabular-nums">
                        {RESTAURANT_INFO.hoursSun[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 border-t border-[#D4AF37]/20 pt-6 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href={RESTAURANT_INFO.maps.yandex}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold-shimmer inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#0A0908] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E8D5B5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5B5] sm:w-auto"
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      <span>{t.location.yandexMaps}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={RESTAURANT_INFO.maps.google}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/35 bg-[#0A0908] px-5 py-2.5 text-sm font-semibold text-[#F7F3EB] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:bg-[#1D1A17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:w-auto"
                    >
                      <MapPin className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                      <span>{t.location.googleMaps}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Direct Phone + Instagram & Telegram Official Socials */}
            <ScrollReveal delayMs={80} className="lg:col-span-5">
              <div className="relative flex h-full flex-col justify-between rounded-xl border border-[#D4AF37]/25 bg-[#141210] p-6 sm:p-8">
                <CornerNaqshFiligree />
                <div className="relative z-10">
                  <p className="text-xs font-medium text-[#D4AF37]">{t.location.phoneTitle}</p>
                  <p className="mt-3 font-display text-3xl font-semibold text-[#F7F3EB] tabular-nums sm:text-4xl">
                    {RESTAURANT_INFO.phoneDisplay}
                  </p>

                  <div className="mt-6 border-t border-[#D4AF37]/20 pt-5">
                    <p className="text-xs font-medium text-[#D4AF37]">
                      {t.location.socialsTitle}
                    </p>
                    <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                      <a
                        href={RESTAURANT_INFO.socials.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#0A0908] px-4 py-2 text-sm font-medium text-[#E8D5B5] whitespace-nowrap transition-colors hover:border-[#D4AF37] hover:bg-[#8B1E24]/75 hover:text-[#F7F3EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                      >
                        <Instagram className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                        <span>{RESTAURANT_INFO.socials.instagramHandle}</span>
                      </a>

                      <a
                        href={RESTAURANT_INFO.socials.telegramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#0A0908] px-4 py-2 text-sm font-medium text-[#E8D5B5] whitespace-nowrap transition-colors hover:border-[#D4AF37] hover:bg-[#8B1E24]/75 hover:text-[#F7F3EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                      >
                        <Send className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                        <span>{RESTAURANT_INFO.socials.telegramHandle}</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 mt-7">
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="btn-gold-shimmer inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg border border-[#D4AF37]/65 bg-[#8B1E24] px-5 py-3 text-sm font-semibold text-[#F7F3EB] whitespace-nowrap transition-colors hover:bg-[#A3242B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <Phone className="h-4 w-4 text-[#E8D5B5]" aria-hidden="true" />
                    <span>{t.location.callButton}</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#D4AF37]/20 bg-[#0A0908]/90 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 text-sm text-[#9E9388] sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-4">
            <img
              src={RESTAURANT_INFO.logos.main}
              alt="Zargaron Restaurant official gold logo"
              referrerPolicy="no-referrer"
              className="h-16 w-auto shrink-0 object-contain drop-shadow-[0_4px_14px_rgba(212,175,55,0.28)]"
            />
            <div className="border-l border-[#D4AF37]/25 pl-4">
              <p className="font-display text-xl font-semibold text-[#F7F3EB]">
                {RESTAURANT_INFO.name}
              </p>
              <p className="mt-0.5 text-xs text-[#B6ABA0]">{t.footer.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <a
              href={RESTAURANT_INFO.socials.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E8D5B5]/85 transition-colors hover:text-[#D4AF37]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>{RESTAURANT_INFO.socials.instagramHandle}</span>
            </a>
            <span aria-hidden="true" className="text-[#D4AF37]/45">·</span>
            <a
              href={RESTAURANT_INFO.socials.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#E8D5B5]/85 transition-colors hover:text-[#D4AF37]"
            >
              <Send className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              <span>{RESTAURANT_INFO.socials.telegramHandle}</span>
            </a>
            <span aria-hidden="true" className="text-[#D4AF37]/45">·</span>
            <p className="text-[#8E8378]">© 2026 {t.footer.rights}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
