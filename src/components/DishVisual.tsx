import { useState } from 'react';
import type { CulinaryArtworkKey } from '../types/restaurant';

interface DishVisualProps {
  image?: string;
  imagePosition?: string;
  alt: string;
  artworkKey: CulinaryArtworkKey;
  categoryLabel: string;
  theme?: 'light' | 'dark';
}

function CulinaryLinework({
  artworkKey,
  strokeClass,
}: {
  artworkKey: CulinaryArtworkKey;
  strokeClass: string;
}) {
  switch (artworkKey) {
    case 'plov':
    case 'lagman':
      return (
        <svg viewBox="0 0 120 90" className={`h-16 w-20 ${strokeClass}`} fill="none" aria-hidden="true">
          <path d="M22 50C22 65 39 74 60 74C81 74 98 65 98 50H22Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M30 48C35 36 46 31 60 31C74 31 85 36 90 48" stroke="currentColor" strokeWidth="1.4" />
          <path d="M46 24C46 19 50 18 50 13M60 22C60 17 64 16 64 11M74 24C74 19 78 18 78 13" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.65" />
          <line x1="36" y1="78" x2="84" y2="78" stroke="currentColor" strokeWidth="1.1" opacity="0.5" />
        </svg>
      );
    case 'soup':
      return (
        <svg viewBox="0 0 120 90" className={`h-16 w-20 ${strokeClass}`} fill="none" aria-hidden="true">
          <path d="M24 46H96C95 63 80 73 60 73C40 73 25 63 24 46Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M20 46H100" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M45 36C45 30 49 28 49 22M60 34C60 28 64 26 64 20M75 36C75 30 79 28 79 22" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'steak':
    case 'banquet':
      return (
        <svg viewBox="0 0 120 90" className={`h-16 w-20 ${strokeClass}`} fill="none" aria-hidden="true">
          <circle cx="60" cy="48" r="27" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="60" cy="48" r="19" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
          <path d="M46 46C51 39 68 38 74 46C77 52 67 58 56 57C47 56 43 51 46 46Z" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'shashlik':
    case 'grill_veg':
      return (
        <svg viewBox="0 0 120 90" className={`h-16 w-20 ${strokeClass}`} fill="none" aria-hidden="true">
          <line x1="18" y1="62" x2="102" y2="28" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <rect x="33" y="45" width="14" height="10" rx="2" transform="rotate(-22 33 45)" stroke="currentColor" strokeWidth="1.4" />
          <rect x="53" y="37" width="14" height="10" rx="2" transform="rotate(-22 53 37)" stroke="currentColor" strokeWidth="1.4" />
          <rect x="73" y="29" width="14" height="10" rx="2" transform="rotate(-22 73 29)" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      );
    case 'salad':
    case 'cold_snack':
      return (
        <svg viewBox="0 0 120 90" className={`h-16 w-20 ${strokeClass}`} fill="none" aria-hidden="true">
          <path d="M26 52C26 66 41 74 60 74C79 74 94 66 94 52H26Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M44 48C44 37 54 32 60 32C60 41 53 48 44 48Z" stroke="currentColor" strokeWidth="1.3" />
          <path d="M76 48C76 37 66 32 60 32C60 41 67 48 76 48Z" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case 'bread':
      return (
        <svg viewBox="0 0 120 90" className={`h-16 w-20 ${strokeClass}`} fill="none" aria-hidden="true">
          <circle cx="60" cy="46" r="25" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="60" cy="46" r="12" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
          <circle cx="60" cy="46" r="3.5" fill="currentColor" opacity="0.5" />
        </svg>
      );
    case 'tea':
      return (
        <svg viewBox="0 0 120 90" className={`h-16 w-20 ${strokeClass}`} fill="none" aria-hidden="true">
          <path d="M40 36H76L72 68C71.5 71 68.5 73 65 73H51C47.5 73 44.5 71 44 68L40 36Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M76 42H83C87 42 89 45 88 49C87 54 83 57 74 58" stroke="currentColor" strokeWidth="1.3" />
          <path d="M48 36C48 29 53 25 58 25C63 25 68 29 68 36" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 90" className={`h-16 w-20 ${strokeClass}`} fill="none" aria-hidden="true">
          <path d="M60 22L86 45L60 68L34 45L60 22Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="M60 32L75 45L60 58L45 45L60 32Z" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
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
  theme = 'light',
}: DishVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isLight = theme === 'light';

  if (image && !imgFailed) {
    const isCutoutPlate = image.startsWith('/assets/menu/');

    if (isCutoutPlate) {
      return (
        <div
          className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden p-4 ${
            isLight
              ? 'bg-[radial-gradient(circle_at_50%_55%,#FFFFFF_0%,#F3EFE7_72%,#EAE4D8_100%)]'
              : 'bg-[radial-gradient(circle_at_50%_52%,#19355D_0%,#102542_70%,#0B192C_100%)]'
          }`}
        >
          <img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="relative z-10 h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>
      );
    }

    return (
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden ${
          isLight ? 'bg-[#F3EFE7]' : 'bg-[#102542]'
        }`}
      >
        <img
          src={image}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full object-cover ${imagePosition} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden p-6 ${
        isLight
          ? 'bg-[#F3EFE7] text-[#8E7755]'
          : 'bg-[#102542] text-[#C5A880]'
      }`}
      aria-label={alt}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-3 border ${
          isLight ? 'border-[#E5DFD3]' : 'border-[#1E3352]'
        }`}
      />
      <CulinaryLinework
        artworkKey={artworkKey}
        strokeClass={isLight ? 'text-[#9B815D]' : 'text-[#C5A880]'}
      />
      <span
        className={`mt-2 text-[11px] font-medium tracking-[0.16em] uppercase ${
          isLight ? 'text-[#5C5852]' : 'text-[#B6C2D4]'
        }`}
      >
        {categoryLabel}
      </span>
    </div>
  );
}
