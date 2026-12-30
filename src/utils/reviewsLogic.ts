import type {
  GuestReview,
  Language,
  ReviewFormValues,
  ReviewValidationErrors,
} from '../types/restaurant';

export function validateGuestReview(values: ReviewFormValues): ReviewValidationErrors {
  const errors: ReviewValidationErrors = {};
  const trimmedAuthor = values.author.trim();
  const trimmedComment = values.comment.trim();

  if (!trimmedAuthor) {
    errors.author = 'required';
  } else if (trimmedAuthor.length < 2) {
    errors.author = 'too_short';
  }

  if (!Number.isInteger(values.rating) || values.rating < 1 || values.rating > 5) {
    errors.rating = 'invalid_range';
  }

  if (!trimmedComment) {
    errors.comment = 'required';
  } else if (trimmedComment.length < 10) {
    errors.comment = 'too_short';
  }

  return errors;
}

export function calculateAverageRating(reviews: GuestReview[]): number {
  if (reviews.length === 0) {
    return 0;
  }
  const sum = reviews.reduce((acc, rev) => acc + Math.min(5, Math.max(1, rev.rating)), 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

export function createGuestReviewEntry(
  values: ReviewFormValues,
  lang: Language,
  now: Date = new Date(),
): GuestReview {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const safeOrigin = values.origin.trim();

  return {
    id: `rev-${now.getTime()}-${Math.random().toString(36).slice(2, 6)}`,
    author: values.author.trim().slice(0, 80),
    origin: safeOrigin ? safeOrigin.slice(0, 60) : 'Samarkand',
    rating: Math.min(5, Math.max(1, Math.round(values.rating))),
    comment: values.comment.trim().slice(0, 600),
    date: `${year}-${month}-${day}`,
    lang,
  };
}
