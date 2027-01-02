import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { TranslationBundle } from '../data/translations';

const COOKIE_STORAGE_KEY = 'zargaron_cookie_consent_v1';

interface CookieBannerProps {
  t: TranslationBundle;
}

export function CookieBanner({ t }: CookieBannerProps) {
  const [accepted, setAccepted] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(COOKIE_STORAGE_KEY) === 'accepted';
    } catch {
      return false;
    }
  });
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [modalOpen]);

  const handleAccept = () => {
    setAccepted(true);
    setModalOpen(false);
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  if (accepted) {
    return null;
  }

  return (
    <>
      <div
        role="region"
        aria-label={t.cookie.agreementLink}
        data-testid="cookie-banner"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5DFD3] bg-[#FFFFFF] shadow-[0_-4px_24px_rgba(0,0,0,0.08)]"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 sm:py-3.5">
          <p className="text-xs leading-relaxed text-[#4A4640] sm:text-[13px]">
            {t.cookie.message}{' '}
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="cursor-pointer font-medium text-[#1A1A1A] underline underline-offset-4 transition-colors hover:text-[#9E1B24]"
            >
              {t.cookie.agreementLink}
            </button>
          </p>
          <button
            type="button"
            onClick={handleAccept}
            data-testid="cookie-accept-btn"
            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center bg-[#E2DDD3] px-6 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1A1A1A] transition-colors hover:bg-[#D5CEC1] sm:h-10"
          >
            {t.cookie.acceptButton}
          </button>
        </div>
      </div>

      {/* Clean User Agreement Policy Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
        >
          <div
            onClick={() => setModalOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-[#0B192C]/72"
          />
          <div className="relative z-10 w-full max-w-lg border border-[#E5DFD3] bg-[#FFFFFF] p-7 text-[#1A1A1A] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DFD3] pb-4">
              <h3
                id="cookie-modal-title"
                className="font-display text-2xl font-medium text-[#1A1A1A]"
              >
                {t.cookie.modalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label={t.cookie.modalClose}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[#E5DFD3] text-[#1A1A1A] hover:border-[#1A1A1A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#5C5852]">
              {t.cookie.modalBody}
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="h-10 cursor-pointer border border-[#E5DFD3] px-5 text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852] transition-colors hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
              >
                {t.cookie.modalClose}
              </button>
              <button
                type="button"
                onClick={handleAccept}
                className="h-10 cursor-pointer bg-[#0B192C] px-6 text-xs font-semibold tracking-[0.12em] uppercase text-[#F5F2EB] transition-colors hover:bg-[#9E1B24]"
              >
                {t.cookie.acceptButton}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
