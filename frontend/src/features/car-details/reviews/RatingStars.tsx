import { Star } from "lucide-react";
import { formatRating } from "./formatReview";
import { MAX_RATING } from "./reviewSchema";

const stars = Array.from({ length: MAX_RATING }, (_, index) => index + 1);

/** The rating pill from the review list: a star and the score, e.g. ★ 4.7. */
export function RatingBadge({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-lg bg-brand/10 px-2 py-1 text-sm font-semibold text-brand">
      <Star aria-hidden="true" className="size-3.5 fill-current" />
      {formatRating(rating)}
      <span className="sr-only"> out of {MAX_RATING}</span>
    </span>
  );
}

/** A row of five stars, filled up to the rating rounded to the nearest whole star. For display only. */
export function StarRow({ rating, className = "size-4" }: { rating: number; className?: string }) {
  const filled = Math.round(rating);
  return (
    <span aria-hidden="true" className="flex items-center gap-0.5">
      {stars.map((star) => (
        <Star
          key={star}
          className={`${className} ${star <= filled ? "fill-accent text-accent" : "fill-black/10 text-black/10"}`}
        />
      ))}
    </span>
  );
}
