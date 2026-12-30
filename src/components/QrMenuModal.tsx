import { Check, Copy, Printer, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';

interface QrMenuModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationBundle;
}

/**
 * Deterministic 21x21 QR-style matrix visual for table tent preview / printing.
 */
function ZargaronQrSvg() {
  const size = 21;
  const cells: { x: number; y: number }[] = [];

  const isFinder = (r: number, c: number) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= size - 7;
    const inBottomLeft = r >= size - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (isFinder(r, c)) {
        const lr = r < 7 ? r : r - (size - 7);
        const lc = c < 7 ? c : c - (size - 7);
        const isBorder = lr === 0 || lr === 6 || lc === 0 || lc === 6;
        const isCenter = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
        if (isBorder || isCenter) {
          cells.push({ x: c, y: r });
        }
      } else {
        // Deterministic pattern seeded for Zargaron Samarkand
        const hash = (r * 31 + c * 17 + (r ^ c) * 7) % 11;
        if (hash === 0 || hash === 2 || hash === 5 || hash === 7 || hash === 9) {
          cells.push({ x: c, y: r });
        }
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${size + 2} ${size + 2}`}
      className="h-48 w-48 rounded-lg bg-[#F5F1E8] p-2"
      role="img"
      aria-label="Zargaron Restaurant QR Menu Code"
    >
      <rect x="0" y="0" width={size + 2} height={size + 2} fill="#F5F1E8" />
      {cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x + 1}
          y={cell.y + 1}
          width="1"
          height="1"
          fill="#071A15"
        />
      ))}
    </svg>
  );
}

export function QrMenuModal({ open, onClose, t }: QrMenuModalProps) {
  const [copied, setCopied] = useState(false);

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

  const menuUrl =
    typeof window !== 'undefined' ? `${window.location.origin}/#menu` : 'https://zargaron.uz/#menu';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(menuUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030D0A]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-md rounded-xl border border-[#D4AF37]/30 bg-[#0D261F] p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label={t.qrModal.close}
          className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#B6C5BD] transition-colors hover:bg-[#13332A] hover:text-[#F5F1E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.14em] text-[#D4AF37]">
            {RESTAURANT_INFO.name}
          </p>
          <h2 id="qr-modal-title" className="mt-1 font-display text-3xl font-semibold text-[#F5F1E8]">
            {t.qrModal.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B6C5BD]">
            {t.qrModal.subtitle}
          </p>

          <div className="mt-6 inline-flex flex-col items-center rounded-xl border border-[#D4AF37]/25 bg-[#071A15] p-5">
            <ZargaronQrSvg />
            <p className="mt-3 text-xs text-[#B6C5BD]">{t.qrModal.scanHint}</p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#071A15] whitespace-nowrap transition-colors hover:bg-[#E5C86B]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>{t.qrModal.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{t.qrModal.copyLink}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#071A15] px-4 py-2.5 text-sm font-medium text-[#F5F1E8] whitespace-nowrap transition-colors hover:border-[#D4AF37] hover:bg-[#13332A]"
            >
              <Printer className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>{t.qrModal.printCard}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
