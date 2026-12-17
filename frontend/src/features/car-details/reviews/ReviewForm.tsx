"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { SubmitButton } from "@/shared/ui/SubmitButton";
import { TextField } from "@/shared/ui/TextField";
import {
  MAX_COMMENT_LENGTH,
  reviewFormSchema,
  type ReviewFormRequest,
  type ReviewFormValues,
} from "./reviewSchema";
import { StarRatingInput } from "./StarRatingInput";

const emptyReview: ReviewFormValues = { rating: 0, name: "", comment: "" };

type ReviewFormProps = {
  carName: string;
  /** Adds the review; the form clears itself once this resolves. */
  onSubmitReview: (review: ReviewFormRequest) => Promise<void>;
  /** Shown under the button after a review is added. */
  statusMessage: string;
};

/** Star rating, name and comment for a new review of this car. */
export function ReviewForm({ carName, onSubmitReview, statusMessage }: ReviewFormProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ReviewFormValues, unknown, ReviewFormRequest>({
    defaultValues: emptyReview,
    resolver: zodResolver(reviewFormSchema),
  });

  const [rating, comment] = useWatch({ control, name: ["rating", "comment"] });
  const commentLength = comment.length;

  // Clear the form once a review was added: back to the default (empty) values. Called with no
  // arguments, reset also clears the inputs on screen, and only after the submit has finished.
  useEffect(() => {
    if (isSubmitSuccessful) reset();
  }, [isSubmitSuccessful, reset]);

  async function onSubmit(values: ReviewFormRequest) {
    await onSubmitReview(values);
  }

  return (
    <form
      noValidate
      aria-labelledby="review-form-title"
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-5 rounded-2xl bg-surface p-5 sm:p-8"
    >
      <div className="flex flex-col gap-1">
        <h3 id="review-form-title" className="text-lg font-semibold sm:text-xl">
          Write a review
        </h3>
        <p className="text-sm text-black/60">Rented the {carName}? Tell other drivers how it went.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 md:items-start">
        <StarRatingInput
          value={Number(rating) || 0}
          registration={register("rating")}
          error={errors.rating?.message}
        />
        <TextField
          id="review-name"
          label="Your name"
          autoComplete="name"
          registration={register("name")}
          error={errors.name?.message}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="review-comment" className="text-sm font-medium">
          Your review
        </label>
        <textarea
          id="review-comment"
          rows={4}
          maxLength={MAX_COMMENT_LENGTH}
          placeholder="What did you like? Was anything not as expected?"
          aria-invalid={errors.comment ? true : undefined}
          aria-describedby="review-comment-message"
          className={`w-full resize-y rounded-xl bg-white px-4 py-3 text-base text-black ring-1 placeholder:text-black/40 ${
            errors.comment ? "ring-red-600" : "ring-black/10"
          }`}
          {...register("comment")}
        />
        <div id="review-comment-message" className="flex justify-between gap-3 text-sm">
          <span className="text-red-700">{errors.comment?.message}</span>
          <span className="shrink-0 text-black/50">
            {commentLength}/{MAX_COMMENT_LENGTH}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="sm:w-52">
          <SubmitButton isSubmitting={isSubmitting}>{isSubmitting ? "Posting…" : "Post review"}</SubmitButton>
        </div>
        <p role="status" className="text-sm font-medium text-emerald-700 empty:hidden">
          {statusMessage}
        </p>
      </div>
    </form>
  );
}
