import { ChevronDown, Globe, Heart, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import { TRANSLATIONS, type TranslationBundle } from '../data/translations';
import type { Language, MenuSectionGroupId, PageId } from '../types/restaurant';
import { MENU_DROPDOWN_ORDER } from '../utils/menuLogic';
import { buildHashRoute } from '../utils/routerLogic';
import { MovingBorderButton } from './ui/moving-border';

interface NavbarProps {
  currentPage: PageId;
  activeMenuGroup: MenuSectionGroupId;
  lang: Language;
  t: TranslationBundle;
  favoriteCount: number;
  onNavigate: (
    page: PageId,
    menuGroup?: MenuSectionGroupId,
    origin?: { x?: number; y?: number },
  ) => void;
  onLanguageChange: (lang: Language) => void;
  onOpenFavorites: () => void;
}

const LANGUAGES: readonly Language[] = ['uz', 'ru', 'en', 'es', 'zh'] as const;

export function Navbar({
  currentPage,
  activeMenuGroup,
  lang,
  t,
  favoriteCount,
  onNavigate,
  onLanguageChange,
  onOpenFavorites,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMenuExpanded, setMobileMenuExpanded] = useState(true);

  const menuDropdownRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const closeHoverTimeoutRef = useRef<number | null>(null);
  const openedByHoverAtRef = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuDropdownRef.current &&
        !menuDropdownRef.current.contains(event.target as Node)
      ) {
        setMenuDropdownOpen(false);
      }
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target as Node)
      ) {
        setLangDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuDropdownOpen(false);
        setLangDropdownOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const openHoverMenu = () => {
    if (closeHoverTimeoutRef.current !== null) {
      window.clearTimeout(closeHoverTimeoutRef.current);
      closeHoverTimeoutRef.current = null;
    }
    if (!menuDropdownOpen) {
      openedByHoverAtRef.current = Date.now();
      setMenuDropdownOpen(true);
    }
  };

  const handleMenuButtonClick = () => {
    if (menuDropdownOpen && Date.now() - openedByHoverAtRef.current < 350) {
      return;
    }
    setMenuDropdownOpen((prev) => !prev);
  };

  const scheduleCloseHoverMenu = () => {
    closeHoverTimeoutRef.current = window.setTimeout(() => {
      setMenuDropdownOpen(false);
    }, 160);
  };

  const handleLinkClick = (
    page: PageId,
    menuGroup?: MenuSectionGroupId,
    event?: React.MouseEvent,
  ) => {
    event?.preventDefault();
    const origin =
      event && (event.clientX > 0 || event.clientY > 0)
        ? { x: event.clientX, y: event.clientY }
        : undefined;
    setMenuDropdownOpen(false);
    setLangDropdownOpen(false);
    setMobileOpen(false);
    onNavigate(page, menuGroup, origin);
  };

  const isSolidBar = scrolled || currentPage !== 'home' || mobileOpen;

  const navItems: { page: Exclude<PageId, 'home' | 'menu'>; label: string }[] = [
    { page: 'about', label: t.nav.about },
    { page: 'banquets', label: t.nav.banquets },
    { page: 'gallery', label: t.nav.gallery },
    { page: 'contacts', label: t.nav.contacts },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          isSolidBar
            ? 'border-b border-[#C5A880]/20 bg-[#0B192C]'
            : 'border-b border-transparent bg-gradient-to-b from-[#0B192C]/92 via-[#0B192C]/58 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:h-24 sm:px-8">
          {/* Left: Larger Prominent Transparent Zargaron Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick('home', undefined, e)}
            aria-label={`${RESTAURANT_INFO.name} — ${t.nav.home}`}
            className="flex shrink-0 items-center gap-2.5 py-1 outline-none focus-visible:ring-1 focus-visible:ring-[#C5A880]"
          >
            <img
              src={RESTAURANT_INFO.logos.main}
              alt={RESTAURANT_INFO.name}
              className="h-14 w-auto object-contain transition-transform duration-300 hover:scale-[1.03] sm:h-16 md:h-20"
            />
          </a>

          {/* Center: Desktop Novikov Café Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {/* MENYU Dropdown Trigger */}
            <div
              ref={menuDropdownRef}
              className="relative"
              onMouseEnter={openHoverMenu}
              onMouseLeave={scheduleCloseHoverMenu}
            >
              <button
                type="button"
                aria-expanded={menuDropdownOpen}
                aria-haspopup="menu"
                onClick={handleMenuButtonClick}
                className={`inline-flex cursor-pointer items-center gap-1.5 py-2 text-xs font-medium tracking-[0.14em] uppercase outline-none transition-colors focus-visible:text-[#C5A880] ${
                  currentPage === 'menu' || menuDropdownOpen
                    ? 'text-[#C5A880]'
                    : 'text-[#F5F2EB] hover:text-[#C5A880]'
                }`}
              >
                <span>{t.nav.menu}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    menuDropdownOpen ? 'rotate-180 text-[#C5A880]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {/* Deep Samarkand Navy Editorial Dropdown */}
              {menuDropdownOpen && (
                <div className="absolute top-full left-0 pt-2">
                  <div
                    role="menu"
                    data-testid="menu-dropdown"
                    className="w-64 border border-[#C5A880]/25 bg-[#102542] py-5 shadow-2xl shadow-[#050C18]/75"
                  >
                    <div className="px-6 pb-3">
                      <a
                        href="#menu"
                        onClick={(e) => handleLinkClick('menu', 'all', e)}
                        className="inline-block border-b border-[#9E1B24] pb-1 text-xs font-semibold tracking-[0.16em] uppercase text-[#E5D3B3]"
                      >
                        {t.nav.menu}
                      </a>
                    </div>
                    <ul className="space-y-0.5 px-2">
                      {MENU_DROPDOWN_ORDER.map((groupId) => {
                        const isGroupActive =
                          currentPage === 'menu' && activeMenuGroup === groupId;
                        return (
                          <li key={groupId}>
                            <a
                              role="menuitem"
                              href={buildHashRoute('menu', groupId)}
                              onClick={(e) => handleLinkClick('menu', groupId, e)}
                              className={`block px-4 py-2 text-sm transition-colors ${
                                isGroupActive
                                  ? 'bg-[#19355D] text-[#FFFFFF] font-medium'
                                  : 'text-[#F7F4EE]/80 hover:bg-[#19355D] hover:text-[#FFFFFF]'
                              }`}
                            >
                              {t.menuGroups[groupId]}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="mt-3 border-t border-[#C5A880]/20 px-6 pt-3">
                      <a
                        role="menuitem"
                        href="#menu"
                        onClick={(e) => handleLinkClick('menu', 'all', e)}
                        className="text-xs font-medium tracking-[0.12em] uppercase text-[#C5A880] transition-colors hover:text-[#FFFFFF]"
                      >
                        {t.nav.viewAllMenu} →
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={`#${item.page}`}
                  onClick={(e) => handleLinkClick(item.page, undefined, e)}
                  className={`relative py-2 text-xs font-medium tracking-[0.14em] uppercase outline-none transition-colors focus-visible:text-[#C5A880] ${
                    isActive
                      ? 'text-[#F5F2EB]'
                      : 'text-[#D6DFED] hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px bg-[#C5A880]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Favorites + Compact Language Dropdown + Reserve CTA */}
          <div className="flex items-center gap-2 sm:gap-3.5">
            {/* Favorites (Sevimlilar / Избранное) Trigger */}
            <MovingBorderButton
              variant="navy"
              borderRadius="4px"
              duration={3600}
              onClick={onOpenFavorites}
              aria-label={`${t.nav.favoritesLabel} (${favoriteCount})`}
              data-testid="open-favorites-btn"
              className={
                favoriteCount > 0
                  ? 'h-10 gap-1.5 px-2.5 text-xs font-medium'
                  : 'h-10 w-10 p-0 text-xs font-medium'
              }
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  favoriteCount > 0
                    ? 'fill-[#9E1B24] text-[#9E1B24]'
                    : 'text-[#C5A880]'
                }`}
                aria-hidden="true"
              />
              {favoriteCount > 0 && (
                <span
                  data-testid="favorites-badge"
                  className="inline-flex h-4.5 min-w-[18px] items-center justify-center rounded-xs bg-[#9E1B24] px-1 text-[10px] font-semibold text-[#FFFFFF] tabular-nums"
                >
                  {favoriteCount}
                </span>
              )}
            </MovingBorderButton>

            {/* Compact 5-Language Dropdown */}
            <div ref={langDropdownRef} className="relative">
              <MovingBorderButton
                variant="navy"
                borderRadius="4px"
                duration={3800}
                aria-label={t.nav.languageLabel}
                aria-expanded={langDropdownOpen}
                aria-haspopup="listbox"
                data-testid="language-switcher-btn"
                onClick={() => setLangDropdownOpen((prev) => !prev)}
                className="h-10 gap-2 px-3.5 text-xs font-medium tracking-[0.08em]"
              >
                <Globe className="h-3.5 w-3.5 text-[#C5A880]" aria-hidden="true" />
                <span>{t.label}</span>
                <ChevronDown
                  className={`h-3 w-3 text-[#F7F4EE]/72 transition-transform ${
                    langDropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </MovingBorderButton>

              {langDropdownOpen && (
                <div
                  role="listbox"
                  aria-label={t.nav.languageLabel}
                  className="absolute top-full right-0 mt-2 w-40 border border-[#C5A880]/25 bg-[#102542] py-1.5 shadow-2xl shadow-[#050C18]/75"
                >
                  {LANGUAGES.map((code) => {
                    const bundle = TRANSLATIONS[code];
                    const selected = code === lang;
                    return (
                      <button
                        key={code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          onLanguageChange(code);
                          setLangDropdownOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between px-4 py-2 text-left text-xs transition-colors ${
                          selected
                            ? 'bg-[#19355D] font-semibold text-[#FFFFFF]'
                            : 'text-[#F7F4EE]/80 hover:bg-[#19355D] hover:text-[#FFFFFF]'
                        }`}
                      >
                        <span>{bundle.nativeName}</span>
                        <span
                          className={`tracking-[0.08em] ${
                            selected ? 'text-[#C5A880]' : 'text-[#F7F4EE]/60'
                          }`}
                        >
                          {bundle.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Desktop Reserve CTA */}
            <div className="hidden shrink-0 md:inline-flex">
              <MovingBorderButton
                as="a"
                href="#contacts"
                variant="gold"
                borderRadius="4px"
                duration={3200}
                onClick={(e: React.MouseEvent) =>
                  handleLinkClick('contacts', undefined, e)
                }
                className="h-10 px-5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap"
              >
                {t.nav.reserveCta}
              </MovingBorderButton>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.mobileMenuClose : t.nav.mobileMenuOpen}
              aria-expanded={mobileOpen}
              data-testid="mobile-menu-toggle"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#C5A880]/25 bg-[#102542]/90 text-[#F7F4EE] transition-colors hover:border-[#C5A880]/70 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Deep Navy Editorial Overlay Menu */}
      {mobileOpen && (
        <div
          data-testid="mobile-menu-overlay"
          className="fixed inset-0 z-40 overflow-y-auto bg-[#0B192C] pt-24 pb-10 lg:hidden"
        >
          <div className="mx-auto flex max-w-lg flex-col px-6 pt-4">
            <a
              href="#home"
              onClick={(e) => handleLinkClick('home', undefined, e)}
              className={`border-b border-[#1E3352] py-4 font-display text-2xl tracking-wide ${
                currentPage === 'home' ? 'text-[#C5A880]' : 'text-[#F5F2EB]'
              }`}
            >
              {t.nav.home}
            </a>

            {/* Mobile Menu Accordion with 7 Novikov Categories */}
            <div className="border-b border-[#1E3352]">
              <button
                type="button"
                aria-expanded={mobileMenuExpanded}
                onClick={() => setMobileMenuExpanded((prev) => !prev)}
                className="flex w-full cursor-pointer items-center justify-between py-4 text-left"
              >
                <span className="font-display text-2xl tracking-wide text-[#C5A880]">
                  {t.nav.menu}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-[#C5A880] transition-transform duration-200 ${
                    mobileMenuExpanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileMenuExpanded && (
                <ul className="space-y-1 pb-4 pl-3">
                  {MENU_DROPDOWN_ORDER.map((groupId) => (
                    <li key={groupId}>
                      <a
                        href={buildHashRoute('menu', groupId)}
                        onClick={(e) => handleLinkClick('menu', groupId, e)}
                        className={`block py-2 text-sm transition-colors ${
                          currentPage === 'menu' && activeMenuGroup === groupId
                            ? 'font-semibold text-[#FFFFFF]'
                            : 'text-[#C8D4E6] hover:text-[#FFFFFF]'
                        }`}
                      >
                        {t.menuGroups[groupId]}
                      </a>
                    </li>
                  ))}
                  <li className="pt-1">
                    <a
                      href="#menu"
                      onClick={(e) => handleLinkClick('menu', 'all', e)}
                      className="inline-block py-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#C5A880]"
                    >
                      {t.nav.viewAllMenu} →
                    </a>
                  </li>
                </ul>
              )}
            </div>

            {navItems.map((item) => (
              <a
                key={item.page}
                href={`#${item.page}`}
                onClick={(e) => handleLinkClick(item.page, undefined, e)}
                className={`border-b border-[#1E3352] py-4 font-display text-2xl tracking-wide ${
                  currentPage === item.page ? 'text-[#C5A880]' : 'text-[#F5F2EB]'
                }`}
              >
                {item.label}
              </a>
            ))}

            {/* Mobile Language Strip */}
            <div className="mt-6 flex flex-wrap gap-2">
              {LANGUAGES.map((code) => {
                const selected = code === lang;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLanguageChange(code)}
                    className={`cursor-pointer border px-3 py-1.5 text-xs font-medium tracking-[0.1em] uppercase transition-colors ${
                      selected
                        ? 'border-[#C5A880] bg-[#C5A880] text-[#0B192C]'
                        : 'border-[#C5A880]/25 bg-[#102542] text-[#F7F4EE]/80'
                    }`}
                  >
                    {TRANSLATIONS[code].label}
                  </button>
                );
              })}
            </div>

            <MovingBorderButton
              as="a"
              href="#contacts"
              variant="gold"
              borderRadius="4px"
              duration={3200}
              onClick={(e: React.MouseEvent) =>
                handleLinkClick('contacts', undefined, e)
              }
              containerClassName="mt-6 w-full"
              className="h-12 w-full px-6 text-xs font-semibold tracking-[0.14em] uppercase"
            >
              {t.nav.reserveCta}
            </MovingBorderButton>

            <div className="mt-6 border-t border-[#C5A880]/20 pt-5 text-xs text-[#F7F4EE]/72">
              <p>{RESTAURANT_INFO.address[lang]}</p>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="mt-1.5 inline-block text-sm font-medium text-[#F7F4EE] tabular-nums"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
