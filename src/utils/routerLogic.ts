import type { MenuSectionGroupId, PageId } from '../types/restaurant';

export const VALID_PAGES: readonly PageId[] = [
  'home',
  'menu',
  'about',
  'banquets',
  'gallery',
  'contacts',
] as const;

export const VALID_MENU_GROUPS: readonly MenuSectionGroupId[] = [
  'all',
  'mains',
  'mangal',
  'salads_snacks',
  'soups',
  'desserts',
  'bar_tea',
  'breakfast',
] as const;

export interface ParsedRoute {
  page: PageId;
  menuGroup: MenuSectionGroupId;
}

/**
 * Parses a URL hash such as "#home", "#menu", "#menu?cat=mangal", or "#contacts"
 * into a safe PageId and MenuSectionGroupId. Never throws; falls back to home.
 */
export function parseHashRoute(rawHash: string): ParsedRoute {
  const cleaned = (rawHash || '').replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { page: 'home', menuGroup: 'all' };
  }

  const [rawPage, rawQuery] = cleaned.split('?');
  const pageCandidate = rawPage.toLowerCase() as PageId;
  const page: PageId = VALID_PAGES.includes(pageCandidate) ? pageCandidate : 'home';

  let menuGroup: MenuSectionGroupId = 'all';
  if (page === 'menu' && rawQuery) {
    const params = new URLSearchParams(rawQuery);
    const catCandidate = (params.get('cat') || '').toLowerCase() as MenuSectionGroupId;
    if (VALID_MENU_GROUPS.includes(catCandidate)) {
      menuGroup = catCandidate;
    }
  }

  return { page, menuGroup };
}

/**
 * Builds a clean hash string for React + URL hash navigation (zero Vercel 404 risk).
 */
export function buildHashRoute(page: PageId, menuGroup?: MenuSectionGroupId): string {
  if (page === 'menu' && menuGroup && menuGroup !== 'all') {
    return `#menu?cat=${menuGroup}`;
  }
  return `#${page}`;
}
