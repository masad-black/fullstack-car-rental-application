import { reviewSchema, type Review, type ReviewWithReviewer } from "./reviewSchema";

/** Display names by reviewer id. Replace with the users API once it exists. */
const reviewerNames: Record<string, string> = {
  "user-1": "James Carter",
  "user-2": "Sarah Mitchell",
  "user-3": "Michael Chen",
  "user-4": "Emily Rodriguez",
  "user-5": "David Thompson",
  "user-6": "Aisha Khan",
  "user-7": "Lucas Moreau",
};

/** Sample reviews in the backend's shape. Replace with the reviews API once it exists. */
const sampleReviews: unknown[] = [
  {
    id: "review-1",
    reviewerId: "user-1",
    carId: "mercedes-sedan",
    rating: 5,
    comment:
      "Picked it up at the airport and it was spotless. Smooth automatic gearbox, quiet on the highway and very easy to park for its size. The staff walked me through everything in five minutes. Would rent again for my next business trip.",
    createdAt: "2026-12-12T09:24:00Z",
    updatedAt: "2026-12-12T09:24:00Z",
  },
  {
    id: "review-2",
    reviewerId: "user-2",
    carId: "mercedes-sedan",
    rating: 4,
    comment:
      "Comfortable seats and great air conditioning. Fuel use was a little higher than I expected in city traffic, but overall a very pleasant car.",
    createdAt: "2026-12-05T16:02:00Z",
    updatedAt: "2026-12-05T16:02:00Z",
  },
  {
    id: "review-3",
    reviewerId: "user-3",
    carId: "mercedes-sedan",
    rating: 5,
    comment: "Exactly as described. Clean, punctual handover and no hidden fees.",
    createdAt: "2026-11-28T11:45:00Z",
    updatedAt: "2026-11-28T11:45:00Z",
  },
  {
    id: "review-4",
    reviewerId: "user-4",
    carId: "mercedes-sedan",
    rating: 3,
    comment:
      "The car itself was great, but the return took longer than planned because nobody was at the desk. The infotainment system also needed a restart once. Fine for a weekend, though.",
    createdAt: "2026-11-20T08:10:00Z",
    updatedAt: "2026-11-21T10:00:00Z",
  },
  {
    id: "review-5",
    reviewerId: "user-5",
    carId: "mercedes-sedan",
    rating: 4,
    comment: "Solid choice for a family trip. Plenty of trunk space for three suitcases.",
    createdAt: "2026-11-14T19:30:00Z",
    updatedAt: "2026-11-14T19:30:00Z",
  },
  {
    id: "review-6",
    reviewerId: "user-6",
    carId: "mercedes-sedan",
    rating: 5,
    comment: "Second time renting this one. Still my favourite in the fleet.",
    createdAt: "2026-10-30T13:00:00Z",
    updatedAt: "2026-10-30T13:00:00Z",
  },
  {
    id: "review-7",
    reviewerId: "user-7",
    carId: "porsche-suv",
    rating: 5,
    comment:
      "Powerful, comfortable and surprisingly practical. The handling on mountain roads was superb and the panoramic roof made the trip.",
    createdAt: "2026-12-01T10:15:00Z",
    updatedAt: "2026-12-01T10:15:00Z",
  },
  {
    id: "review-8",
    reviewerId: "user-2",
    carId: "porsche-suv",
    rating: 4,
    comment: "Great SUV, though the large wheels make it a bit stiff on bumpy streets.",
    createdAt: "2026-11-18T15:40:00Z",
    updatedAt: "2026-11-18T15:40:00Z",
  },
  {
    id: "review-9",
    reviewerId: "user-3",
    carId: "toyota-sedan",
    rating: 4,
    comment: "Reliable and economical. Nothing fancy, but it does everything well.",
    createdAt: "2026-12-09T07:55:00Z",
    updatedAt: "2026-12-09T07:55:00Z",
  },
];

/** Keeps the entries that match the backend's shape; a malformed one is skipped rather than breaking the page. */
function parseReviews(data: unknown[]): Review[] {
  return data.flatMap((entry) => {
    const result = reviewSchema.safeParse(entry);
    return result.success ? [result.data] : [];
  });
}

export function getReviewerName(reviewerId: string): string {
  return reviewerNames[reviewerId] ?? "Guest";
}

/** One car's reviews, newest first. */
export function getCarReviews(carId: string): ReviewWithReviewer[] {
  return parseReviews(sampleReviews)
    .filter((review) => review.carId === carId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((review) => ({ ...review, reviewerName: getReviewerName(review.reviewerId) }));
}
