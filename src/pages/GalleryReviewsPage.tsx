import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Star,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { PageHeroBanner } from '../components/PageHeroBanner';
import {
  CardHandGallery,
  type FanCardItem,
} from '../components/ui/card-hand-gallery';
import { DiaTextReveal } from '../components/ui/dia-text-reveal';
import { SectionBgSlideshow } from '../components/ui/section-bg-slideshow';
import { Tabs, type TabItem } from '../components/ui/tabs';
import { BlurFadeText, TextReveal } from '../components/ui/text-motion';
import {
  FAN_GALLERY_CARDS,
  GALLERY_PHOTOS,
  PAGE_BANNER_SLIDES,
  SECTION_BG_SLIDES,
} from '../data/restaurantInfo';
import type { TranslationBundle } from '../data/translations';
import type {
  GalleryPerspective,
  GuestReview,
  Language,
  ReviewFormValues,
  ReviewValidationErrors,
} from '../types/restaurant';
import {
  calculateAverageRating,
  createGuestReviewEntry,
  validateGuestReview,
} from '../utils/reviewsLogic';

interface GalleryReviewsPageProps {
  lang: Language;
  t: TranslationBundle;
  reviews: GuestReview[];
  onAddReview: (review: GuestReview) => void;
}

const PERSPECTIVE_ORDER: readonly GalleryPerspective[] = [
  'all',
  'interior',
  'exterior',
  'dishes',
  'guest_view',
] as const;

