import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import type { TranslationBundle } from '../data/translations';
import type { Language, MenuItem, TableSelectionItem } from '../types/restaurant';
import { calculateSelectionTotals, formatPriceUzs } from '../utils/menuLogic';

interface SelectionDrawerProps {
  open: boolean;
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
  onClose,
  lang,
  t,
  catalog,
  selection,
  onUpdateQuantity,
  onClear,
  onAttachToReservation,
}: SelectionDrawerProps) {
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
  const totals = calculateSelectionTotals(selection, catalog);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#030D0A]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="selection-drawer-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#D4AF37]/25 bg-[#0D261F] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#D4AF37]/15 pb-4">
          <div>
            <h2
              id="selection-drawer-title"
              className="font-display text-2xl font-semibold text-[#F5F1E8]"
            >
              {t.selection.drawerTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#B6C5BD]">
              {t.selection.drawerSubtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.selection.close}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#B6C5BD] transition-colors hover:bg-[#13332A] hover:text-[#F5F1E8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          {selection.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#B6C5BD]">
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
                      <p className="font-medium text-[#F5F1E8]">{dish.name[lang]}</p>
                      <p className="mt-0.5 text-xs text-[#E5C86B] tabular-nums">
                        {formatPriceUzs(lineTotal)} {t.menu.currency}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1 rounded-lg border border-[#D4AF37]/30 bg-[#071A15] p-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(entry.itemId, -1)}
                        aria-label={`Remove one ${dish.name[lang]}`}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#F5F1E8] hover:bg-[#13332A]"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[24px] text-center text-sm font-semibold text-[#E5C86B] tabular-nums">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(entry.itemId, 1)}
                        aria-label={`Add one ${dish.name[lang]}`}
                        className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#F5F1E8] hover:bg-[#13332A]"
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
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[#B6C5BD]">{t.selection.totalLabel}</span>
              <span className="text-xl font-semibold text-[#E5C86B] tabular-nums">
                {formatPriceUzs(totals.totalUzs)} {t.menu.currency}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onAttachToReservation}
                className="min-h-[46px] w-full cursor-pointer rounded-lg bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#071A15] transition-colors hover:bg-[#E5C86B]"
              >
                {t.selection.attachToReservation}
              </button>
              <button
                type="button"
                onClick={onClear}
                className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/25 bg-[#071A15] px-4 py-2 text-xs font-medium text-[#C8D4CE] transition-colors hover:border-[#D4AF37]/50 hover:text-[#F5F1E8]"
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
