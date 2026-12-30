import type {
  Language,
  MenuCategoryId,
  MenuItem,
  TableSelectionItem,
} from '../types/restaurant';

/**
 * Formats an integer UZS price with space thousands separators.
 * Example: 85000 -> "85 000"
 */
export function formatPriceUzs(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  return safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

/**
 * Filters menu items by selected category and free-text query across all 5 languages
 * (UZ, RU, EN, ES, ZH) so guests typing in any script find dishes immediately.
 */
export function filterMenuItems(
  items: MenuItem[],
  category: MenuCategoryId,
  rawQuery: string,
): MenuItem[] {
  const query = rawQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!query) {
      return true;
    }

    const searchableText = [
      item.name.uz,
      item.name.ru,
      item.name.en,
      item.name.es,
      item.name.zh,
      item.ingredients.uz,
      item.ingredients.ru,
      item.ingredients.en,
      item.ingredients.es,
      item.ingredients.zh,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(query);
  });
}

/**
 * Orders items so signature photography dishes appear first when viewing "all",
 * keeping the menu visually anchored without altering individual category order.
 */
export function sortMenuItemsForDisplay(
  items: MenuItem[],
  category: MenuCategoryId,
): MenuItem[] {
  if (category !== 'all') {
    return items;
  }

  return [...items].sort((a, b) => {
    const sigA = a.signature ? 0 : 1;
    const sigB = b.signature ? 0 : 1;
    return sigA - sigB;
  });
}

export function updateSelectionQuantity(
  selection: TableSelectionItem[],
  itemId: string,
  delta: number,
): TableSelectionItem[] {
  const existing = selection.find((entry) => entry.itemId === itemId);
  if (!existing) {
    if (delta <= 0) {
      return selection;
    }
    return [...selection, { itemId, quantity: delta }];
  }

  const nextQty = existing.quantity + delta;
  if (nextQty <= 0) {
    return selection.filter((entry) => entry.itemId !== itemId);
  }

  return selection.map((entry) =>
    entry.itemId === itemId ? { ...entry, quantity: Math.min(20, nextQty) } : entry,
  );
}

export function calculateSelectionTotals(
  selection: TableSelectionItem[],
  catalog: MenuItem[],
): { totalItems: number; totalUzs: number } {
  const priceMap = new Map(catalog.map((item) => [item.id, item.priceUzs]));

  return selection.reduce(
    (acc, entry) => {
      const unitPrice = priceMap.get(entry.itemId) ?? 0;
      return {
        totalItems: acc.totalItems + entry.quantity,
        totalUzs: acc.totalUzs + unitPrice * entry.quantity,
      };
    },
    { totalItems: 0, totalUzs: 0 },
  );
}

/**
 * Computes exact guest receipt figures including the restaurant's 15% service charge.
 */
export function calculateReceiptBreakdown(
  selection: TableSelectionItem[],
  catalog: MenuItem[],
  servicePercent = 15,
): {
  totalItems: number;
  subtotalUzs: number;
  serviceChargeUzs: number;
  grandTotalUzs: number;
} {
  const { totalItems, totalUzs: subtotalUzs } = calculateSelectionTotals(selection, catalog);
  const serviceChargeUzs = Math.round((subtotalUzs * servicePercent) / 100);
  return {
    totalItems,
    subtotalUzs,
    serviceChargeUzs,
    grandTotalUzs: subtotalUzs + serviceChargeUzs,
  };
}

export function buildSelectionNoteSummary(
  selection: TableSelectionItem[],
  catalog: MenuItem[],
  lang: Language,
): string {
  const itemMap = new Map(catalog.map((item) => [item.id, item]));
  const parts: string[] = [];

  for (const entry of selection) {
    const dish = itemMap.get(entry.itemId);
    if (dish) {
      parts.push(`${dish.name[lang]} ×${entry.quantity}`);
    }
  }

  return parts.join(', ');
}
