"use client";

import { Star } from "lucide-react";
import { useState } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { MAX_RATING } from "./reviewSchema";

const ratingLabels = ["Terrible", "Poor", "Okay", "Good", "Excellent"] as const;
const stars = Array.from({ length: MAX_RATING }, (_, index) => index + 1);

type StarRatingInputProps = {
  /** The currently chosen rating; 0 when none is picked yet. */
  value: number;
  registration: UseFormRegisterReturn;
  error?: string;
};

/**
 * Five star radio buttons. The real radios are visually hidden, so arrow keys, Tab and
 * screen readers work as for any radio group; the stars light up on hover and selection.
 */
export function StarRatingInput({ value, registration, error }: StarRatingInputProps) {
  const [hovered, setHovered] = useState(0);
  const shown = hovered || value;
  const errorId = "review-rating-error";

  return (
    <fieldset
      aria-describedby={error ? errorId : undefined}
      className="flex flex-col gap-1.5"
    >
      <legend className="mb-1.5 text-sm font-medium">Your rating</legend>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <div className="flex items-center" onMouseLeave={() => setHovered(0)}>
          {stars.map((star) => (
            <span key={star} className="relative">
              <input
                id={`review-rating-${star}`}
                type="radio"
                value={star}
                className="peer sr-only"
                {...registration}
              />
              <label
                htmlFor={`review-rating-${star}`}
                onMouseEnter={() => setHovered(star)}
                className="flex size-9 cursor-pointer items-center justify-center rounded-lg peer-focus-visible:ring-2 peer-focus-visible:ring-accent sm:size-10"
              >
                <Star
                  aria-hidden="true"
                  className={`size-6 transition-colors motion-reduce:transition-none sm:size-7 ${
                    star <= shown ? "fill-accent text-accent" : "fill-transparent text-black/25"
                  }`}
                />
                <span className="sr-only">
                  {star} {star === 1 ? "star" : "stars"}, {ratingLabels[star - 1]}
                </span>
              </label>
            </span>
          ))}
        </div>
        <span aria-hidden="true" className="min-w-16 text-sm font-medium text-black/60">
          {shown > 0 ? ratingLabels[shown - 1] : ""}
        </span>
      </div>
      {error && (
        <p id={errorId} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </fieldset>
  );
}
