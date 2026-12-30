import { Minus, Plus, QrCode, Receipt, Search, ShoppingBag, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { TranslationBundle } from '../data/translations';
import type {
  Language,
  MenuCategoryId,
  MenuItem,
  TableSelectionItem,
} from '../types/restaurant';
import {
  calculateReceiptBreakdown,
  filterMenuItems,
  formatPriceUzs,
  sortMenuItemsForDisplay,
} from '../utils/menuLogic';
import { DishVisual } from './DishVisual';
import { ScrollReveal } from './ScrollReveal';

interface MenuSectionProps {
  lang: Language;
  t: TranslationBundle;
  items: MenuItem[];
  selection: TableSelectionItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onOpenSelection: (initialMode?: 'cart' | 'receipt') => void;
  onOpenQr: () => void;
}

const CATEGORY_ORDER: MenuCategoryId[] = [
  'all',
  'cold_snacks',
  'salads',
  'soups',
  'mains',
  'steaks',
  'banquet',
  'shashlik',
  'sides_bread',
  'desserts',
  'drinks',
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

  const receipt = useMemo(
    () => calculateReceiptBreakdown(selection, items, 15),
    [selection, items],
  );

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="scroll-mt-20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header */}
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="menu-heading"
                className="font-display text-3xl font-semibold tracking-tight text-[#F7F3EB] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {t.menu.sectionTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B6ABA0] sm:text-base">
                {t.menu.sectionSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <div className="flex items-center gap-2 text-sm text-[#B6ABA0] tabular-nums">
                <span>{t.menu.dishesCount(filteredItems.length)}</span>
                <span aria-hidden="true" className="text-[#D4AF37]/45">·</span>
                <span className="text-[#E8D5B5]">{t.menu.serviceNotice}</span>
              </div>
              <button
                type="button"
                onClick={onOpenQr}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4AF37]/35 bg-[#141210] px-4 py-2 text-sm font-medium text-[#E8D5B5] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:bg-[#1D1A17]"
              >
                <QrCode className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>{t.menu.qrButton}</span>
              </button>
            </div>
          </div>
        </ScrollReveal>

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
              className="min-h-[48px] w-full rounded-lg border border-[#D4AF37]/25 bg-[#141210] py-3 pr-11 pl-11 text-sm text-[#F7F3EB] placeholder:text-[#867C72] transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.menu.clearSearch}
                className="absolute top-1/2 right-2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#B6ABA0] transition-colors hover:bg-[#1D1A17] hover:text-[#F7F3EB]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label={t.menu.sectionTitle}
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible"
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
                  className={`min-h-[42px] cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isActive
                      ? 'border border-[#D4AF37]/75 bg-[#8B1E24] font-semibold text-[#F7F3EB]'
                      : 'border border-[#D4AF37]/20 bg-[#141210] text-[#D8CFC4] hover:border-[#D4AF37]/55 hover:text-[#F7F3EB]'
                  }`}
                >
                  {t.menu.categories[categoryId]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inline table cart summary with 15% service fee total & Waiter Check CTA */}
        {receipt.totalItems > 0 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#D4AF37]/45 bg-[#141210] px-5 py-4 shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <ShoppingBag className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span className="font-medium text-[#F7F3EB]">{t.selection.barTitle}</span>
              <span aria-hidden="true" className="text-[#D4AF37]/45">·</span>
              <span className="text-[#B6ABA0] tabular-nums">
                {t.selection.itemsLabel(receipt.totalItems)}
              </span>
              <span aria-hidden="true" className="text-[#D4AF37]/45">·</span>
              <span className="font-semibold text-[#E8D5B5] tabular-nums">
                {formatPriceUzs(receipt.grandTotalUzs)} {t.menu.currency}
              </span>
              <span className="text-xs text-[#B6ABA0]">({t.selection.serviceHint})</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenSelection('receipt')}
                className="btn-gold-shimmer inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#0A0908] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E8D5B5]"
              >
                <Receipt className="h-4 w-4" aria-hidden="true" />
                <span>{t.selection.showToWaiter}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenSelection('cart')}
                className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#0A0908] px-4 py-2 text-sm font-medium text-[#E8D5B5] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:text-[#F7F3EB]"
              >
                {t.selection.viewList}
              </button>
            </div>
          </div>
        )}

        {/* Dish Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#D4AF37]/20 bg-[#141210] px-6 py-14 text-center">
            <h3 className="font-display text-2xl font-semibold text-[#F7F3EB]">
              {t.menu.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-[#B6ABA0]">{t.menu.emptySubtitle}</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="btn-gold-shimmer mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#0A0908] transition-colors hover:bg-[#E8D5B5]"
            >
              {t.menu.resetFilters}
            </button>
          </div>
        ) : (
          <div
            data-testid="menu-grid"
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((dish, idx) => {
              const qty = quantityMap.get(dish.id) ?? 0;
              const dishTitle = dish.name[lang];

              return (
                <ScrollReveal key={dish.id} delayMs={(idx % 3) * 55}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#141210] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/50">
                    <DishVisual
                      image={dish.image}
                      imagePosition={dish.imagePosition}
                      alt={dishTitle}
                      artworkKey={dish.artworkKey}
                      categoryLabel={t.categoryShort[dish.category]}
                    />

                    <div className="flex flex-1 flex-col p-5">
                      {/* Unboxed editorial metadata line (zero pills) */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#B6ABA0]">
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

                      <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#F7F3EB]">
                        {dishTitle}
                      </h3>

                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#B6ABA0]">
                        {dish.ingredients[lang]}
                      </p>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#D4AF37]/15 pt-4">
                        <p className="text-base font-semibold text-[#E8D5B5] tabular-nums">
                          {formatPriceUzs(dish.priceUzs)}{' '}
                          <span className="text-xs font-normal text-[#B6ABA0]">
                            {t.menu.currency}
                          </span>
                        </p>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(dish.id, 1)}
                            aria-label={`${t.menu.addToOrder} ${dishTitle}`}
                            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4AF37]/35 bg-[#0A0908] px-3.5 py-2 text-xs font-semibold text-[#E8D5B5] whitespace-nowrap shrink-0 transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0908] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.menu.addToOrder}</span>
                          </button>
                        ) : (
                          <div className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/50 bg-[#0A0908] p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(dish.id, -1)}
                              aria-label={`Decrease ${dishTitle}`}
                              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#F7F3EB] transition-colors hover:bg-[#1D1A17]"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="min-w-[24px] text-center text-sm font-semibold text-[#D4AF37] tabular-nums">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(dish.id, 1)}
                              aria-label={`Increase ${dishTitle}`}
                              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#F7F3EB] transition-colors hover:bg-[#1D1A17]"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
