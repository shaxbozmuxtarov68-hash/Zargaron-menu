import { useState } from 'react';
import type { CulinaryArtworkKey } from '../types/restaurant';

interface DishVisualProps {
  image?: string;
  imagePosition?: string;
  alt: string;
  artworkKey: CulinaryArtworkKey;
  categoryLabel: string;
}

function CulinaryLinework({ artworkKey }: { artworkKey: CulinaryArtworkKey }) {
  switch (artworkKey) {
    case 'plov':
    case 'lagman':
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24 text-[#D4AF37]" fill="none" aria-hidden="true">
          <path d="M22 50C22 65 39 74 60 74C81 74 98 65 98 50H22Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M30 48C35 36 46 31 60 31C74 31 85 36 90 48" stroke="currentColor" strokeWidth="1.5" />
          <path d="M46 24C46 19 50 18 50 13M60 22C60 17 64 16 64 11M74 24C74 19 78 18 78 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
          <line x1="36" y1="78" x2="84" y2="78" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
        </svg>
      );
    case 'soup':
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24 text-[#D4AF37]" fill="none" aria-hidden="true">
          <path d="M24 46H96C95 63 80 73 60 73C40 73 25 63 24 46Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 46H100" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M45 36C45 30 49 28 49 22M60 34C60 28 64 26 64 20M75 36C75 30 79 28 79 22" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
          <line x1="38" y1="78" x2="82" y2="78" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
        </svg>
      );
    case 'manti':
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24 text-[#D4AF37]" fill="none" aria-hidden="true">
          <ellipse cx="60" cy="60" rx="38" ry="13" stroke="currentColor" strokeWidth="1.5" />
          <path d="M36 56C36 44 46 38 52 44C54 46 54 55 54 58" stroke="currentColor" strokeWidth="1.4" />
          <path d="M52 57C52 42 62 34 68 42C72 47 71 55 71 58" stroke="currentColor" strokeWidth="1.4" />
          <path d="M68 57C70 45 81 40 85 50C86 53 85 57 84 58" stroke="currentColor" strokeWidth="1.4" />
          <path d="M54 27C54 22 57 20 57 16M66 27C66 22 69 20 69 16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'steak':
    case 'banquet':
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24 text-[#D4AF37]" fill="none" aria-hidden="true">
          <circle cx="60" cy="48" r="28" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="60" cy="48" r="20" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />
          <path d="M46 46C51 39 68 38 74 46C77 52 67 58 56 57C47 56 43 51 46 46Z" stroke="currentColor" strokeWidth="1.5" />
          <line x1="20" y1="30" x2="20" y2="66" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
          <line x1="100" y1="30" x2="100" y2="66" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
        </svg>
      );
    case 'shashlik':
    case 'grill_veg':
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24 text-[#D4AF37]" fill="none" aria-hidden="true">
          <line x1="18" y1="62" x2="102" y2="28" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="33" y="45" width="14" height="10" rx="3" transform="rotate(-22 33 45)" stroke="currentColor" strokeWidth="1.5" />
          <rect x="53" y="37" width="14" height="10" rx="3" transform="rotate(-22 53 37)" stroke="currentColor" strokeWidth="1.5" />
          <rect x="73" y="29" width="14" height="10" rx="3" transform="rotate(-22 73 29)" stroke="currentColor" strokeWidth="1.5" />
          <path d="M26 72H94" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
        </svg>
      );
    case 'salad':
    case 'cold_snack':
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24 text-[#D4AF37]" fill="none" aria-hidden="true">
          <path d="M26 52C26 66 41 74 60 74C79 74 94 66 94 52H26Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M44 48C44 37 54 32 60 32C60 41 53 48 44 48Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M76 48C76 37 66 32 60 32C60 41 67 48 76 48Z" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="60" cy="44" r="4" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
        </svg>
      );
    case 'bread':
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24 text-[#D4AF37]" fill="none" aria-hidden="true">
          <circle cx="60" cy="46" r="26" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="46" r="13" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
          <circle cx="60" cy="46" r="4" fill="currentColor" opacity="0.55" />
          <path d="M60 20V26M60 66V72M34 46H40M80 46H86" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
        </svg>
      );
    case 'tea':
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24 text-[#D4AF37]" fill="none" aria-hidden="true">
          <path d="M40 36H76L72 68C71.5 71 68.5 73 65 73H51C47.5 73 44.5 71 44 68L40 36Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M76 42H83C87 42 89 45 88 49C87 54 83 57 74 58" stroke="currentColor" strokeWidth="1.4" />
          <path d="M48 36C48 29 53 25 58 25C63 25 68 29 68 36" stroke="currentColor" strokeWidth="1.4" />
          <path d="M58 25V20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24 text-[#D4AF37]" fill="none" aria-hidden="true">
          <path d="M60 22L86 45L60 68L34 45L60 22Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M60 32L75 45L60 58L45 45L60 32Z" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
          <line x1="26" y1="74" x2="94" y2="74" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
        </svg>
      );
  }
}

export function DishVisual({
  image,
  imagePosition = 'object-center',
  alt,
  artworkKey,
  categoryLabel,
}: DishVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    const isCutoutPlate = image.startsWith('/assets/menu/');

    if (isCutoutPlate) {
      return (
        <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_46%,#2A241E_0%,#151210_64%,#0A0908_100%)] p-3">
          {/* Fine-dining gold hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-lg border border-[#D4AF37]/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#D4AF37]/45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-[#D4AF37]/45"
          />
          <img
            src={image}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="relative z-10 h-full w-full object-contain drop-shadow-[0_16px_26px_rgba(0,0,0,0.82)] transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        </div>
      );
    }

    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0908]">
        <img
          src={image}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover ${imagePosition} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/75 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#281818_0%,#141210_64%,#0A0908_100%)] p-6"
      aria-label={alt}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-lg border border-[#D4AF37]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#D4AF37]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-[#D4AF37]/45"
      />
      <CulinaryLinework artworkKey={artworkKey} />
      <span className="mt-2 text-xs tracking-[0.16em] text-[#E8D5B5]/75">
        {categoryLabel}
      </span>
    </div>
  );
}
