import { z } from "zod";
import { carTypes, locations } from "./options";

const isoDate = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Builds the booking schema for a given "today" (YYYY-MM-DD, local time).
 * Dates stay as strings: ISO dates compare correctly as text and never shift by timezone.
 * The form holds plain strings, so each choice is read as a string and then checked against its list.
 */
export function createBookingSchema(today: string) {
  const dates = z.object({
    rentalDate: z
      .string()
      .regex(isoDate, { error: "Pick a rental date." })
      .refine((date) => date >= today, { error: "The rental date can't be in the past." }),
    returnDate: z.string().regex(isoDate, { error: "Pick a return date." }),
  });

  return z
    .object({
      carType: z.string().pipe(z.enum(carTypes, { error: "Choose a car type." })),
      pickupLocation: z
        .string()
        .pipe(z.enum(locations, { error: "Choose where you'll collect the car." })),
      returnLocation: z
        .string()
        .pipe(z.enum(locations, { error: "Choose where you'll return the car." })),
      ...dates.shape,
    })
    .refine((booking) => booking.returnDate >= booking.rentalDate, {
      error: "The return date must be on or after the rental date.",
      path: ["returnDate"],
      // Compare the dates as soon as both are valid, even if other fields are still empty.
      when: (payload) => dates.safeParse(payload.value).success,
    });
}

export type BookingRequest = z.output<ReturnType<typeof createBookingSchema>>;

/** What the form holds before validation: every field may still be empty. */
export type BookingFormValues = z.input<ReturnType<typeof createBookingSchema>>;

/** Today's date as YYYY-MM-DD in the visitor's own timezone. */
export function getTodayIso(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
