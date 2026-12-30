import { Minus, Plus, QrCode, Search, ShoppingBag, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { TranslationBundle } from '../data/translations';
import type {
  Language,
  MenuCategoryId,
  MenuItem,
  TableSelectionItem,
} from '../types/restaurant';
import {
  calculateSelectionTotals,
  filterMenuItems,
  formatPriceUzs,
  sortMenuItemsForDisplay,
} from '../utils/menuLogic';
import { DishVisual } from './DishVisual';

interface MenuSectionProps {
  lang: Language;
  t: TranslationBundle;
  items: MenuItem[];
  selection: TableSelectionItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onOpenSelection: () => void;
  onOpenQr: () => void;
}

const CATEGORY_ORDER: MenuCategoryId[] = [
  'all',
  'national',
  'european',
  'shashlik',
  'salads',
  'drinks',
  'desserts',
];

export function MenuSection({
  lang,
  t,
  items,
  selection,
  onUpdateQuantity,
  onOpenSelection,
  onOpenQr,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const matches = filterMenuItems(items, activeCategory, searchQuery);
    return sortMenuItemsForDisplay(matches, activeCategory);
  }, [items, activeCategory, searchQuery]);

  const quantityMap = useMemo(
    () => new Map(selection.map((entry) => [entry.itemId, entry.quantity])),
    [selection],
  );

  const totals = useMemo(
    () => calculateSelectionTotals(selection, items),
    [selection, items],
  );

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="scroll-mt-20 border-t border-[#D4AF37]/15 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="menu-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[#F5F1E8] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {t.menu.sectionTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B6C5BD] sm:text-base">
              {t.menu.sectionSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="text-sm text-[#B6C5BD] tabular-nums">
              {t.menu.dishesCount(filteredItems.length)}
            </span>
            <button
              type="button"
              onClick={onOpenQr}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#0D261F] px-4 py-2 text-sm font-medium text-[#E5C86B] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:bg-[#13332A]"
            >
              <QrCode className="h-4 w-4" aria-hidden="true" />
              <span>{t.menu.qrButton}</span>
            </button>
          </div>
        </div>

        {/* Search & Category Controls */}
        <div className="mt-8 space-y-5">
          <div className="relative max-w-xl">
            <label htmlFor="menu-search" className="sr-only">
              {t.menu.searchAria}
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#D4AF37]"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={t.menu.searchPlaceholder}
              className="min-h-[48px] w-full rounded-lg border border-[#D4AF37]/25 bg-[#0D261F] py-3 pr-11 pl-11 text-sm text-[#F5F1E8] placeholder:text-[#8BA096] transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.menu.clearSearch}
                className="absolute top-1/2 right-2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#B6C5BD] transition-colors hover:bg-[#13332A] hover:text-[#F5F1E8]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label={t.menu.sectionTitle}
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          >
            {CATEGORY_ORDER.map((categoryId) => {
              const isActive = activeCategory === categoryId;
              return (
                <button
                  key={categoryId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(categoryId)}
                  className={`min-h-[42px] cursor-pointer rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#071A15] font-semibold'
                      : 'border border-[#D4AF37]/20 bg-[#0D261F] text-[#D2DDD7] hover:border-[#D4AF37]/50 hover:text-[#F5F1E8]'
                  }`}
                >
                  {t.menu.categories[categoryId]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inline table selection summary (visible when dishes selected) */}
        {totals.totalItems > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#D4AF37]/35 bg-[#0D261F] px-5 py-4">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <ShoppingBag className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span className="font-medium text-[#F5F1E8]">{t.selection.barTitle}</span>
              <span aria-hidden="true" className="text-[#D4AF37]/40">·</span>
              <span className="text-[#B6C5BD] tabular-nums">
                {t.selection.itemsLabel(totals.totalItems)}
              </span>
              <span aria-hidden="true" className="text-[#D4AF37]/40">·</span>
              <span className="font-semibold text-[#E5C86B] tabular-nums">
                {formatPriceUzs(totals.totalUzs)} {t.menu.currency}
              </span>
            </div>

            <button
              type="button"
              onClick={onOpenSelection}
              className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#071A15] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E5C86B]"
            >
              {t.selection.viewList}
            </button>
          </div>
        )}

        {/* Dish Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#D4AF37]/20 bg-[#0D261F] px-6 py-14 text-center">
            <h3 className="font-display text-2xl font-semibold text-[#F5F1E8]">
              {t.menu.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-[#B6C5BD]">{t.menu.emptySubtitle}</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#071A15] transition-colors hover:bg-[#E5C86B]"
            >
              {t.menu.resetFilters}
            </button>
          </div>
        ) : (
          <div
            data-testid="menu-grid"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((dish) => {
              const qty = quantityMap.get(dish.id) ?? 0;
              const dishTitle = dish.name[lang];

              return (
                <article
                  key={dish.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#D4AF37]/15 bg-[#0D261F] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/40"
                >
                  <DishVisual
                    image={dish.image}
                    imagePosition={dish.imagePosition}
                    alt={dishTitle}
                    artworkKey={dish.artworkKey}
                    categoryLabel={t.categoryShort[dish.category]}
                  />

                  <div className="flex flex-1 flex-col p-5">
                    {/* Unboxed clean metadata line (zero pills) */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#B6C5BD]">
                      <span>{t.categoryShort[dish.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{dish.portion[lang]}</span>
                      {dish.signature && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#D4AF37]">
                            {t.menu.signatureLabel}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#F5F1E8]">
                      {dishTitle}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#B6C5BD]">
                      {dish.ingredients[lang]}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#D4AF37]/15 pt-4">
                      <p className="text-base font-semibold text-[#E5C86B] tabular-nums">
                        {formatPriceUzs(dish.priceUzs)}{' '}
                        <span className="text-xs font-normal text-[#C8D4CE]">
                          {t.menu.currency}
                        </span>
                      </p>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(dish.id, 1)}
                          aria-label={`${t.menu.addToOrder} ${dishTitle}`}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4AF37]/35 bg-[#071A15] px-3.5 py-2 text-xs font-semibold text-[#F5F1E8] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#071A15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.menu.addToOrder}</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/40 bg-[#071A15] p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(dish.id, -1)}
                            aria-label={`Decrease ${dishTitle}`}
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#F5F1E8] transition-colors hover:bg-[#13332A]"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="min-w-[24px] text-center text-sm font-semibold text-[#E5C86B] tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(dish.id, 1)}
                            aria-label={`Increase ${dishTitle}`}
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#F5F1E8] transition-colors hover:bg-[#13332A]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
