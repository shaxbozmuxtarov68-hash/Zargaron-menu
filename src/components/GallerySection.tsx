import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { TranslationBundle } from '../data/translations';
import type { GalleryPerspective, GalleryPhoto, Language } from '../types/restaurant';
import { ScrollReveal } from './ScrollReveal';

interface GallerySectionProps {
  lang: Language;
  t: TranslationBundle;
  photos: GalleryPhoto[];
}

const PERSPECTIVES: GalleryPerspective[] = ['all', 'exterior', 'interior', 'guest_view'];

/**
 * Computes editorial Bento Collage grid span classes on desktop so every row forms
 * a balanced architectural collage with zero orphan gaps.
 */
function getBentoSpanClass(index: number, total: number, isAll: boolean): string {
  if (isAll && total >= 9) {
    const layoutMap: Record<number, string> = {
      0: 'sm:col-span-2 lg:col-span-7 lg:row-span-2',
      1: 'lg:col-span-5 lg:row-span-1',
      2: 'lg:col-span-5 lg:row-span-1',
      3: 'lg:col-span-4 lg:row-span-1',
      4: 'lg:col-span-4 lg:row-span-1',
      5: 'lg:col-span-4 lg:row-span-1',
      6: 'lg:col-span-5 lg:row-span-1',
      7: 'lg:col-span-3 lg:row-span-1',
      8: 'lg:col-span-4 lg:row-span-1',
    };
    return layoutMap[index] ?? 'lg:col-span-4 lg:row-span-1';
  }

  if (total === 1) {
    return 'sm:col-span-2 lg:col-span-12 lg:row-span-2';
  }
  if (total === 4) {
    if (index === 0) return 'sm:col-span-2 lg:col-span-7 lg:row-span-2';
    if (index === 1) return 'lg:col-span-5 lg:row-span-1';
    if (index === 2) return 'lg:col-span-5 lg:row-span-1';
    return 'sm:col-span-2 lg:col-span-12 lg:row-span-1';
  }
  return index === 0 ? 'sm:col-span-2 lg:col-span-6 lg:row-span-1' : 'lg:col-span-6 lg:row-span-1';
}

