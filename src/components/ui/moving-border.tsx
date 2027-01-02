import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export interface MovingBorderButtonProps {
  borderRadius?: string;
  children: React.ReactNode;
  as?: React.ElementType;
  containerClassName?: string;
  borderClassName?: string;
  duration?: number;
  className?: string;
  variant?: 'navy' | 'gold';
  [key: string]: unknown;
}

export function MovingBorderButton({
  borderRadius = '4px',
  children,
  as: Component = 'button',
  containerClassName,
  borderClassName,
  duration = 3200,
  className,
  variant = 'navy',
  ...otherProps
}: MovingBorderButtonProps) {
  const isGold = variant === 'gold';
  const resolvedProps: Record<string, unknown> = { ...otherProps };
  if (Component === 'button' && resolvedProps.type === undefined) {
    resolvedProps.type = 'button';
  }

  const hasCustomDisplay =
    typeof containerClassName === 'string' &&
    /\b(hidden|flex|block|grid|inline-block)\b/.test(containerClassName);

  return (
    <Component
      className={cn(
        'relative cursor-pointer overflow-hidden bg-transparent p-[1.5px] transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A880] focus-visible:ring-offset-1 focus-visible:ring-offset-[#0B192C]',
        !hasCustomDisplay && 'inline-flex',
        containerClassName,
      )}
      style={{ borderRadius }}
      {...resolvedProps}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ borderRadius: `calc(${borderRadius} * 0.96)` }}
        aria-hidden="true"
      >
        <MovingBorder duration={duration} rx="12%" ry="12%">
          <div
            className={cn('h-16 w-16 opacity-95', borderClassName)}
            style={{
              background: isGold
                ? 'radial-gradient(#FFFFFF 30%, #F7F4EE 52%, transparent 72%)'
                : 'radial-gradient(#E8D5B5 26%, #C5A880 54%, transparent 74%)',
            }}
          />
        </MovingBorder>
      </div>

      <div
        className={cn(
          'relative flex items-center justify-center antialiased transition-colors duration-200',
          isGold
            ? 'border border-[#E8D5B5]/45 bg-[#C5A880] text-[#0B192C] hover:bg-[#d4ba94]'
            : 'border border-[#C5A880]/30 bg-[#102542]/95 text-[#F7F4EE] backdrop-blur-md hover:border-[#C5A880]/70 hover:bg-[#163055]',
          className,
        )}
        style={{ borderRadius: `calc(${borderRadius} * 0.92)` }}
      >
        {children}
      </div>
    </Component>
  );
}

export interface MovingBorderProps {
  children: React.ReactNode;
  duration?: number;
  rx?: string;
  ry?: string;
  [key: string]: unknown;
}

export function MovingBorder({
  children,
  duration = 3200,
  rx,
  ry,
  ...otherProps
}: MovingBorderProps) {
  const pathRef = useRef<SVGRectElement | null>(null);
  const progress = useMotionValue<number>(0);
  const prefersReducedMotion = useReducedMotion();

  useAnimationFrame((time) => {
    if (prefersReducedMotion) return;
    const node = pathRef.current;
    if (!node) return;
    try {
      const length = node.getTotalLength();
      if (length > 0) {
        const pxPerMillisecond = length / duration;
        progress.set((time * pxPerMillisecond) % length);
      }
    } catch {
      // Ignore transient SVG layout errors when hidden
    }
  });

  const x = useTransform(progress, (val) => {
    const node = pathRef.current;
    if (!node) return 0;
    try {
      return node.getTotalLength() > 0 ? node.getPointAtLength(val).x : 0;
    } catch {
      return 0;
    }
  });

  const y = useTransform(progress, (val) => {
    const node = pathRef.current;
    if (!node) return 0;
    try {
      return node.getTotalLength() > 0 ? node.getPointAtLength(val).y : 0;
    } catch {
      return 0;
    }
  });

  const transform = useMotionTemplate`translateX(${x}px) translateY(${y}px) translateX(-50%) translateY(-50%)`;

  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="absolute h-full w-full"
        width="100%"
        height="100%"
        {...otherProps}
      >
        <rect
          fill="none"
          width="100%"
          height="100%"
          rx={rx}
          ry={ry}
          ref={pathRef}
        />
      </svg>
      {!prefersReducedMotion && (
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            display: 'inline-block',
            transform,
          }}
        >
          {children}
        </motion.div>
      )}
    </>
  );
}
