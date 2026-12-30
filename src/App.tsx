import { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { LocationFooter } from './components/LocationFooter';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { QrMenuModal } from './components/QrMenuModal';
import { ReservationSection } from './components/ReservationSection';
import { SelectionDrawer } from './components/SelectionDrawer';
import { MENU_ITEMS } from './data/menuItems';
import { TRANSLATIONS } from './data/translations';
import type { Language, TableSelectionItem } from './types/restaurant';
import { buildSelectionNoteSummary, updateSelectionQuantity } from './utils/menuLogic';

const LANG_STORAGE_KEY = 'zargaron_lang';

function loadInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'uz' || saved === 'ru' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage read errors in restricted iframes
  }
  return 'uz';
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadInitialLanguage);
  const [selection, setSelection] = useState<TableSelectionItem[]>([]);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [selectionDrawerOpen, setSelectionDrawerOpen] = useState(false);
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

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setSelection((prev) => updateSelectionQuantity(prev, itemId, delta));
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
    <div className="min-h-screen bg-[#071A15] text-[#F5F1E8]">
      <Navbar t={t} onOpenQr={() => setQrModalOpen(true)} />

      <main>
        <HeroSection
          lang={lang}
          onLanguageChange={setLang}
          t={t}
          onOpenQr={() => setQrModalOpen(true)}
        />

        <MenuSection
          lang={lang}
          t={t}
          items={MENU_ITEMS}
          selection={selection}
          onUpdateQuantity={handleUpdateQuantity}
          onOpenSelection={() => setSelectionDrawerOpen(true)}
          onOpenQr={() => setQrModalOpen(true)}
        />

        <ReservationSection
          lang={lang}
          t={t}
          prefilledNotes={prefilledNotes}
        />

        <LocationFooter lang={lang} t={t} />
      </main>

      <QrMenuModal
        open={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        t={t}
      />

      <SelectionDrawer
        open={selectionDrawerOpen}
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
