// Dates are formatted in UTC so the server and the browser render the same day.
const reviewDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-12-12T09:24:00Z" → "December 12, 2026" */
export function formatReviewDate(isoDateTime: string): string {
  return reviewDateFormatter.format(new Date(isoDateTime));
}

/** 4 → "4.0", 4.67 → "4.7" */
export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

/** "Sarah Mitchell" → "SM" */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "?";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

const avatarColors = [
  "bg-brand/15 text-brand",
  "bg-accent/20 text-[#8a5200]",
  "bg-emerald-100 text-emerald-800",
  "bg-sky-100 text-sky-800",
  "bg-rose-100 text-rose-800",
];

/** A stable avatar color for a reviewer, so the same person always gets the same one. */
export function getAvatarColor(reviewerId: string): string {
  let hash = 0;
  for (const char of reviewerId) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return avatarColors[hash % avatarColors.length] ?? avatarColors[0];
}
