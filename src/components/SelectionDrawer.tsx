import { ArrowLeft, Minus, Plus, Printer, Receipt, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type { Language, MenuItem, TableSelectionItem } from '../types/restaurant';
import { calculateReceiptBreakdown, formatPriceUzs } from '../utils/menuLogic';
import { CornerNaqshFiligree } from './OrientalOrnaments';

interface SelectionDrawerProps {
  open: boolean;
  initialMode?: 'cart' | 'receipt';
  onClose: () => void;
  lang: Language;
  t: TranslationBundle;
  catalog: MenuItem[];
  selection: TableSelectionItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onClear: () => void;
  onAttachToReservation: () => void;
}

export function SelectionDrawer({
  open,
  initialMode = 'cart',
  onClose,
  lang,
  t,
  catalog,
  selection,
  onUpdateQuantity,
  onClear,
  onAttachToReservation,
}: SelectionDrawerProps) {
  const [mode, setMode] = useState<'cart' | 'receipt'>(initialMode);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
    }
  }, [open, initialMode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const catalogMap = new Map(catalog.map((item) => [item.id, item]));
  const receipt = calculateReceiptBreakdown(
    selection,
    catalog,
    RESTAURANT_INFO.serviceChargePercent,
  );

  // Dedicated high-legibility "Ofitsiantga ko'rsatish" Fine-Dining Receipt Modal
  if (mode === 'receipt' && selection.length > 0) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#050404]/90 p-4 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="waiter-receipt-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <div
          data-testid="waiter-receipt-modal"
          className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-xl border border-[#D4AF37]/45 bg-[#141210] shadow-[0_24px_64px_rgba(0,0,0,0.8)]"
        >
          <CornerNaqshFiligree />

          {/* Receipt Header */}
          <div className="relative z-10 border-b border-dashed border-[#D4AF37]/30 px-6 pt-6 pb-5 text-center">
            <button
              type="button"
              onClick={onClose}
              aria-label={t.selection.close}
              className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#B6ABA0] transition-colors hover:bg-[#1D1A17] hover:text-[#F7F3EB]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <img
              src={RESTAURANT_INFO.logos.main}
              alt="Zargaron Restaurant"
              referrerPolicy="no-referrer"
              className="mx-auto mb-2.5 h-16 w-auto object-contain"
            />
            <h2
              id="waiter-receipt-title"
              className="font-display text-3xl font-semibold text-[#F7F3EB]"
            >
              {t.selection.receiptTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#B6ABA0]">
              {t.selection.receiptSubtitle}
            </p>
          </div>

          {/* Itemized Waiter Check List */}
          <div className="relative z-10 flex-1 overflow-y-auto px-6 py-4">
            <ul className="divide-y divide-[#D4AF37]/15">
              {selection.map((entry) => {
                const dish = catalogMap.get(entry.itemId);
                if (!dish) return null;
                const lineTotal = dish.priceUzs * entry.quantity;

                return (
                  <li key={entry.itemId} className="flex items-baseline justify-between gap-4 py-3.5">
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-semibold text-[#F7F3EB]">
                        <span className="mr-2 font-mono text-sm text-[#D4AF37] tabular-nums">
                          {entry.quantity}×
                        </span>
                        {dish.name[lang]}
                      </p>
                      {lang !== 'uz' && (
                        <p className="mt-0.5 text-xs text-[#B6ABA0]">
                          {dish.name.uz}
                        </p>
                      )}
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-[#E8D5B5] tabular-nums">
                      {formatPriceUzs(lineTotal)} {t.menu.currency}
                    </span>
                  </li>
                );
              })}
            </ul>

            {/* Subtotal + 15% Service Fee + Grand Total */}
            <div className="mt-4 space-y-2.5 border-t border-dashed border-[#D4AF37]/35 pt-4 text-sm">
              <div className="flex items-center justify-between text-[#B6ABA0]">
                <span>{t.selection.subtotalLabel}</span>
                <span className="tabular-nums">
                  {formatPriceUzs(receipt.subtotalUzs)} {t.menu.currency}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#B6ABA0]">
                <span>{t.selection.serviceChargeLabel}</span>
                <span className="tabular-nums">
                  {formatPriceUzs(receipt.serviceChargeUzs)} {t.menu.currency}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-[#D4AF37]/25 pt-3">
                <span className="font-display text-2xl font-semibold text-[#F7F3EB]">
                  {t.selection.grandTotalLabel}
                </span>
                <span className="text-xl font-bold text-[#D4AF37] tabular-nums">
                  {formatPriceUzs(receipt.grandTotalUzs)} {t.menu.currency}
                </span>
              </div>
            </div>
          </div>

          {/* Receipt Footer Actions */}
          <div className="relative z-10 flex flex-col gap-2.5 border-t border-[#D4AF37]/20 bg-[#0A0908]/75 px-6 py-4 sm:flex-row">
            <button
              type="button"
              onClick={() => setMode('cart')}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#141210] px-4 py-2 text-sm font-medium text-[#E8D5B5] whitespace-nowrap transition-colors hover:border-[#D4AF37] hover:text-[#F7F3EB]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t.selection.backToCart}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-gold-shimmer inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#0A0908] whitespace-nowrap transition-colors hover:bg-[#E8D5B5]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>{t.selection.printReceipt}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#050404]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="selection-drawer-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#D4AF37]/30 bg-[#141210] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#D4AF37]/20 pb-4">
          <div>
            <h2
              id="selection-drawer-title"
              className="font-display text-2xl font-semibold text-[#F7F3EB]"
            >
              {t.selection.drawerTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#B6ABA0]">
              {t.selection.drawerSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.selection.close}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#B6ABA0] transition-colors hover:bg-[#1D1A17] hover:text-[#F7F3EB]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          {selection.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#B6ABA0]">
              {t.selection.emptyNote}
            </p>
          ) : (
            <ul className="divide-y divide-[#D4AF37]/15">
              {selection.map((entry) => {
                const dish = catalogMap.get(entry.itemId);
                if (!dish) return null;
                const lineTotal = dish.priceUzs * entry.quantity;

                return (
                  <li key={entry.itemId} className="flex items-center justify-between gap-3 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-[#F7F3EB]">{dish.name[lang]}</p>
                      <p className="mt-0.5 text-xs text-[#E8D5B5] tabular-nums">
                        {formatPriceUzs(lineTotal)} {t.menu.currency}
                      </p>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#D4AF37]/35 bg-[#0A0908] p-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(entry.itemId, -1)}
                        aria-label={`Remove one ${dish.name[lang]}`}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#F7F3EB] hover:bg-[#1D1A17]"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[24px] text-center text-sm font-semibold text-[#D4AF37] tabular-nums">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(entry.itemId, 1)}
                        aria-label={`Add one ${dish.name[lang]}`}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#F7F3EB] hover:bg-[#1D1A17]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {selection.length > 0 && (
          <div className="border-t border-[#D4AF37]/20 pt-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex items-baseline justify-between text-[#B6ABA0]">
                <span>{t.selection.subtotalLabel}</span>
                <span className="tabular-nums">
                  {formatPriceUzs(receipt.subtotalUzs)} {t.menu.currency}
                </span>
              </div>
              <div className="flex items-baseline justify-between text-[#B6ABA0]">
                <span>{t.selection.serviceChargeLabel}</span>
                <span className="tabular-nums">
                  {formatPriceUzs(receipt.serviceChargeUzs)} {t.menu.currency}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-[#D4AF37]/15 pt-2.5">
                <span className="font-medium text-[#F7F3EB]">{t.selection.grandTotalLabel}</span>
                <span className="text-xl font-semibold text-[#D4AF37] tabular-nums">
                  {formatPriceUzs(receipt.grandTotalUzs)} {t.menu.currency}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setMode('receipt')}
                className="btn-gold-shimmer inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#0A0908] transition-colors hover:bg-[#E8D5B5]"
              >
                <Receipt className="h-4 w-4" aria-hidden="true" />
                <span>{t.selection.showToWaiter}</span>
              </button>
              <button
                type="button"
                onClick={onAttachToReservation}
                className="min-h-[44px] w-full cursor-pointer rounded-lg border border-[#D4AF37]/45 bg-[#8B1E24] px-4 py-2.5 text-sm font-semibold text-[#F7F3EB] transition-colors hover:bg-[#A3242B]"
              >
                {t.selection.attachToReservation}
              </button>
              <button
                type="button"
                onClick={onClear}
                className="inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/20 bg-[#0A0908] px-4 py-2 text-xs font-medium text-[#B6ABA0] transition-colors hover:border-[#D4AF37]/55 hover:text-[#F7F3EB]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.selection.clearAll}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
