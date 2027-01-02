import { ArrowRight, Heart, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { MENU_ITEMS } from '../data/menuItems';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language } from '../types/restaurant';
import {
  buildFavoritesNoteSummary,
  calculateFavoritesBreakdown,
  formatPriceUzs,
} from '../utils/menuLogic';

interface FavoritesDrawerProps {
  open: boolean;
  lang: Language;
  t: TranslationBundle;
  favoriteIds: string[];
  onClose: () => void;
  onRemoveFavorite: (itemId: string) => void;
  onClearFavorites: () => void;
  onExploreMenu: () => void;
  onReserveWithFavorites: (prefillNote: string) => void;
}

export function FavoritesDrawer({
  open,
  lang,
  t,
  favoriteIds,
  onClose,
  onRemoveFavorite,
  onClearFavorites,
  onExploreMenu,
  onReserveWithFavorites,
}: FavoritesDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const breakdown = calculateFavoritesBreakdown(
    favoriteIds,
    MENU_ITEMS,
    RESTAURANT_INFO.serviceChargePercent,
  );

  const handleReserveClick = () => {
    const summary = buildFavoritesNoteSummary(favoriteIds, MENU_ITEMS, lang);
    const note = summary ? `${t.favorites.notePrefix} ${summary}` : '';
    onClose();
    onReserveWithFavorites(note);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="favorites-drawer-title"
      data-testid="favorites-drawer"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-[#0B192C]/72"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E5DFD3] bg-[#F7F4EE] text-[#1A1A1A] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#E5DFD3] bg-[#FFFFFF] px-6 py-5">
          <div>
            <div className="flex items-center gap-2">
              <Heart className="h-4 w-4 fill-[#9E1B24] text-[#9E1B24]" aria-hidden="true" />
              <h2
                id="favorites-drawer-title"
                className="font-display text-2xl font-medium text-[#1A1A1A]"
              >
                {t.favorites.title}
              </h2>
              {breakdown.count > 0 && (
                <span className="ml-1 text-xs font-medium text-[#5C5852] tabular-nums">
                  ({t.favorites.itemsCount(breakdown.count)})
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-[#5C5852]">{t.favorites.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.favorites.closeDrawer}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#E5DFD3] bg-[#FFFFFF] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {breakdown.items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-14 w-14 items-center justify-center border border-[#E5DFD3] bg-[#FFFFFF]">
                <Heart className="h-6 w-6 text-[#9E1B24]/60" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-medium text-[#1A1A1A]">
                {t.favorites.emptyTitle}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5C5852]">
                {t.favorites.emptyDescription}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreMenu();
                }}
                className="mt-6 inline-flex h-11 cursor-pointer items-center gap-2 bg-[#0B192C] px-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F2EB] transition-colors hover:bg-[#9E1B24]"
              >
                <span>{t.favorites.exploreMenu}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5DFD3] border-y border-[#E5DFD3] bg-[#FFFFFF]">
              {breakdown.items.map((item) => (
                <li
                  key={item.id}
                  data-testid={`favorite-item-${item.id}`}
                  className="flex items-center gap-4 px-4 py-3.5"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden bg-[#F3EFE7] p-1.5">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name[lang]}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <Heart className="h-5 w-5 text-[#C5A880]" aria-hidden="true" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-lg font-medium text-[#1A1A1A]">
                      {item.name[lang]}
                    </p>
                    {item.portion[lang] && (
                      <p className="text-[11px] text-[#5C5852]">{item.portion[lang]}</p>
                    )}
                    <p className="mt-1 text-sm font-semibold text-[#1A1A1A] tabular-nums">
                      {formatPriceUzs(item.priceUzs)} {t.currency}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveFavorite(item.id)}
                    aria-label={`${t.favorites.removeItem}: ${item.name[lang]}`}
                    className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-[#5C5852] transition-colors hover:bg-[#F7F4EE] hover:text-[#9E1B24]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Summary + Reserve CTA */}
        {breakdown.items.length > 0 && (
          <div className="border-t border-[#E5DFD3] bg-[#FFFFFF] px-6 py-5">
            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-[#5C5852]">
                <dt>{t.favorites.subtotalLabel}</dt>
                <dd className="tabular-nums">
                  {formatPriceUzs(breakdown.subtotalUzs)} {t.currency}
                </dd>
              </div>
              <div className="flex items-center justify-between text-[#5C5852]">
                <dt>{t.favorites.serviceChargeLabel}</dt>
                <dd className="tabular-nums">
                  {formatPriceUzs(breakdown.serviceChargeUzs)} {t.currency}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#E5DFD3] pt-2.5 text-base font-semibold text-[#1A1A1A]">
                <dt>{t.favorites.estimatedTotalLabel}</dt>
                <dd className="tabular-nums">
                  {formatPriceUzs(breakdown.grandTotalUzs)} {t.currency}
                </dd>
              </div>
            </dl>
            <p className="mt-2 text-[11px] text-[#5C5852]">{t.favorites.infoNote}</p>

            <button
              type="button"
              onClick={handleReserveClick}
              data-testid="reserve-with-favorites-btn"
              className="mt-4 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 bg-[#0B192C] px-5 text-xs font-semibold tracking-[0.12em] uppercase text-[#F5F2EB] transition-colors hover:bg-[#9E1B24]"
            >
              <span>{t.favorites.reserveWithDishes}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onClearFavorites}
              className="mt-2.5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#5C5852] transition-colors hover:text-[#9E1B24]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.favorites.clearAll}</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
