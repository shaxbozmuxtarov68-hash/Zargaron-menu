interface MandalaBackdropProps {
  className?: string;
}

/**
 * Large, low-opacity rotating Samarkand Girih & petal mandala ornament.
 * Purely decorative (pointer-events-none, aria-hidden) using GPU transforms only.
 */
export function SamarkandMandalaBackdrop({ className = '' }: MandalaBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <div className="relative h-full w-full">
        <svg
          viewBox="0 0 320 320"
          fill="none"
          className="naqsh-spin-slow h-full w-full text-[#D4AF37]"
        >
          <circle cx="160" cy="160" r="152" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" opacity="0.55" />
          <circle cx="160" cy="160" r="136" stroke="currentColor" strokeWidth="0.9" opacity="0.4" />
          {Array.from({ length: 16 }).map((_, idx) => {
            const angle = idx * 22.5;
            return (
              <g key={idx} transform={`rotate(${angle} 160 160)`}>
                <path
                  d="M160 18 C168 38, 174 52, 160 72 C146 52, 152 38, 160 18 Z"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.65"
                />
                <circle cx="160" cy="12" r="2" fill="currentColor" opacity="0.7" />
              </g>
            );
          })}
        </svg>

        <svg
          viewBox="0 0 320 320"
          fill="none"
          className="naqsh-spin-reverse absolute inset-0 h-full w-full text-[#E8D5B5]"
        >
          <rect x="92" y="92" width="136" height="136" stroke="currentColor" strokeWidth="0.9" opacity="0.48" />
          <rect
            x="92"
            y="92"
            width="136"
            height="136"
            transform="rotate(45 160 160)"
            stroke="currentColor"
            strokeWidth="0.9"
            opacity="0.48"
          />
          <circle cx="160" cy="160" r="56" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 5" opacity="0.5" />
          {Array.from({ length: 8 }).map((_, idx) => (
            <path
              key={idx}
              transform={`rotate(${idx * 45} 160 160)`}
              d="M160 88 C166 105, 166 118, 160 132 C154 118, 154 105, 160 88 Z"
              stroke="currentColor"
              strokeWidth="0.9"
              opacity="0.55"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

/**
 * Animated Samarkand arabesque divider in metallic gold & burgundy jewel core.
 */
export function SectionNaqshDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-5 py-2 sm:px-8"
    >
      <div className="naqsh-shimmer-line relative h-px flex-1 overflow-hidden bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-[#D4AF37]/70" />
      <svg viewBox="0 0 64 24" className="h-5 w-14 shrink-0 text-[#D4AF37]/75" fill="none">
        <path
          d="M2 12 C14 12, 18 4, 30 4 C38 4, 42 9, 36 12 C32 14, 28 11, 30 8"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M2 12 C14 12, 18 20, 30 20 C38 20, 42 15, 36 12"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path d="M44 12 L62 12" stroke="currentColor" strokeWidth="1" opacity="0.65" />
      </svg>

      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center">
        <svg viewBox="0 0 40 40" className="naqsh-spin-medallion h-9 w-9 text-[#D4AF37]" fill="none">
          <rect x="9" y="9" width="22" height="22" stroke="currentColor" strokeWidth="1.1" />
          <rect
            x="9"
            y="9"
            width="22"
            height="22"
            transform="rotate(45 20 20)"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <circle cx="20" cy="20" r="4" fill="#8B1E24" stroke="#E8D5B5" strokeWidth="0.9" />
        </svg>
      </div>

      <svg viewBox="0 0 64 24" className="h-5 w-14 shrink-0 -scale-x-100 text-[#D4AF37]/75" fill="none">
        <path
          d="M2 12 C14 12, 18 4, 30 4 C38 4, 42 9, 36 12 C32 14, 28 11, 30 8"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M2 12 C14 12, 18 20, 30 20 C38 20, 42 15, 36 12"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path d="M44 12 L62 12" stroke="currentColor" strokeWidth="1" opacity="0.65" />
      </svg>
      <div className="naqsh-shimmer-line relative h-px flex-1 overflow-hidden bg-gradient-to-l from-transparent via-[#D4AF37]/30 to-[#D4AF37]/70" />
    </div>
  );
}

/**
 * Subtle metallic gold Samarkand corner filigree accents for featured fine-dining cards.
 */
export function CornerNaqshFiligree() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      {[
        'top-2 left-2',
        'top-2 right-2 -scale-x-100',
        'bottom-2 left-2 -scale-y-100',
        'bottom-2 right-2 -scale-x-100 -scale-y-100',
      ].map((pos) => (
        <svg
          key={pos}
          viewBox="0 0 40 40"
          fill="none"
          className={`naqsh-breathe absolute h-7 w-7 text-[#D4AF37] ${pos}`}
        >
          <path
            d="M3 28 V8 C3 5, 5 3, 8 3 H28"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M8 20 C8 12, 12 8, 20 8"
            stroke="currentColor"
            strokeWidth="0.95"
            opacity="0.7"
          />
          <circle cx="8.5" cy="8.5" r="1.8" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}
