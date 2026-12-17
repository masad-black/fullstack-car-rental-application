import { z } from "zod";

export const MIN_RATING = 1;
export const MAX_RATING = 5;
export const MIN_COMMENT_LENGTH = 10;
export const MAX_COMMENT_LENGTH = 1000;
const MAX_NAME_LENGTH = 60;

/** A review as the backend sends it. Dates are ISO 8601 date-time strings. */
export const reviewSchema = z.object({
  id: z.string(),
  reviewerId: z.string(),
  carId: z.string(),
  rating: z.number().min(MIN_RATING).max(MAX_RATING),
  comment: z.string(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export type Review = z.infer<typeof reviewSchema>;

/** A review with the reviewer's display name, ready to show. */
export type ReviewWithReviewer = Review & { reviewerName: string };

/** What the visitor fills in to add a review. */
export const reviewFormSchema = z.object({
  // Radio buttons give the rating as a string ("4"), so it is converted to a number first.
  rating: z.coerce
    .number({ error: "Choose a rating from 1 to 5 stars." })
    .int()
    .min(MIN_RATING, { error: "Choose a rating from 1 to 5 stars." })
    .max(MAX_RATING, { error: "Choose a rating from 1 to 5 stars." }),
  name: z
    .string()
    .trim()
    .min(1, { error: "Enter your name." })
    .max(MAX_NAME_LENGTH, { error: `Use ${MAX_NAME_LENGTH} characters or fewer.` }),
  comment: z
    .string()
    .trim()
    .min(MIN_COMMENT_LENGTH, { error: `Write at least ${MIN_COMMENT_LENGTH} characters.` })
    .max(MAX_COMMENT_LENGTH, { error: `Use ${MAX_COMMENT_LENGTH} characters or fewer.` }),
});

/** `rating` is 0 until a star is picked (then "1" to "5" from the radios), which the schema checks. */
export type ReviewFormValues = z.input<typeof reviewFormSchema>;
export type ReviewFormRequest = z.output<typeof reviewFormSchema>;
