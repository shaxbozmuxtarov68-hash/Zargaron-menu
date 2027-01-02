import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { RESTAURANT_INFO } from '../../data/restaurantInfo';

export type TileTransitionHandle = {
  run: (
    swap: () => void | Promise<void>,
    options?: { x?: number; y?: number; label?: string },
  ) => Promise<void>;
};

type Props = {
  tiles?: number;
  color?: string;
  duration?: number;
  className?: string;
};

const SCENE = 'cubic-bezier(0.76, 0, 0.24, 1)';

export const TileTransition = React.forwardRef<TileTransitionHandle, Props>(
  ({ tiles = 10, color = '#0B192C', duration = 420, className = '' }, ref) => {
    const host = useRef<HTMLDivElement>(null);
    const overlayContent = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLParagraphElement>(null);
    const [grid, setGrid] = useState({ cols: tiles, rows: 7 });
    const busy = useRef(false);

    useEffect(() => {
      const fit = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const size = Math.max(w, h) / tiles;
        setGrid({
          cols: Math.max(4, Math.ceil(w / size)),
          rows: Math.max(4, Math.ceil(h / size)),
        });
      };
      fit();
      window.addEventListener('resize', fit);
      return () => window.removeEventListener('resize', fit);
    }, [tiles]);

    useImperativeHandle(
      ref,
      () => ({
        run: async (swap, options = {}) => {
          const el = host.current;
          const reduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

          if (!el || reduced) {
            await swap();
            return;
          }

          if (busy.current) {
            await swap();
            return;
          }

          busy.current = true;
          const nodes = [...el.querySelectorAll<HTMLElement>('[data-tile]')];

          try {
            const { cols, rows } = grid;
            const ox = options.x ?? window.innerWidth / 2;
            const oy = options.y ?? window.innerHeight / 2;
            const cw = window.innerWidth / cols;
            const ch = window.innerHeight / rows;
            const far = Math.max(
              ...[0, window.innerWidth].flatMap((x) =>
                [0, window.innerHeight].map((y) => Math.hypot(x - ox, y - oy)),
              ),
            );
            const delay = (i: number) => {
              const x = (i % cols) * cw + cw / 2;
              const y = Math.floor(i / cols) * ch + ch / 2;
              return (Math.hypot(x - ox, y - oy) / far) * duration * 0.72;
            };

            const play = (forward: boolean) =>
              Promise.all(
                nodes.map((n, i) =>
                  n
                    .animate(
                      forward
                        ? [
                            { transform: 'scale(0)', borderRadius: '50%' },
                            { transform: 'scale(1.08)', borderRadius: '0%' },
                          ]
                        : [
                            { transform: 'scale(1.08)', borderRadius: '0%' },
                            { transform: 'scale(0)', borderRadius: '50%' },
                          ],
                      {
                        duration,
                        delay: delay(i),
                        easing: SCENE,
                        fill: 'forwards',
                      },
                    )
                    .finished.catch(() => undefined),
                ),
              );

            el.style.visibility = 'visible';
            el.style.pointerEvents = 'auto';

            await play(true);
            await swap();

            if (overlayContent.current && labelRef.current && options.label) {
              labelRef.current.textContent = options.label;
              await overlayContent.current
                .animate(
                  [
                    { opacity: 0, transform: 'translateY(18px)' },
                    { opacity: 1, transform: 'translateY(0)', offset: 0.32 },
                    { opacity: 1, transform: 'translateY(0)', offset: 0.72 },
                    { opacity: 0, transform: 'translateY(-16px)' },
                  ],
                  { duration: 640, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
                )
                .finished.catch(() => undefined);
            }

            await play(false);
          } finally {
            nodes.forEach((n) => n.getAnimations().forEach((a) => a.cancel()));
            overlayContent.current
              ?.getAnimations()
              .forEach((a) => a.cancel());
            el.style.visibility = 'hidden';
            el.style.pointerEvents = '';
            busy.current = false;
          }
        },
      }),
      [grid, duration],
    );

    return (
      <div
        ref={host}
        data-testid="tile-transition"
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[100] grid ${className}`}
        style={{
          visibility: 'hidden',
          gridTemplateColumns: `repeat(${grid.cols}, 1fr)`,
          gridTemplateRows: `repeat(${grid.rows}, 1fr)`,
        }}
      >
        {Array.from({ length: grid.cols * grid.rows }, (_, i) => (
          <div
            key={i}
            data-tile
            className="scale-0"
            style={{ background: color }}
          />
        ))}
        <div
          ref={overlayContent}
          className="pointer-events-none absolute inset-0 m-auto flex h-fit flex-col items-center justify-center px-6 text-center opacity-0"
        >
          <img
            src={RESTAURANT_INFO.logos.main}
            alt=""
            className="mb-5 h-24 w-auto object-contain sm:h-32"
          />
          <p
            ref={labelRef}
            className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-medium leading-none tracking-[-0.02em] text-[#F7F4EE]"
          />
          <span className="mt-5 h-px w-28 bg-[#C5A880]" />
        </div>
      </div>
    );
  },
);
TileTransition.displayName = 'TileTransition';
