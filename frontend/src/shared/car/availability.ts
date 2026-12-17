import { z } from "zod";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected a YYYY-MM-DD date");

export const unavailabilityReasonSchema = z.enum(["maintenance", "personal_use", "other"]);

/** A period in which a car cannot be rented. Both dates are inclusive and kept as YYYY-MM-DD strings. */
export const carAvailabilitySchema = z.object({
  id: z.string(),
  carId: z.string(),
  startDate: isoDate,
  endDate: isoDate,
  reason: unavailabilityReasonSchema,
  note: z.string(),
});

export type UnavailabilityReason = z.infer<typeof unavailabilityReasonSchema>;
export type CarAvailability = z.infer<typeof carAvailabilitySchema>;

/** Blocked periods covering today, keyed by car id. Cars that can be rented are left out. */
export type UnavailabilityByCar = Record<string, CarAvailability>;

export const unavailabilityReasonLabels: Record<UnavailabilityReason, string> = {
  maintenance: "Maintenance",
  personal_use: "Personal use",
  other: "Other",
};

/** Blocked periods in the design's mock data. Replace with data from the API once it exists. */
export const carAvailability: readonly CarAvailability[] = [
  {
    id: "block-1",
    carId: "mercedes-sport",
    startDate: "2026-12-14",
    endDate: "2026-12-22",
    reason: "maintenance",
    note: "Scheduled brake and tyre service before the winter season.",
  },
  {
    id: "block-2",
    carId: "porsche-suv",
    startDate: "2026-12-10",
    endDate: "2026-12-27",
    reason: "personal_use",
    note: "Reserved by the owner over the holidays.",
  },
  {
    id: "block-3",
    carId: "toyota-sport",
    startDate: "2026-12-15",
    endDate: "2027-01-05",
    reason: "other",
    note: "Waiting for a replacement windscreen after a stone chip.",
  },
  {
    id: "block-4",
    carId: "mercedes-sedan",
    startDate: "2027-01-10",
    endDate: "2027-01-14",
    reason: "maintenance",
    note: "Annual inspection.",
  },
];

/** Today's date in the visitor's (or server's) time zone, as YYYY-MM-DD. */
export function todayIsoDate(now: Date = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/** The blocked period covering `today`, or `undefined` when the car can be rented. */
export function findCurrentUnavailability(
  carId: string,
  today: string,
): CarAvailability | undefined {
  // YYYY-MM-DD strings sort the same way as the dates they hold.
  return carAvailability.find(
    (block) => block.carId === carId && block.startDate <= today && today <= block.endDate,
  );
}

/** Parses a YYYY-MM-DD string as midnight UTC so formatting never shifts the day. */
function toUtcDate(isoDay: string): Date {
  return new Date(`${isoDay}T00:00:00Z`);
}

const dayMs = 24 * 60 * 60 * 1000;

/** The day after `isoDay`, as YYYY-MM-DD. */
export function nextIsoDate(isoDay: string): string {
  return new Date(toUtcDate(isoDay).getTime() + dayMs).toISOString().slice(0, 10);
}

/** Number of days in an inclusive range, e.g. Dec 14 to Dec 22 → 9. */
export function countDays(startDate: string, endDate: string): number {
  return Math.round((toUtcDate(endDate).getTime() - toUtcDate(startDate).getTime()) / dayMs) + 1;
}

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const longDateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** "Dec 23" */
export function formatShortDate(isoDay: string): string {
  return shortDateFormatter.format(toUtcDate(isoDay));
}

/** "Wed, Dec 23, 2026" */
export function formatLongDate(isoDay: string): string {
  return longDateFormatter.format(toUtcDate(isoDay));
}
