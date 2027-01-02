import { useCallback, useEffect, useRef, useState } from 'react';
import { CookieBanner } from './components/CookieBanner';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import {
  TileTransition,
  type TileTransitionHandle,
} from './components/ui/tile-transition';
import { INITIAL_GUEST_REVIEWS } from './data/restaurantInfo';
import { TRANSLATIONS } from './data/translations';
import { AboutPage } from './pages/AboutPage';
import { BanquetsPage } from './pages/BanquetsPage';
import { ContactsPage } from './pages/ContactsPage';
import { GalleryReviewsPage } from './pages/GalleryReviewsPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import type {
  GuestReview,
  Language,
  MenuSectionGroupId,
  PageId,
} from './types/restaurant';
import { toggleFavoriteId } from './utils/menuLogic';
import { buildHashRoute, parseHashRoute } from './utils/routerLogic';

const LANG_STORAGE_KEY = 'zargaron_lang_v1';
const FAVORITES_STORAGE_KEY = 'zargaron_favorites_v1';
const REVIEWS_STORAGE_KEY = 'zargaron_reviews_v1';

const VALID_LANGUAGES: readonly Language[] = ['uz', 'ru', 'en', 'es', 'zh'] as const;

export function App() {
  const [route, setRoute] = useState(() => parseHashRoute(window.location.hash));

  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as Language | null;
      if (saved && VALID_LANGUAGES.includes(saved)) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'uz';
  });

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.filter((id): id is string => typeof id === 'string');
        }
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [reviews, setReviews] = useState<GuestReview[]>(() => {
    try {
      const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed as GuestReview[];
        }
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_GUEST_REVIEWS;
  });

  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [prefilledNotes, setPrefilledNotes] = useState('');
  const tileRef = useRef<TileTransitionHandle>(null);
  const currentPageRef = useRef<PageId>(route.page);
  const langRef = useRef<Language>(lang);

  useEffect(() => {
    currentPageRef.current = route.page;
  }, [route.page]);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  // Sync URL hash changes (back/forward buttons or direct hash edits)
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Persist language & update <html lang>
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Persist favorites
  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // ignore
    }
  }, [favoriteIds]);

  // Persist guest reviews
  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  const navigateTo = useCallback(
    (
      page: PageId,
      menuGroup?: MenuSectionGroupId,
      origin?: { x?: number; y?: number },
    ) => {
      const nextGroup: MenuSectionGroupId =
        page === 'menu' ? (menuGroup ?? 'all') : 'all';
      const nextHash = buildHashRoute(page, nextGroup);

      const performSwap = () => {
        setRoute({ page, menuGroup: nextGroup });
        if (window.location.hash !== nextHash) {
          window.location.hash = nextHash;
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      };

      if (page === currentPageRef.current || !tileRef.current) {
        performSwap();
        return;
      }

      const activeBundle = TRANSLATIONS[langRef.current];
      const pageLabel = activeBundle.nav[page];
      void tileRef.current.run(performSwap, {
        x: origin?.x,
        y: origin?.y,
        label: pageLabel,
      });
    },
    [],
  );

  const handleMenuGroupChange = useCallback((group: MenuSectionGroupId) => {
    const nextHash = buildHashRoute('menu', group);
    setRoute({ page: 'menu', menuGroup: group });
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
  }, []);

  const handleToggleFavorite = useCallback((itemId: string) => {
    setFavoriteIds((prev) => toggleFavoriteId(prev, itemId));
  }, []);

  const handleRemoveFavorite = useCallback((itemId: string) => {
    setFavoriteIds((prev) => prev.filter((id) => id !== itemId));
  }, []);

  const handleClearFavorites = useCallback(() => {
    setFavoriteIds([]);
  }, []);

  const handleReserveWithNote = useCallback(
    (note: string) => {
      setPrefilledNotes(note);
      navigateTo('contacts');
    },
    [navigateTo],
  );

  const handleAddReview = useCallback((entry: GuestReview) => {
    setReviews((prev) => [entry, ...prev]);
  }, []);

  const t = TRANSLATIONS[lang];

  return (
    <div className="flex min-h-screen flex-col bg-[#0B192C] text-[#1A1A1A] selection:bg-[#9E1B24] selection:text-[#FFFFFF]">
      <Preloader />
      <TileTransition ref={tileRef} color="#0B192C" />

      <Navbar
        currentPage={route.page}
        activeMenuGroup={route.menuGroup}
        lang={lang}
        t={t}
        favoriteCount={favoriteIds.length}
        onNavigate={navigateTo}
        onLanguageChange={setLang}
        onOpenFavorites={() => setFavoritesOpen(true)}
      />

      <main className="flex-1" data-page={route.page}>
        {route.page === 'home' && (
          <HomePage
            lang={lang}
            t={t}
            favoriteIds={favoriteIds}
            reviews={reviews}
            onToggleFavorite={handleToggleFavorite}
            onNavigate={navigateTo}
          />
        )}

        {route.page === 'menu' && (
          <MenuPage
            lang={lang}
            t={t}
            activeGroup={route.menuGroup}
            favoriteIds={favoriteIds}
            onGroupChange={handleMenuGroupChange}
            onToggleFavorite={handleToggleFavorite}
            onOpenFavorites={() => setFavoritesOpen(true)}
          />
        )}

        {route.page === 'about' && (
          <AboutPage lang={lang} t={t} onNavigate={navigateTo} />
        )}

        {route.page === 'banquets' && (
          <BanquetsPage
            lang={lang}
            t={t}
            onRequestBanquet={handleReserveWithNote}
          />
        )}

        {route.page === 'gallery' && (
          <GalleryReviewsPage
            lang={lang}
            t={t}
            reviews={reviews}
            onAddReview={handleAddReview}
          />
        )}

        {route.page === 'contacts' && (
          <ContactsPage
            lang={lang}
            t={t}
            prefilledNotes={prefilledNotes}
          />
        )}
      </main>

      <Footer lang={lang} t={t} onNavigate={navigateTo} />

      <FavoritesDrawer
        open={favoritesOpen}
        lang={lang}
        t={t}
        favoriteIds={favoriteIds}
        onClose={() => setFavoritesOpen(false)}
        onRemoveFavorite={handleRemoveFavorite}
        onClearFavorites={handleClearFavorites}
        onExploreMenu={() => navigateTo('menu', 'all')}
        onReserveWithFavorites={handleReserveWithNote}
      />

      <CookieBanner t={t} />
    </div>
  );
}

export default App;
