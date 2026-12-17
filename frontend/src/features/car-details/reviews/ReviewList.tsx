"use client";

import { useEffect, useRef, useState } from "react";
import { formatReviewDate, getAvatarColor, getInitials } from "./formatReview";
import { RatingBadge } from "./RatingStars";
import type { ReviewWithReviewer } from "./reviewSchema";

/*
 * One markup for every width. From lg it is a table (Date · Customer · Review · Rating);
 * below lg each row becomes a card: name and rating on top, the date under the name,
 * then the comment. Grid areas reorder the same cells, so screen readers always hear
 * date, customer, review and rating in that order.
 */
const rowGrid =
  "grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-2 [grid-template-areas:'customer_rating'_'date_date'_'review_review'] lg:grid-cols-[150px_190px_minmax(0,1fr)_72px] lg:items-center lg:gap-x-6 lg:gap-y-0 lg:[grid-template-areas:'date_customer_review_rating'] xl:grid-cols-[170px_210px_minmax(0,1fr)_80px]";

function ReviewRow({ review }: { review: ReviewWithReviewer }) {
  const [isExpanded, setIsExpanded] = useState(false);
  // Whether the clamped comment hides text. Measured, and re-measured when the width changes,
  // so "Show more" appears only when something is actually cut off.
  const [isClamped, setIsClamped] = useState(false);
  const commentRef = useRef<HTMLParagraphElement>(null);
  const commentId = `review-${review.id}-comment`;

  useEffect(() => {
    const comment = commentRef.current;
    if (!comment || isExpanded) return;
    // The observer also fires once right away, which gives the first measurement.
    const observer = new ResizeObserver(() => {
      setIsClamped(comment.scrollHeight > comment.clientHeight + 1);
    });
    observer.observe(comment);
    return () => observer.disconnect();
  }, [isExpanded]);

  return (
    <li className={`${rowGrid} px-4 py-4 sm:px-5 lg:px-6 lg:py-5`}>
      <p className="text-xs text-black/60 [grid-area:date] max-lg:pl-12 lg:text-sm lg:text-black/70">
        <span className="sr-only">Reviewed on </span>
        <time dateTime={review.createdAt}>{formatReviewDate(review.createdAt)}</time>
      </p>

      <p className="flex min-w-0 items-center gap-3 [grid-area:customer]">
        <span
          aria-hidden="true"
          className={`flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${getAvatarColor(review.reviewerId)}`}
        >
          {getInitials(review.reviewerName)}
        </span>
        <span className="truncate text-sm font-medium lg:text-[15px]">{review.reviewerName}</span>
      </p>

      <div className="min-w-0 [grid-area:review]">
        <p
          ref={commentRef}
          id={commentId}
          className={`text-sm leading-relaxed break-words text-black/70 ${
            isExpanded ? "" : "line-clamp-3 lg:line-clamp-2"
          }`}
        >
          {review.comment}
        </p>
        {(isClamped || isExpanded) && (
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls={commentId}
            onClick={() => setIsExpanded((wasExpanded) => !wasExpanded)}
            className="mt-1 text-sm font-semibold text-brand hover:underline"
          >
            {isExpanded ? "Show less" : "Show more"}
          </button>
        )}
      </div>

      <div className="self-start [grid-area:rating] lg:self-center lg:justify-self-end">
        <RatingBadge rating={review.rating} />
      </div>
    </li>
  );
}

type ReviewListProps = {
  reviews: readonly ReviewWithReviewer[];
  pageSize: number;
};

/** The reviews table, showing `pageSize` more rows each time "Show more reviews" is pressed. */
export function ReviewList({ reviews, pageSize }: ReviewListProps) {
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const visibleReviews = reviews.slice(0, visibleCount);
  const remaining = reviews.length - visibleReviews.length;

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-black/10">
        <div
          aria-hidden="true"
          className={`${rowGrid} hidden border-b border-black/10 bg-surface px-6 py-3.5 text-sm font-medium text-black/70 lg:grid`}
        >
          <span className="[grid-area:date]">Date</span>
          <span className="[grid-area:customer]">Customer</span>
          <span className="[grid-area:review]">Review</span>
          <span className="justify-self-end [grid-area:rating]">Rating</span>
        </div>
        <ul className="divide-y divide-black/10">
          {visibleReviews.map((review) => (
            <ReviewRow key={review.id} review={review} />
          ))}
        </ul>
      </div>

      {remaining > 0 && (
        <button
          type="button"
          onClick={() => setVisibleCount((count) => count + pageSize)}
          className="mx-auto flex h-10 items-center justify-center rounded-xl px-5 font-inter text-sm font-semibold text-brand ring-1 ring-brand ring-inset hover:bg-brand/5"
        >
          Show more reviews ({remaining} left)
        </button>
      )}
    </div>
  );
}
