import { Check, Copy, Printer, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import { CornerNaqshFiligree } from './OrientalOrnaments';

interface QrMenuModalProps {
  open: boolean;
  onClose: () => void;
  t: TranslationBundle;
}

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
      className="h-48 w-48 rounded-lg bg-[#F7F3EB] p-2"
      role="img"
      aria-label="Zargaron Restaurant QR Menu Code"
    >
      <rect x="0" y="0" width={size + 2} height={size + 2} fill="#F7F3EB" />
      {cells.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x + 1}
          y={cell.y + 1}
          width="1"
          height="1"
          fill="#0A0908"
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050404]/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-md rounded-xl border border-[#D4AF37]/40 bg-[#141210] p-6 shadow-2xl sm:p-8">
        <CornerNaqshFiligree />
        <button
          type="button"
          onClick={onClose}
          aria-label={t.qrModal.close}
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#B6ABA0] transition-colors hover:bg-[#1D1A17] hover:text-[#F7F3EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative z-10 text-center">
          <img
            src={RESTAURANT_INFO.logos.main}
            alt="Zargaron Restaurant official gold logo"
            referrerPolicy="no-referrer"
            className="mx-auto mb-3 h-20 w-auto object-contain drop-shadow-[0_4px_16px_rgba(212,175,55,0.3)]"
          />
          <h2 id="qr-modal-title" className="mt-1 font-display text-3xl font-semibold text-[#F7F3EB]">
            {t.qrModal.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B6ABA0]">
            {t.qrModal.subtitle}
          </p>

          <div className="mt-6 inline-flex flex-col items-center rounded-xl border border-[#D4AF37]/25 bg-[#0A0908] p-5">
            <ZargaronQrSvg />
            <p className="mt-3 text-xs text-[#B6ABA0]">{t.qrModal.scanHint}</p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleCopy}
              className="btn-gold-shimmer inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#0A0908] whitespace-nowrap transition-colors hover:bg-[#E8D5B5]"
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
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/35 bg-[#0A0908] px-4 py-2.5 text-sm font-medium text-[#E8D5B5] whitespace-nowrap transition-colors hover:border-[#D4AF37] hover:bg-[#1D1A17]"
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