export function GalleryReviewsPage({
  lang,
  t,
  reviews,
  onAddReview,
}: GalleryReviewsPageProps) {
  const g = t.galleryPage;

  const [perspective, setPerspective] = useState<GalleryPerspective>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [formValues, setFormValues] = useState<ReviewFormValues>({
    author: '',
    origin: '',
    rating: 5,
    comment: '',
  });
  const [formErrors, setFormErrors] = useState<ReviewValidationErrors>({});
  const [justSubmitted, setJustSubmitted] = useState(false);

  const fanCards: FanCardItem[] = useMemo(
    () =>
      FAN_GALLERY_CARDS.map((card) => ({
        id: card.id,
        src: card.src,
        title: card.title[lang],
        description: card.description[lang],
      })),
    [lang],
  );

  const filterTabs: TabItem[] = useMemo(
    () =>
      PERSPECTIVE_ORDER.map((key) => ({
        id: key,
        label: g.filters[key],
      })),
    [g.filters],
  );

  const visiblePhotos = useMemo(() => {
    if (perspective === 'all') {
      return GALLERY_PHOTOS;
    }
    return GALLERY_PHOTOS.filter((photo) => photo.perspective === perspective);
  }, [perspective]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const averageRating = calculateAverageRating(reviews);
  const activePhoto =
    lightboxIndex !== null && visiblePhotos[lightboxIndex]
      ? visiblePhotos[lightboxIndex]
      : null;

  const handleReviewSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setJustSubmitted(false);

    const validation = validateGuestReview(formValues);
    setFormErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    const newEntry = createGuestReviewEntry(formValues, lang);
    onAddReview(newEntry);
    setFormValues({
      author: '',
      origin: '',
      rating: 5,
      comment: '',
    });
    setFormErrors({});
    setJustSubmitted(true);
  };

  return (
    <div className="page-enter bg-[#F7F4EE] text-[#1A1A1A]">
      {/* Deep Navy Editorial Page Header with Auto-Cycling Gallery Photos */}
      <PageHeroBanner slides={PAGE_BANNER_SLIDES.gallery} lang={lang}>
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C5A880]">
          {g.kicker}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-normal leading-[1.08] text-[#F7F4EE] sm:text-6xl">
          <TextReveal>
            {g.titleLeading}{' '}
            <em className="font-display italic font-normal text-[#E5D3B3]">
              <DiaTextReveal
                text={g.titleItalic}
                textColor="#E5D3B3"
                duration={1.4}
                triggerOnView={false}
              />
            </em>
          </TextReveal>
        </h1>
        <BlurFadeText delay={0.1}>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#F7F4EE]/75 sm:text-base">
            {g.subtitle}
          </p>
        </BlurFadeText>
      </PageHeroBanner>

      {/* Interactive CardHandGallery Showcase with Auto-Cycling Deep Navy Photo Backdrop */}
      <section
        aria-label={g.fanKicker}
        data-testid="gallery-fan-section"
        className="relative overflow-hidden border-b border-[#C5A880]/20 bg-[#0B192C] py-14 text-[#F7F4EE] sm:py-20"
      >
        <SectionBgSlideshow
          slides={SECTION_BG_SLIDES.galleryFan}
          lang={lang}
          intervalMs={5500}
          scrimClassName="bg-gradient-to-b from-[#0B192C]/88 via-[#0B192C]/80 to-[#0B192C]/94"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#C5A880]/20 pb-6 sm:mb-12 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C5A880]">
                {g.fanKicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-normal text-[#F7F4EE] sm:text-4xl">
                {g.fanTitleLeading}{' '}
                <em className="font-display italic font-normal text-[#E5D3B3]">
                  {g.fanTitleItalic}
                </em>
              </h2>
            </div>
            <p className="text-xs tracking-[0.12em] uppercase text-[#F7F4EE]/65">
              {g.fanHint}
            </p>
          </div>

          <CardHandGallery
            cards={fanCards}
            defaultActiveId="yopiq-terrasa"
            cardWidth={224}
          />
        </div>
      </section>

      {/* Smooth Sliding Perspective Filter Bar (#FFFFFF) */}
      <section className="border-b border-[#E5DFD3] bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 pt-3.5 pb-1 sm:px-8">
          <Tabs
            tabs={filterTabs}
            activeTab={perspective}
            theme="light"
            ariaLabel={g.kicker}
            onTabChange={(id) => {
              setPerspective(id as GalleryPerspective);
              setLightboxIndex(null);
            }}
          />

          <p className="hidden shrink-0 pb-2 text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852] tabular-nums sm:block">
            {g.photosCount(visiblePhotos.length)}
          </p>
        </div>
      </section>

      {/* Editorial Photo Grid (#F7F4EE) */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div
          data-testid="gallery-grid"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visiblePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`${g.openPhoto}: ${photo.title[lang]}`}
              className="group flex cursor-pointer flex-col border border-[#E5DFD3] bg-[#FFFFFF] text-left transition-colors hover:border-[#C5A880]"
            >
              <div
                className={`relative aspect-[4/3] w-full overflow-hidden ${
                  photo.isDishCutout ? 'bg-[#F3EFE7] p-5' : 'bg-[#102542]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.title[lang]}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                    photo.isDishCutout ? 'object-contain' : 'object-cover'
                  }`}
                />
              </div>
              <div className="p-5">
                <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#8E7755]">
                  {g.filters[photo.perspective]}
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-normal text-[#1A1A1A]">
                  {photo.title[lang]}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5C5852]">
                  {photo.caption[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Guest Reviews + Interactive Review Form (#FFFFFF) */}
      <section className="border-t border-[#E5DFD3] bg-[#FFFFFF] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#E5DFD3] pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9E1B24]">
                {g.reviewsKicker}
              </p>
              <h2 className="mt-3 font-display text-3xl font-normal text-[#1A1A1A] sm:text-5xl">
                {g.reviewsTitleLeading}{' '}
                <em className="font-display italic font-normal text-[#5C5852]">
                  {g.reviewsTitleItalic}
                </em>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5852]">
                {g.reviewsSubtitle}
              </p>
            </div>

            <div className="flex items-center gap-4 border border-[#E5DFD3] bg-[#F7F4EE] px-5 py-3.5">
              <span className="font-display text-4xl font-normal text-[#1A1A1A] tabular-nums">
                {averageRating.toFixed(1)}
              </span>
              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="h-3.5 w-3.5 fill-[#C5A880] text-[#C5A880]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs text-[#5C5852] tabular-nums">
                  {g.reviewsCount(reviews.length)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Reviews List */}
            <div
              data-testid="reviews-list"
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7"
            >
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between border border-[#E5DFD3] bg-[#F7F4EE]/60 p-6"
                >
                  <div>
                    <div className="flex items-center gap-1" aria-label={`${review.rating} / 5`}>
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`h-3.5 w-3.5 ${
                            starIdx < review.rating
                              ? 'fill-[#C5A880] text-[#C5A880]'
                              : 'text-[#DCD6CA]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#3B3834]">
                      “{review.comment}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-baseline justify-between border-t border-[#E5DFD3] pt-3.5">
                    <div>
                      <p className="font-display text-xl font-medium text-[#1A1A1A]">
                        {review.author}
                      </p>
                      <p className="text-xs text-[#5C5852]">{review.origin}</p>
                    </div>
                    <time className="text-[11px] text-[#8E8980] tabular-nums">
                      {review.date}
                    </time>
                  </div>
                </article>
              ))}
            </div>

            {/* Leave a Review Form */}
            <div className="lg:col-span-5">
              <div className="border border-[#E5DFD3] bg-[#F7F4EE] p-6 sm:p-8">
                <h3 className="font-display text-3xl font-normal text-[#1A1A1A]">
                  {g.formTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C5852]">
                  {g.formSubtitle}
                </p>

                <form
                  onSubmit={handleReviewSubmit}
                  noValidate
                  data-testid="review-form"
                  className="mt-6 space-y-4"
                >
                  <div>
                    <label
                      htmlFor="review-author"
                      className="block text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852]"
                    >
                      {g.authorLabel}
                    </label>
                    <input
                      id="review-author"
                      type="text"
                      required
                      value={formValues.author}
                      onChange={(event) => {
                        setFormValues((prev) => ({
                          ...prev,
                          author: event.target.value,
                        }));
                        if (formErrors.author) {
                          setFormErrors((prev) => ({ ...prev, author: undefined }));
                        }
                      }}
                      placeholder={g.authorPlaceholder}
                      className="mt-1.5 h-11 w-full border border-[#E5DFD3] bg-[#FFFFFF] px-3.5 text-sm text-[#1A1A1A] placeholder:text-[#8E8980] focus:border-[#0B192C] focus:outline-none"
                    />
                    {formErrors.author && (
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#9E1B24]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {formErrors.author === 'required'
                            ? g.errors.authorRequired
                            : g.errors.authorTooShort}
                        </span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="review-origin"
                      className="block text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852]"
                    >
                      {g.originLabel}
                    </label>
                    <input
                      id="review-origin"
                      type="text"
                      value={formValues.origin}
                      onChange={(event) =>
                        setFormValues((prev) => ({
                          ...prev,
                          origin: event.target.value,
                        }))
                      }
                      placeholder={g.originPlaceholder}
                      className="mt-1.5 h-11 w-full border border-[#E5DFD3] bg-[#FFFFFF] px-3.5 text-sm text-[#1A1A1A] placeholder:text-[#8E8980] focus:border-[#0B192C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852]">
                      {g.ratingLabel}
                    </span>
                    <div className="mt-2 flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((starValue) => {
                        const filled = starValue <= formValues.rating;
                        return (
                          <button
                            key={starValue}
                            type="button"
                            onClick={() =>
                              setFormValues((prev) => ({ ...prev, rating: starValue }))
                            }
                            aria-label={g.starAria(starValue)}
                            aria-pressed={formValues.rating === starValue}
                            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#E5DFD3] bg-[#FFFFFF] transition-colors hover:border-[#C5A880]"
                          >
                            <Star
                              className={`h-4 w-4 ${
                                filled
                                  ? 'fill-[#C5A880] text-[#C5A880]'
                                  : 'text-[#D5CEC1]'
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="review-comment"
                      className="block text-xs font-medium tracking-[0.1em] uppercase text-[#5C5852]"
                    >
                      {g.commentLabel}
                    </label>
                    <textarea
                      id="review-comment"
                      rows={4}
                      required
                      value={formValues.comment}
                      onChange={(event) => {
                        setFormValues((prev) => ({
                          ...prev,
                          comment: event.target.value,
                        }));
                        if (formErrors.comment) {
                          setFormErrors((prev) => ({ ...prev, comment: undefined }));
                        }
                      }}
                      placeholder={g.commentPlaceholder}
                      className="mt-1.5 w-full border border-[#E5DFD3] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#8E8980] focus:border-[#0B192C] focus:outline-none"
                    />
                    {formErrors.comment && (
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#9E1B24]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {formErrors.comment === 'required'
                            ? g.errors.commentRequired
                            : g.errors.commentTooShort}
                        </span>
                      </p>
                    )}
                  </div>

                  {justSubmitted && (
                    <div
                      role="status"
                      data-testid="review-success"
                      className="flex items-center gap-2 border border-[#C5A880] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-medium text-[#1A1A1A]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#9E1B24]"
                        aria-hidden="true"
                      />
                      <span>{g.successMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center bg-[#0B192C] px-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#F7F4EE] transition-colors hover:bg-[#9E1B24]"
                  >
                    {g.submitButton}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Photo Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[lang]}
          data-testid="gallery-lightbox"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0B192C]/95 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label={g.closeLightbox}
            className="absolute top-5 right-5 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#C5A880]/25 bg-[#102542] text-[#F7F4EE] transition-colors hover:border-[#C5A880]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {visiblePhotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length,
                  )
                }
                aria-label={g.prevPhoto}
                className="absolute left-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#C5A880]/25 bg-[#102542]/90 text-[#F7F4EE] transition-colors hover:border-[#C5A880]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                }
                aria-label={g.nextPhoto}
                className="absolute right-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#C5A880]/25 bg-[#102542]/90 text-[#F7F4EE] transition-colors hover:border-[#C5A880]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col items-center">
            <div
              className={`flex max-h-[70vh] w-full items-center justify-center overflow-hidden ${
                activePhoto.isDishCutout ? 'bg-[#102542] p-8' : ''
              }`}
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.title[lang]}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="mt-5 flex w-full flex-col justify-between gap-2 border-t border-[#C5A880]/20 pt-4 text-[#F7F4EE] sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#C5A880]">
                  {g.filters[activePhoto.perspective]}
                </p>
                <h3 className="mt-1 font-display text-2xl font-normal">
                  {activePhoto.title[lang]}
                </h3>
                <p className="mt-1 text-xs text-[#F7F4EE]/72">
                  {activePhoto.caption[lang]}
                </p>
              </div>
              <p className="shrink-0 font-display text-lg text-[#F7F4EE]/72 tabular-nums">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(visiblePhotos.length).padStart(2, '0')}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
