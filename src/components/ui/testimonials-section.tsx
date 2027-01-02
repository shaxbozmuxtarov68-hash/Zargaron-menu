import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export interface TestimonialAuthor {
  name: string;
  role: string;
}

export interface TestimonialItem {
  author: TestimonialAuthor;
  text: string;
  rating?: number;
}

export interface TestimonialsSectionProps {
  badge?: string;
  title: string;
  description: string;
  testimonials: TestimonialItem[];
  className?: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((n) => n[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function TestimonialsSection({
  badge = 'Mehmonlarimiz fikri',
  title,
  description,
  testimonials,
  className,
  actionLabel,
  actionHref = '#gallery',
  onActionClick,
}: TestimonialsSectionProps) {
  const trackItems =
    testimonials.length > 0 && testimonials.length < 4
      ? [...testimonials, ...testimonials]
      : testimonials;

  return (
    <section
      data-testid="testimonials-marquee-section"
      className={cn(
        'relative overflow-hidden border-t border-[#C5A880]/20 bg-[#0B192C] px-0 py-16 text-[#F7F4EE] sm:py-24',
        className,
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center sm:gap-12">
        <div className="flex flex-col items-center gap-3 px-4">
          <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#C5A880]">
            {badge}
          </span>
          <h2 className="max-w-[720px] font-display text-3xl font-normal leading-tight text-[#F7F4EE] sm:text-5xl">
            {title}
          </h2>
          <p className="max-w-[600px] text-sm text-[#F7F4EE]/72 sm:text-lg">
            {description}
          </p>
        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <div className="group flex w-full overflow-hidden p-2 [gap:1rem]">
            {[0, 1].map((track) => (
              <div
                key={track}
                aria-hidden={track === 1}
                className="animate-zargaron-marquee flex shrink-0 flex-row justify-around [gap:1rem]"
              >
                {trackItems.map((item, i) => (
                  <article
                    key={`${track}-${i}`}
                    className="flex w-[300px] shrink-0 flex-col justify-between rounded-2xl border border-[#C5A880]/20 bg-gradient-to-b from-[#102542]/92 to-[#102542]/50 p-5 text-start shadow-xl backdrop-blur-sm transition-colors duration-300 hover:border-[#C5A880]/55 sm:w-[340px] sm:p-6"
                  >
                    <div>
                      <div
                        className="mb-3 flex items-center gap-1 text-[#C5A880]"
                        aria-label={`${item.rating ?? 5} / 5`}
                      >
                        {Array.from({ length: item.rating ?? 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-3.5 w-3.5 fill-[#C5A880] text-[#C5A880]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <p className="text-sm leading-relaxed text-[#F7F4EE]/85">
                        “{item.text}”
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-[#C5A880]/15 pt-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A880]/40 bg-[#0B192C] font-display text-sm font-medium text-[#C5A880]">
                        {getInitials(item.author.name)}
                      </div>
                      <div className="flex flex-col">
                        <h3 className="text-sm font-semibold leading-tight text-[#F7F4EE]">
                          {item.author.name}
                        </h3>
                        <p className="text-xs text-[#F7F4EE]/60">
                          {item.author.role}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/5 bg-gradient-to-r from-[#0B192C] to-transparent sm:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/5 bg-gradient-to-l from-[#0B192C] to-transparent sm:block" />
        </div>

        {actionLabel && (
          <div className="px-4 pt-2">
            <a
              href={actionHref}
              onClick={onActionClick}
              className="inline-flex items-center gap-2 border-b border-[#C5A880] pb-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#C5A880] transition-colors hover:border-[#F7F4EE] hover:text-[#F7F4EE]"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
