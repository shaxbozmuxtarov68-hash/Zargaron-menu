import { Clock, ExternalLink, Instagram, MapPin, Phone, Send } from 'lucide-react';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { ReservationForm } from '../components/ReservationForm';
import { DiaTextReveal } from '../components/ui/dia-text-reveal';
import { LocationMap } from '../components/ui/expanded-map';
import { BlurFadeText, TextReveal } from '../components/ui/text-motion';
import { PAGE_BANNER_SLIDES, RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language } from '../types/restaurant';

interface ContactsPageProps {
  lang: Language;
  t: TranslationBundle;
  prefilledNotes: string;
}

export function ContactsPage({ lang, t, prefilledNotes }: ContactsPageProps) {
  const c = t.contactsPage;

  return (
    <div className="page-enter bg-[#F7F4EE] text-[#1A1A1A]">
      {/* Deep Navy Editorial Page Header with Auto-Cycling Exterior & Terrace Photos */}
      <PageHeroBanner slides={PAGE_BANNER_SLIDES.contacts} lang={lang}>
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C5A880]">
          {c.kicker}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-normal leading-[1.08] text-[#F7F4EE] sm:text-6xl">
          <TextReveal>
            {c.titleLeading}{' '}
            <em className="font-display italic font-normal text-[#E5D3B3]">
              <DiaTextReveal
                text={c.titleItalic}
                textColor="#E5D3B3"
                duration={1.4}
                triggerOnView={false}
              />
            </em>
          </TextReveal>
        </h1>
        <BlurFadeText delay={0.1}>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#F7F4EE]/75 sm:text-base">
            {c.subtitle}
          </p>
        </BlurFadeText>
      </PageHeroBanner>

      {/* Strict 2-Column Contacts & Interactive Reservation Layout (#F7F4EE) */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Address, Phone, Hours, Socials, Maps */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[#E5DFD3] bg-[#FFFFFF] p-7 sm:p-8">
              <div className="space-y-6 divide-y divide-[#E5DFD3]">
                {/* Address */}
                <div>
                  <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9E1B24]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{c.addressLabel}</span>
                  </p>
                  <p className="mt-2 font-display text-2xl font-medium text-[#1A1A1A]">
                    {RESTAURANT_INFO.address[lang]}
                  </p>
                  <p className="mt-1 text-xs text-[#5C5852]">
                    {RESTAURANT_INFO.addressLandmark[lang]}
                  </p>
                </div>

                {/* Phone */}
                <div className="pt-6">
                  <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9E1B24]">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{c.phoneLabel}</span>
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="font-display text-2xl font-medium text-[#1A1A1A] tabular-nums transition-colors hover:text-[#9E1B24]"
                    >
                      {RESTAURANT_INFO.phoneDisplay}
                    </a>
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="inline-flex h-9 items-center gap-1.5 border border-[#0B192C] px-3.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#0B192C] transition-colors hover:bg-[#0B192C] hover:text-[#F7F4EE]"
                    >
                      <Phone className="h-3 w-3" aria-hidden="true" />
                      <span>{c.callNow}</span>
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="pt-6">
                  <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9E1B24]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{c.hoursLabel}</span>
                  </p>
                  <p className="mt-2 text-base font-medium text-[#1A1A1A] tabular-nums">
                    {RESTAURANT_INFO.hoursDaily[lang]}
                  </p>
                  <p className="mt-1 text-xs text-[#5C5852] tabular-nums">
                    {RESTAURANT_INFO.hoursMonSat[lang]} · {RESTAURANT_INFO.hoursSun[lang]}
                  </p>
                </div>

                {/* Socials: Instagram & Telegram */}
                <div className="pt-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9E1B24]">
                    {c.socialsLabel}
                  </p>
                  <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={RESTAURANT_INFO.socials.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 border border-[#E5DFD3] bg-[#F7F4EE] px-4 py-2.5 text-xs font-medium text-[#1A1A1A] transition-colors hover:border-[#0B192C]"
                    >
                      <Instagram className="h-4 w-4 text-[#9E1B24]" aria-hidden="true" />
                      <span>{RESTAURANT_INFO.socials.instagramHandle}</span>
                    </a>
                    <a
                      href={RESTAURANT_INFO.socials.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 border border-[#E5DFD3] bg-[#F7F4EE] px-4 py-2.5 text-xs font-medium text-[#1A1A1A] transition-colors hover:border-[#0B192C]"
                    >
                      <Send className="h-4 w-4 text-[#9E1B24]" aria-hidden="true" />
                      <span>{RESTAURANT_INFO.socials.telegramHandle}</span>
                    </a>
                  </div>
                </div>

                {/* Maps: Interactive 3D LocationMap + Google & Yandex Maps */}
                <div className="pt-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#9E1B24]">
                    {c.mapsLabel}
                  </p>
                  <div className="mt-4 flex justify-center sm:justify-start">
                    <LocationMap
                      location={c.mapLocation}
                      subtitle={c.mapSubtitle}
                      openMapLabel={c.openMapLabel}
                      latitude={39.6606}
                      longitude={66.9792}
                      zoom={16}
                      tileProvider="carto-dark"
                      defaultExpanded={true}
                      testId="contacts-location-map"
                    />
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <a
                      href={RESTAURANT_INFO.maps.google}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-1.5 border border-[#0B192C] bg-[#0B192C] px-4 text-xs font-semibold tracking-[0.1em] uppercase text-[#F7F4EE] transition-colors hover:bg-[#9E1B24] hover:border-[#9E1B24]"
                    >
                      <span>{c.googleMaps}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={RESTAURANT_INFO.maps.yandex}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-1.5 border border-[#0B192C] bg-[#FFFFFF] px-4 text-xs font-semibold tracking-[0.1em] uppercase text-[#0B192C] transition-colors hover:bg-[#0B192C] hover:text-[#F7F4EE]"
                    >
                      <span>{c.yandexMaps}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Real Zargaron Terrace & Bibi-Khanym Visual Anchor */}
            <div className="overflow-hidden border border-[#E5DFD3] bg-[#FFFFFF] p-2.5">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/assets/aistudio/image_53774497.png"
                  alt={RESTAURANT_INFO.address[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Telegram-integrated Reservation Form + ReservationScheduler */}
          <div className="lg:col-span-7">
            <ReservationForm
              lang={lang}
              t={t}
              prefilledNotes={prefilledNotes}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
