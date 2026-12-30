import { AlertCircle, CheckCircle2, Send, Star } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import type { TranslationBundle } from '../data/translations';
import type {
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
import { CornerNaqshFiligree } from './OrientalOrnaments';
import { ScrollReveal } from './ScrollReveal';

interface ReviewsSectionProps {
  lang: Language;
  t: TranslationBundle;
  reviews: GuestReview[];
  onAddReview: (review: GuestReview) => void;
}

const STARS = [1, 2, 3, 4, 5];

export function ReviewsSection({
  lang,
  t,
  reviews,
  onAddReview,
}: ReviewsSectionProps) {
  const [values, setValues] = useState<ReviewFormValues>({
    author: '',
    origin: '',
    rating: 5,
    comment: '',
  });
  const [errors, setErrors] = useState<ReviewValidationErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const averageRating = useMemo(() => calculateAverageRating(reviews), [reviews]);

  const errorText = {
    author:
      errors.author === 'required'
        ? t.reviews.errors.authorRequired
        : errors.author === 'too_short'
          ? t.reviews.errors.authorTooShort
          : undefined,
    rating:
      errors.rating === 'invalid_range' ? t.reviews.errors.ratingInvalid : undefined,
    comment:
      errors.comment === 'required'
        ? t.reviews.errors.commentRequired
        : errors.comment === 'too_short'
          ? t.reviews.errors.commentTooShort
          : undefined,
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateGuestReview(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setSubmittedNotice(false);
      return;
    }

    const entry = createGuestReviewEntry(values, lang);
    onAddReview(entry);
    setValues({
      author: '',
      origin: '',
      rating: 5,
      comment: '',
    });
    setSubmittedNotice(true);
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h2
                id="reviews-heading"
                className="font-display text-3xl font-semibold tracking-tight text-[#F7F3EB] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {t.reviews.sectionTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B6ABA0] sm:text-base">
                {t.reviews.sectionSubtitle}
              </p>
            </div>

            <div className="flex items-center gap-4 border-t border-[#D4AF37]/20 pt-4 sm:border-t-0 sm:pt-0 shrink-0">
              <div className="text-left sm:text-right">
                <p className="text-xs font-medium text-[#D4AF37]">{t.reviews.averageLabel}</p>
                <div className="mt-1 flex items-center gap-2">
                  <span
                    data-testid="reviews-average"
                    className="font-display text-3xl font-semibold text-[#F7F3EB] tabular-nums"
                  >
                    {averageRating.toFixed(1)}
                  </span>
                  <span aria-hidden="true" className="text-[#D4AF37]/45">·</span>
                  <span
                    data-testid="reviews-count"
                    className="text-sm text-[#B6ABA0] tabular-nums"
                  >
                    {t.reviews.reviewsCount(reviews.length)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Reviews list */}
          <div
            data-testid="reviews-list"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7"
          >
            {reviews.map((review, idx) => (
              <ScrollReveal key={review.id} delayMs={(idx % 2) * 70}>
                <article className="flex h-full flex-col justify-between rounded-xl border border-[#D4AF37]/20 bg-[#141210] p-6 transition-colors duration-200 hover:border-[#D4AF37]/45">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex items-center gap-1"
                        aria-label={t.reviews.starAria(review.rating)}
                      >
                        {STARS.map((star) => (
                          <Star
                            key={star}
                            aria-hidden="true"
                            className={`h-4 w-4 ${
                              star <= review.rating
                                ? 'fill-[#D4AF37] text-[#D4AF37]'
                                : 'text-[#3A342E]'
                            }`}
                          />
                        ))}
                      </div>
                      <time className="text-xs text-[#9E9388] tabular-nums">
                        {review.date}
                      </time>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#E8D5B5]/90">
                      {review.comment}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-[#D4AF37]/15 pt-4 text-xs">
                    <span className="font-semibold text-[#F7F3EB]">{review.author}</span>
                    <span aria-hidden="true" className="text-[#D4AF37]/45">·</span>
                    <span className="text-[#B6ABA0]">{review.origin}</span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {/* Interactive Leave a Review form */}
          <ScrollReveal delayMs={90} className="lg:col-span-5">
            <div className="relative rounded-xl border border-[#D4AF37]/30 bg-[#141210] p-6 sm:p-7">
              <CornerNaqshFiligree />
              <div className="relative z-10">
                <h3 className="font-display text-2xl font-semibold text-[#F7F3EB] sm:text-3xl">
                  {t.reviews.formTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B6ABA0]">
                  {t.reviews.formSubtitle}
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="review-author"
                      className="block text-sm font-medium text-[#E8D5B5]"
                    >
                      {t.reviews.authorLabel}
                    </label>
                    <input
                      id="review-author"
                      name="author"
                      type="text"
                      required
                      value={values.author}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, author: event.target.value }));
                        if (errors.author) setErrors((prev) => ({ ...prev, author: undefined }));
                        if (submittedNotice) setSubmittedNotice(false);
                      }}
                      placeholder={t.reviews.authorPlaceholder}
                      aria-invalid={Boolean(errorText.author)}
                      className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#D4AF37]/25 bg-[#0A0908] px-4 py-2.5 text-sm text-[#F7F3EB] placeholder:text-[#7E746A] focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                    />
                    {errorText.author && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F2A6A6]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errorText.author}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="review-origin"
                      className="block text-sm font-medium text-[#E8D5B5]"
                    >
                      {t.reviews.originLabel}
                    </label>
                    <input
                      id="review-origin"
                      name="origin"
                      type="text"
                      value={values.origin}
                      onChange={(event) =>
                        setValues((prev) => ({ ...prev, origin: event.target.value }))
                      }
                      placeholder={t.reviews.originPlaceholder}
                      className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#D4AF37]/25 bg-[#0A0908] px-4 py-2.5 text-sm text-[#F7F3EB] placeholder:text-[#7E746A] focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                    />
                  </div>

                  <div>
                    <span className="block text-sm font-medium text-[#E8D5B5]">
                      {t.reviews.ratingLabel}
                    </span>
                    <div
                      role="group"
                      aria-label={t.reviews.ratingLabel}
                      className="mt-2 flex items-center gap-2"
                    >
                      {STARS.map((star) => {
                        const active = star <= values.rating;
                        return (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setValues((prev) => ({ ...prev, rating: star }))}
                            aria-label={t.reviews.starAria(star)}
                            aria-pressed={values.rating === star}
                            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#D4AF37]/25 bg-[#0A0908] transition-colors hover:border-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                          >
                            <Star
                              aria-hidden="true"
                              className={`h-5 w-5 ${
                                active
                                  ? 'fill-[#D4AF37] text-[#D4AF37]'
                                  : 'text-[#4B433B]'
                              }`}
                            />
                          </button>
                        );
                      })}
                      <span className="ml-2 text-sm font-semibold text-[#E8D5B5] tabular-nums">
                        {values.rating} / 5
                      </span>
                    </div>
                    {errorText.rating && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F2A6A6]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errorText.rating}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="review-comment"
                      className="block text-sm font-medium text-[#E8D5B5]"
                    >
                      {t.reviews.commentLabel}
                    </label>
                    <textarea
                      id="review-comment"
                      name="comment"
                      rows={3}
                      required
                      value={values.comment}
                      onChange={(event) => {
                        setValues((prev) => ({ ...prev, comment: event.target.value }));
                        if (errors.comment) setErrors((prev) => ({ ...prev, comment: undefined }));
                        if (submittedNotice) setSubmittedNotice(false);
                      }}
                      placeholder={t.reviews.commentPlaceholder}
                      aria-invalid={Boolean(errorText.comment)}
                      className="mt-1.5 w-full rounded-lg border border-[#D4AF37]/25 bg-[#0A0908] px-4 py-3 text-sm text-[#F7F3EB] placeholder:text-[#7E746A] focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                    />
                    {errorText.comment && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F2A6A6]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errorText.comment}</span>
                      </p>
                    )}
                  </div>

                  {submittedNotice && (
                    <div
                      role="status"
                      data-testid="review-success"
                      className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#8B1E24]/30 px-4 py-3 text-sm text-[#F7F3EB]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                      <span>{t.reviews.successMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-gold-shimmer inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#0A0908] whitespace-nowrap transition-colors hover:bg-[#E8D5B5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D5B5]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.reviews.submitButton}</span>
                  </button>
                </form>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
