import { Clock, Instagram, MapPin, Phone, Send } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language, MenuSectionGroupId, PageId } from '../types/restaurant';
import { LocationMap } from './ui/expanded-map';

interface FooterProps {
  lang: Language;
  t: TranslationBundle;
  onNavigate: (
    page: PageId,
    menuGroup?: MenuSectionGroupId,
    origin?: { x?: number; y?: number },
  ) => void;
}

export function Footer({ lang, t, onNavigate }: FooterProps) {
  const navLinks: { page: PageId; label: string }[] = [
    { page: 'home', label: t.nav.home },
    { page: 'menu', label: t.nav.menu },
    { page: 'about', label: t.nav.about },
    { page: 'banquets', label: t.nav.banquets },
    { page: 'gallery', label: t.nav.gallery },
    { page: 'contacts', label: t.nav.contacts },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-[#C5A880]/20 bg-[#0B192C] text-[#F7F4EE]">
      <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', undefined, { x: e.clientX, y: e.clientY });
              }}
              className="inline-block"
            >
              <img
                src={RESTAURANT_INFO.logos.main}
                alt={RESTAURANT_INFO.name}
                className="h-20 w-auto object-contain sm:h-24"
              />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F7F4EE]/72">
              {t.footer.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={RESTAURANT_INFO.socials.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#C5A880]/25 bg-[#102542] px-3.5 py-2 text-xs text-[#F7F4EE] transition-colors hover:border-[#C5A880] hover:text-[#C5A880]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#C5A880]" aria-hidden="true" />
                <span>{RESTAURANT_INFO.socials.instagramHandle}</span>
              </a>
              <a
                href={RESTAURANT_INFO.socials.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#C5A880]/25 bg-[#102542] px-3.5 py-2 text-xs text-[#F7F4EE] transition-colors hover:border-[#C5A880] hover:text-[#C5A880]"
              >
                <Send className="h-3.5 w-3.5 text-[#C5A880]" aria-hidden="true" />
                <span>{RESTAURANT_INFO.socials.telegramHandle}</span>
              </a>
            </div>
          </div>

          {/* 6-Page Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A880]">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.page}>
                  <a
                    href={`#${link.page}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.page, undefined, { x: e.clientX, y: e.clientY });
                    }}
                    className="text-sm text-[#F7F4EE]/80 transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts & Address */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A880]">
              {t.footer.contactsTitle}
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#D6DFED]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A880]" aria-hidden="true" />
                <div>
                  <p className="text-[#F5F2EB]">{RESTAURANT_INFO.address[lang]}</p>
                  <p className="mt-0.5 text-xs text-[#95A7C2]">
                    {RESTAURANT_INFO.addressLandmark[lang]}
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C5A880]" aria-hidden="true" />
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="font-medium text-[#F5F2EB] tabular-nums transition-colors hover:text-[#C5A880]"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A880]" aria-hidden="true" />
                <div className="tabular-nums">
                  <p className="text-[#F5F2EB]">{RESTAURANT_INFO.hoursDaily[lang]}</p>
                  <p className="mt-0.5 text-xs text-[#95A7C2]">
                    {RESTAURANT_INFO.hoursSun[lang]}
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-6">
              <LocationMap
                location={t.contactsPage.mapLocation}
                subtitle={t.contactsPage.mapSubtitle}
                openMapLabel={t.contactsPage.openMapLabel}
                latitude={39.6606}
                longitude={66.9792}
                zoom={16}
                tileProvider="carto-dark"
                defaultExpanded={false}
                testId="footer-location-map"
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#1E3352] pt-7 text-xs text-[#8FA2BF] sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <p className="tracking-[0.12em] uppercase text-[#B6C2D4]">
            {RESTAURANT_INFO.shortName} · {RESTAURANT_INFO.city[lang]}
          </p>
        </div>
      </div>
    </footer>
  );
}