export function GallerySection({ lang, t, photos }: GallerySectionProps) {
  const [activePerspective, setActivePerspective] = useState<GalleryPerspective>('all');
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activePerspective === 'all') {
      return photos;
    }
    return photos.filter((photo) => photo.perspective === activePerspective);
  }, [photos, activePerspective]);

  const activeLightboxIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return filteredPhotos.findIndex((photo) => photo.id === lightboxId);
  }, [filteredPhotos, lightboxId]);

  const activeLightboxPhoto =
    activeLightboxIndex >= 0 ? filteredPhotos[activeLightboxIndex] : null;

  useEffect(() => {
    if (!activeLightboxPhoto) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxId(null);
      } else if (event.key === 'ArrowRight' && filteredPhotos.length > 1) {
        const nextIdx = (activeLightboxIndex + 1) % filteredPhotos.length;
        setLightboxId(filteredPhotos[nextIdx].id);
      } else if (event.key === 'ArrowLeft' && filteredPhotos.length > 1) {
        const prevIdx =
          (activeLightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
        setLightboxId(filteredPhotos[prevIdx].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLightboxPhoto, activeLightboxIndex, filteredPhotos]);

  const handleStep = (direction: -1 | 1) => {
    if (filteredPhotos.length <= 1 || activeLightboxIndex < 0) return;
    const nextIdx =
      (activeLightboxIndex + direction + filteredPhotos.length) % filteredPhotos.length;
    setLightboxId(filteredPhotos[nextIdx].id);
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2
                id="gallery-heading"
                className="font-display text-3xl font-semibold tracking-tight text-[#F7F3EB] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {t.gallery.sectionTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B6ABA0] sm:text-base">
                {t.gallery.sectionSubtitle}
              </p>
            </div>

            <span className="text-sm text-[#B6ABA0] tabular-nums shrink-0">
              {t.gallery.photosCount(filteredPhotos.length)}
            </span>
          </div>
        </ScrollReveal>

        {/* Perspective filter tabs */}
        <div
          role="tablist"
          aria-label={t.gallery.sectionTitle}
          className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-1"
        >
          {PERSPECTIVES.map((perspective) => {
            const isActive = activePerspective === perspective;
            return (
              <button
                key={perspective}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActivePerspective(perspective)}
                className={`min-h-[42px] cursor-pointer rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isActive
                    ? 'border border-[#D4AF37]/75 bg-[#8B1E24] font-semibold text-[#F7F3EB]'
                    : 'border border-[#D4AF37]/20 bg-[#141210] text-[#D8CFC4] hover:border-[#D4AF37]/55 hover:text-[#F7F3EB]'
                }`}
              >
                {t.gallery.perspectives[perspective]}
              </button>
            );
          })}
        </div>

        {/* Fine-Dining Bento Collage Gallery */}
        <div
          data-testid="gallery-grid"
          className="mt-8 grid auto-rows-[250px] grid-cols-1 gap-4 sm:auto-rows-[270px] sm:grid-cols-2 lg:grid-cols-12 lg:gap-5"
        >
          {filteredPhotos.map((photo, index) => {
            const title = photo.title[lang];
            const caption = photo.caption[lang];
            const perspectiveLabel = t.gallery.perspectives[photo.perspective];
            const spanClass = getBentoSpanClass(
              index,
              filteredPhotos.length,
              activePerspective === 'all',
            );

            return (
              <ScrollReveal
                key={photo.id}
                delayMs={(index % 3) * 60}
                className={`h-full ${spanClass}`}
              >
                <article className="group relative h-full w-full overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#141210] transition-colors duration-200 hover:border-[#D4AF37]/65">
                  <button
                    type="button"
                    onClick={() => setLightboxId(photo.id)}
                    aria-label={`${t.gallery.openPhoto}: ${title}`}
                    className="relative block h-full w-full cursor-pointer overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
                  >
                    <img
                      src={photo.src}
                      alt={title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    {/* Warm obsidian contrast scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/92 via-[#0A0908]/35 to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#0A0908]/75 text-[#E8D5B5] opacity-80 backdrop-blur-sm transition-all duration-200 group-hover:border-[#D4AF37] group-hover:bg-[#8B1E24] group-hover:text-[#F7F3EB] group-hover:opacity-100"
                    >
                      <Expand className="h-4 w-4" />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-xs font-medium tracking-[0.12em] text-[#D4AF37]">
                        {perspectiveLabel}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold leading-snug text-[#F7F3EB]">
                        {title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#E8D5B5]/80 sm:text-sm">
                        {caption}
                      </p>
                    </div>
                  </button>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Interactive Obsidian-Gold Lightbox Modal */}
      {activeLightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050404]/92 p-4 backdrop-blur-md"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setLightboxId(null);
            }
          }}
        >
          <div className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#D4AF37]/35 bg-[#141210] shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-[#D4AF37]/20 px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#D4AF37]">
                  {t.gallery.perspectives[activeLightboxPhoto.perspective]}
                </p>
                <h3
                  id="gallery-lightbox-title"
                  className="truncate font-display text-2xl font-semibold text-[#F7F3EB]"
                >
                  {activeLightboxPhoto.title[lang]}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label={t.gallery.closeLightbox}
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#B6ABA0] transition-colors hover:bg-[#1D1A17] hover:text-[#F7F3EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex max-h-[70vh] items-center justify-center bg-[#0A0908]">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.title[lang]}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-full object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label={t.gallery.prevPhoto}
                    className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#0A0908]/85 text-[#F7F3EB] transition-colors hover:border-[#D4AF37] hover:bg-[#8B1E24]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label={t.gallery.nextPhoto}
                    className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#0A0908]/85 text-[#F7F3EB] transition-colors hover:border-[#D4AF37] hover:bg-[#8B1E24]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 px-5 py-4 text-sm text-[#E8D5B5]/85">
              <p>{activeLightboxPhoto.caption[lang]}</p>
              <span className="shrink-0 text-xs text-[#D4AF37] tabular-nums">
                {activeLightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
