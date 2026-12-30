import { useEffect, useState } from 'react';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LocationFooter } from './components/LocationFooter';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { SectionNaqshDivider } from './components/OrientalOrnaments';
import { Preloader } from './components/Preloader';
import { QrMenuModal } from './components/QrMenuModal';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { SelectionDrawer } from './components/SelectionDrawer';
import { MENU_ITEMS } from './data/menuItems';
import { GALLERY_PHOTOS, INITIAL_GUEST_REVIEWS } from './data/restaurantInfo';
import { TRANSLATIONS } from './data/translations';
import type { GuestReview, Language, TableSelectionItem } from './types/restaurant';
import { buildSelectionNoteSummary, updateSelectionQuantity } from './utils/menuLogic';

const LANG_STORAGE_KEY = 'zargaron_lang';
const REVIEWS_STORAGE_KEY = 'zargaron_guest_reviews_v1';

function loadInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (
      saved === 'uz' ||
      saved === 'ru' ||
      saved === 'en' ||
      saved === 'es' ||
      saved === 'zh'
    ) {
      return saved;
    }
  } catch {
    // Ignore storage read errors in restricted iframes
  }
  return 'uz';
}

function loadInitialReviews(): GuestReview[] {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as GuestReview[];
      }
    }
  } catch {
    // Ignore storage parse/read errors
  }
  return INITIAL_GUEST_REVIEWS;
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadInitialLanguage);
  const [selection, setSelection] = useState<TableSelectionItem[]>([]);
  const [reviews, setReviews] = useState<GuestReview[]>(loadInitialReviews);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [selectionDrawerOpen, setSelectionDrawerOpen] = useState(false);
  const [selectionDrawerMode, setSelectionDrawerMode] = useState<'cart' | 'receipt'>('cart');
  const [prefilledNotes, setPrefilledNotes] = useState('');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage write errors
    }
  }, [reviews]);

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setSelection((prev) => updateSelectionQuantity(prev, itemId, delta));
  };

  const handleOpenSelection = (mode: 'cart' | 'receipt' = 'cart') => {
    setSelectionDrawerMode(mode);
    setSelectionDrawerOpen(true);
  };

  const handleAddReview = (newReview: GuestReview) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  const handleAttachToReservation = () => {
    const summary = buildSelectionNoteSummary(selection, MENU_ITEMS, lang);
    if (summary) {
      setPrefilledNotes(summary);
    }
    setSelectionDrawerOpen(false);
    const target = document.getElementById('reservation');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0A0908] text-[#F7F3EB]">
      <Preloader />

      <Navbar lang={lang} onLanguageChange={setLang} t={t} />

      <main>
        <HeroSection
          lang={lang}
          t={t}
          onOpenQr={() => setQrModalOpen(true)}
        />

        <SectionNaqshDivider />

        <MenuSection
          lang={lang}
          t={t}
          items={MENU_ITEMS}
          selection={selection}
          onUpdateQuantity={handleUpdateQuantity}
          onOpenSelection={handleOpenSelection}
          onOpenQr={() => setQrModalOpen(true)}
        />

        <SectionNaqshDivider />

        <GallerySection lang={lang} t={t} photos={GALLERY_PHOTOS} />

        <SectionNaqshDivider />

        <ReviewsSection
          lang={lang}
          t={t}
          reviews={reviews}
          onAddReview={handleAddReview}
        />

        <SectionNaqshDivider />

        <ReservationSection
          lang={lang}
          t={t}
          prefilledNotes={prefilledNotes}
        />

        <SectionNaqshDivider />

        <LocationFooter lang={lang} t={t} />
      </main>

      <QrMenuModal
        open={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        t={t}
      />

      <SelectionDrawer
        open={selectionDrawerOpen}
        initialMode={selectionDrawerMode}
        onClose={() => setSelectionDrawerOpen(false)}
        lang={lang}
        t={t}
        catalog={MENU_ITEMS}
        selection={selection}
        onUpdateQuantity={handleUpdateQuantity}
        onClear={() => setSelection([])}
        onAttachToReservation={handleAttachToReservation}
      />
    </div>
  );
}
