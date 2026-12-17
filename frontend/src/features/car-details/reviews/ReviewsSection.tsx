"use client";

import { MessageSquareText } from "lucide-react";
import { useState } from "react";
import { Container } from "@/shared/ui/Container";
import { formatRating } from "./formatReview";
import { StarRow } from "./RatingStars";
import { ReviewForm } from "./ReviewForm";
import { ReviewList } from "./ReviewList";
import type { ReviewFormRequest, ReviewWithReviewer } from "./reviewSchema";

const PAGE_SIZE = 5;

type ReviewsSectionProps = {
  carId: string;
  carName: string;
  initialReviews: readonly ReviewWithReviewer[];
};

/** The car's reviews with their average rating, and a form to add one. */
export function ReviewsSection({ carId, carName, initialReviews }: ReviewsSectionProps) {
  const [reviews, setReviews] = useState(initialReviews);
  const [statusMessage, setStatusMessage] = useState("");

  const average = reviews.length > 0 ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;

  async function addReview({ rating, name, comment }: ReviewFormRequest) {
    // No reviews API or accounts exist yet, so the review is kept on this page only.
    // Once they do: send { carId, rating, comment }, take the reviewer from the session,
    // and add the saved review the API returns.
    const now = new Date().toISOString();
    const review: ReviewWithReviewer = {
      id: crypto.randomUUID(),
      reviewerId: `guest-${crypto.randomUUID()}`,
      carId,
      rating,
      comment,
      createdAt: now,
      updatedAt: now,
      reviewerName: name,
    };
    setReviews((current) => [review, ...current]);
    setStatusMessage("Thanks! Your review has been added.");
  }

  return (
    <section aria-labelledby="reviews-title">
      <Container className="flex flex-col gap-6 py-10 sm:gap-8 sm:py-[60px]">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="flex flex-col gap-2">
            <h2 id="reviews-title" className="text-2xl font-bold sm:text-[32px] xl:text-[40px]">
              Reviews
            </h2>
            <p className="text-sm text-black/60 sm:text-base">What drivers say about the {carName}.</p>
          </div>

          {reviews.length > 0 && (
            <div className="flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 sm:px-5">
              <span className="text-3xl font-bold text-brand sm:text-4xl">{formatRating(average)}</span>
              <span className="flex flex-col gap-1">
                <StarRow rating={average} />
                <span className="text-xs text-black/60 sm:text-sm">
                  {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
                </span>
              </span>
              <span className="sr-only">
                Average rating {formatRating(average)} out of 5 from {reviews.length}{" "}
                {reviews.length === 1 ? "review" : "reviews"}
              </span>
            </div>
          )}
        </div>

        {reviews.length > 0 ? (
          <ReviewList reviews={reviews} pageSize={PAGE_SIZE} />
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-surface px-6 py-10 text-center">
            <MessageSquareText aria-hidden="true" className="size-8 text-brand" />
            <p className="font-semibold">No reviews yet</p>
            <p className="max-w-sm text-sm text-black/60">
              Be the first to share how the {carName} drives. Use the form below.
            </p>
          </div>
        )}

        <ReviewForm carName={carName} onSubmitReview={addReview} statusMessage={statusMessage} />
      </Container>
    </section>
  );
}
