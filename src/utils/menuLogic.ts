import type {
  DishCategoryId,
  Language,
  MenuCategoryId,
  MenuItem,
  MenuSectionGroupId,
  TableSelectionItem,
} from '../types/restaurant';

/**
 * Maps each Novikov-style editorial Menu section to the underlying dish categories.
 */
export const MENU_SECTION_CATEGORIES: Record<
  Exclude<MenuSectionGroupId, 'all'>,
  readonly DishCategoryId[]
> = {
  mains: ['mains', 'steaks', 'banquet', 'sides_bread'],
  mangal: ['shashlik'],
  salads_snacks: ['salads', 'cold_snacks'],
  soups: ['soups'],
  desserts: ['desserts'],
  bar_tea: ['drinks'],
  breakfast: ['breakfast'],
};

export const MENU_DROPDOWN_ORDER: readonly Exclude<MenuSectionGroupId, 'all'>[] = [
  'mains',
  'mangal',
  'salads_snacks',
  'soups',
  'desserts',
  'bar_tea',
  'breakfast',
];

export const MENU_TABS_ORDER: readonly MenuSectionGroupId[] = [
  'all',
  ...MENU_DROPDOWN_ORDER,
];

/**
 * Formats an integer UZS price with space thousands separators.
 * Example: 85000 -> "85 000"
 */
export function formatPriceUzs(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  return safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function matchesSearchQuery(item: MenuItem, query: string): boolean {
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
}

/**
 * Filters menu items by raw dish category and 5-language free-text search.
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
    return matchesSearchQuery(item, query);
  });
}

/**
 * Filters menu items by Novikov-style MenuSectionGroupId and 5-language search query.
 */
export function filterMenuBySectionGroup(
  items: MenuItem[],
  group: MenuSectionGroupId,
  rawQuery: string,
): MenuItem[] {
  const query = rawQuery.trim().toLowerCase();

  return items.filter((item) => {
    if (group !== 'all') {
      const allowed = MENU_SECTION_CATEGORIES[group];
      if (!allowed.includes(item.category)) {
        return false;
      }
    }
    return matchesSearchQuery(item, query);
  });
}

/**
 * Orders items so signature photography dishes appear first when viewing "all".
 */
export function sortMenuItemsForDisplay(
  items: MenuItem[],
  group: MenuCategoryId | MenuSectionGroupId,
): MenuItem[] {
  if (group !== 'all') {
    return items;
  }

  return [...items].sort((a, b) => {
    const sigA = a.signature ? 0 : 1;
    const sigB = b.signature ? 0 : 1;
    return sigA - sigB;
  });
}

/**
 * Toggles a dish ID inside the guest's Favorites (Sevimlilar / Избранное) list.
 */
export function toggleFavoriteId(favoriteIds: string[], itemId: string): string[] {
  if (favoriteIds.includes(itemId)) {
    return favoriteIds.filter((id) => id !== itemId);
  }
  return [...favoriteIds, itemId];
}

/**
 * Computes informational price summary for saved Favorites (+ 15% service charge notice).
 */
export function calculateFavoritesBreakdown(
  favoriteIds: string[],
  catalog: MenuItem[],
  servicePercent = 15,
): {
  count: number;
  items: MenuItem[];
  subtotalUzs: number;
  serviceChargeUzs: number;
  grandTotalUzs: number;
} {
  const catalogMap = new Map(catalog.map((item) => [item.id, item]));
  const items: MenuItem[] = [];
  let subtotalUzs = 0;

  for (const id of favoriteIds) {
    const dish = catalogMap.get(id);
    if (dish) {
      items.push(dish);
      subtotalUzs += dish.priceUzs;
    }
  }

  const serviceChargeUzs = Math.round((subtotalUzs * servicePercent) / 100);
  return {
    count: items.length,
    items,
    subtotalUzs,
    serviceChargeUzs,
    grandTotalUzs: subtotalUzs + serviceChargeUzs,
  };
}

/**
 * Builds a clean dish list summary to prefill the reservation form's Notes field
 * when a guest clicks "Ushbu taomlar bilan stol bron qilish" from Favorites.
 */
export function buildFavoritesNoteSummary(
  favoriteIds: string[],
  catalog: MenuItem[],
  lang: Language,
): string {
  const catalogMap = new Map(catalog.map((item) => [item.id, item]));
  const names: string[] = [];

  for (const id of favoriteIds) {
    const dish = catalogMap.get(id);
    if (dish) {
      names.push(dish.name[lang]);
    }
  }

  return names.join(', ');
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
