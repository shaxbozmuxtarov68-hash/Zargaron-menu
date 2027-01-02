import { Heart, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DishVisual } from '../components/DishVisual';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { DiaTextReveal } from '../components/ui/dia-text-reveal';
import { Tabs, type TabItem } from '../components/ui/tabs';
import { BlurFadeText, TextReveal } from '../components/ui/text-motion';
import { MENU_ITEMS } from '../data/menuItems';
import { PAGE_BANNER_SLIDES } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language, MenuSectionGroupId } from '../types/restaurant';
import {
  filterMenuBySectionGroup,
  formatPriceUzs,
  MENU_TABS_ORDER,
  sortMenuItemsForDisplay,
} from '../utils/menuLogic';

interface MenuPageProps {
  lang: Language;
  t: TranslationBundle;
  activeGroup: MenuSectionGroupId;
  favoriteIds: string[];
  onGroupChange: (group: MenuSectionGroupId) => void;
  onToggleFavorite: (itemId: string) => void;
  onOpenFavorites: () => void;
}

export function MenuPage({
  lang,
  t,
  activeGroup,
  favoriteIds,
  onGroupChange,
  onToggleFavorite,
  onOpenFavorites,
}: MenuPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const matching = filterMenuBySectionGroup(MENU_ITEMS, activeGroup, searchQuery);
    return sortMenuItemsForDisplay(matching, activeGroup);
  }, [activeGroup, searchQuery]);

  const tabItems: TabItem[] = useMemo(
    () =>
      MENU_TABS_ORDER.map((groupId) => ({
        id: groupId,
        label: t.menuGroups[groupId],
      })),
    [t.menuGroups],
  );

  return (
    <div className="page-enter min-h-screen bg-[#F7F4EE] text-[#1A1A1A]">
      {/* Deep Navy Editorial Page Header with Auto-Cycling Real Restaurant Photos */}
      <PageHeroBanner slides={PAGE_BANNER_SLIDES.menu} lang={lang}>
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C5A880]">
          {t.menuPage.kicker}
        </p>
        <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-normal leading-[1.08] text-[#F7F4EE] sm:text-6xl">
              <TextReveal>
                {t.menuPage.titleLeading}{' '}
                <em className="font-display italic font-normal text-[#E5D3B3]">
                  <DiaTextReveal
                    text={t.menuPage.titleItalic}
                    textColor="#E5D3B3"
                    duration={1.4}
                    triggerOnView={false}
                  />
                </em>
              </TextReveal>
            </h1>
            <BlurFadeText delay={0.1}>
              <p className="mt-4 text-sm leading-relaxed text-[#F7F4EE]/75 sm:text-base">
                {t.menuPage.subtitle}
              </p>
            </BlurFadeText>
          </div>

          <div className="border-l border-[#C5A880]/70 pl-4 text-xs leading-relaxed text-[#F7F4EE]/80">
            <p>{t.menuPage.serviceNotice}</p>
          </div>
        </div>
      </PageHeroBanner>

      {/* Smooth Sliding Category Tabs (Synced 1:1 with Header Dropdown) */}
      <section className="border-b border-[#E5DFD3] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 pt-3.5 pb-1 sm:px-8">
          <Tabs
            tabs={tabItems}
            activeTab={activeGroup}
            theme="light"
            ariaLabel={t.nav.menu}
            onTabChange={(id) => onGroupChange(id as MenuSectionGroupId)}
          />
        </div>
      </section>

      {/* Search + Count + Favorites Summary Row */}
      <section className="mx-auto max-w-7xl px-5 pt-8 pb-20 sm:px-8 sm:pt-10 sm:pb-24">
        <div className="flex flex-col gap-4 border-b border-[#E5DFD3] pb-6 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7A756D]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t.menuPage.searchPlaceholder}
              aria-label={t.menuPage.searchAria}
              data-testid="menu-search-input"
              className="h-11 w-full border border-[#E5DFD3] bg-[#FFFFFF] pr-10 pl-10 text-sm text-[#1A1A1A] placeholder:text-[#8E8980] focus:border-[#0B192C] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.menuPage.clearSearch}
                className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center text-[#5C5852] hover:text-[#1A1A1A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <p
              data-testid="menu-results-count"
              className="text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852] tabular-nums"
            >
              {t.menuPage.dishesCount(filteredItems.length)}
            </p>

            {favoriteIds.length > 0 && (
              <button
                type="button"
                onClick={onOpenFavorites}
                className="inline-flex h-9 cursor-pointer items-center gap-2 border border-[#9E1B24]/40 bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#1A1A1A] transition-colors hover:border-[#9E1B24] hover:text-[#9E1B24]"
              >
                <Heart className="h-3.5 w-3.5 fill-[#9E1B24] text-[#9E1B24]" aria-hidden="true" />
                <span>
                  {t.nav.favoritesLabel} ({favoriteIds.length})
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Dish Grid (NO CART, ONLY FAVORITES) */}
        {filteredItems.length === 0 ? (
          <div className="my-12 border border-[#E5DFD3] bg-[#FFFFFF] px-6 py-16 text-center">
            <h2 className="font-display text-3xl font-normal text-[#1A1A1A]">
              {t.menuPage.emptyTitle}
            </h2>
            <p className="mt-2 text-sm text-[#5C5852]">{t.menuPage.emptyDescription}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onGroupChange('all');
              }}
              className="mt-6 inline-flex h-11 cursor-pointer items-center justify-center bg-[#0B192C] px-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#F7F4EE] transition-colors hover:bg-[#9E1B24]"
            >
              {t.menuPage.resetFilters}
            </button>
          </div>
        ) : (
          <div
            data-testid="menu-grid"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item) => {
              const isFavorite = favoriteIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  data-testid={`menu-card-${item.id}`}
                  className="group flex flex-col border border-[#E5DFD3] bg-[#FFFFFF] transition-colors hover:border-[#C5A880]"
                >
                  <div className="relative overflow-hidden border-b border-[#E5DFD3]/70">
                    <DishVisual
                      image={item.image}
                      alt={item.name[lang]}
                      artworkKey={item.artworkKey}
                      categoryLabel={t.dishBadges[item.category]}
                      theme="light"
                    />

                    {/* Subtle Signature Tag */}
                    {item.signature && (
                      <span className="absolute top-3 left-3 z-20 bg-[#0B192C]/90 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] uppercase text-[#F7F4EE]">
                        {t.menuPage.signatureLabel}
                      </span>
                    )}

                    {/* Favorite Heart Toggle */}
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(item.id)}
                      aria-pressed={isFavorite}
                      aria-label={
                        isFavorite
                          ? `${t.menuPage.removeFromFavorites}: ${item.name[lang]}`
                          : `${t.menuPage.addToFavorites}: ${item.name[lang]}`
                      }
                      data-testid={`favorite-toggle-${item.id}`}
                      className={`absolute top-3 right-3 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors ${
                        isFavorite
                          ? 'border-[#9E1B24] bg-[#FFFFFF] text-[#9E1B24]'
                          : 'border-[#E5DFD3] bg-[#FFFFFF]/95 text-[#5C5852] hover:border-[#9E1B24] hover:text-[#9E1B24]'
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 transition-colors ${
                          isFavorite ? 'fill-[#9E1B24] text-[#9E1B24]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#8E7755]">
                          {t.dishBadges[item.category]}
                        </span>
                        {item.portion[lang] && (
                          <span className="text-xs text-[#7A756D] tabular-nums">
                            {item.portion[lang]}
                          </span>
                        )}
                      </div>

                      <h2 className="mt-2 font-display text-2xl font-medium leading-snug text-[#1A1A1A]">
                        {item.name[lang]}
                      </h2>

                      <p className="mt-2 text-sm leading-relaxed text-[#5C5852]">
                        {item.ingredients[lang]}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#E5DFD3] pt-4">
                      <span className="text-base font-semibold text-[#1A1A1A] tabular-nums">
                        {formatPriceUzs(item.priceUzs)} {t.currency}
                      </span>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(item.id)}
                        className={`cursor-pointer text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                          isFavorite
                            ? 'text-[#9E1B24]'
                            : 'text-[#5C5852] hover:text-[#1A1A1A]'
                        }`}
                      >
                        {isFavorite ? t.nav.favoritesLabel : `+ ${t.nav.favoritesLabel}`}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
