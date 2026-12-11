"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch, type Resolver } from "react-hook-form";
import {
  createBookingSchema,
  getTodayIso,
  type BookingFormValues,
  type BookingRequest,
} from "./bookingSchema";
import { carTypes, locations } from "./options";
import { SubmitButton } from "@/shared/ui/SubmitButton";
import { helpPhone } from "@/shared/utils/navigation";
import { DateField } from "./DateField";
import type { BookingVariant } from "./fieldStyles";
import { SelectField } from "./SelectField";

const emptyBooking: BookingFormValues = {
  carType: "",
  pickupLocation: "",
  returnLocation: "",
  rentalDate: "",
  returnDate: "",
};

// "Today" is read when the form is validated, not when the page renders,
// so a page left open overnight still rejects yesterday's date.
const bookingResolver: Resolver<BookingFormValues, unknown, BookingRequest> = (
  values,
  context,
  options,
) => zodResolver(createBookingSchema(getTodayIso()))(values, context, options);

type BookingFormProps = {
  variant?: BookingVariant;
};

const formStyles: Record<BookingVariant, { card: string; title: string; status: string }> = {
  light: { card: "bg-white", title: "", status: "text-black/60" },
  brand: { card: "bg-brand", title: "text-white", status: "text-white/80" },
};

export function BookingForm({ variant = "light" }: BookingFormProps) {
  const styles = formStyles[variant];
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues, unknown, BookingRequest>({
    defaultValues: emptyBooking,
    resolver: bookingResolver,
  });

  const [rentalDate, returnDate] = useWatch({ control, name: ["rentalDate", "returnDate"] });

  async function onSubmit() {
    // No booking API exists yet. Once it does, send the validated values here.
    setHasSubmitted(true);
  }

  return (
    <form
      id="booking"
      noValidate
      aria-labelledby="booking-title"
      onSubmit={handleSubmit(onSubmit)}
      className={`relative z-10 flex w-full flex-col items-center gap-10 rounded-[20px] p-6 sm:p-10 xl:w-[416px] xl:shrink-0 ${styles.card}`}
    >
      <h2 id="booking-title" className={`text-[28px] lg:text-2xl xl:text-[28px] font-semibold ${styles.title}`}>
        Book your car
      </h2>

      <div className="flex w-full flex-col gap-5">
        <SelectField
          id="car-type"
          label="Car type"
          options={carTypes}
          registration={register("carType")}
          error={errors.carType?.message}
          variant={variant}
        />
        <SelectField
          id="pickup-location"
          label="Place of rental"
          options={locations}
          registration={register("pickupLocation")}
          error={errors.pickupLocation?.message}
          variant={variant}
        />
        <SelectField
          id="return-location"
          label="Place of return"
          options={locations}
          registration={register("returnLocation")}
          error={errors.returnLocation?.message}
          variant={variant}
        />
        <DateField
          id="rental-date"
          label="Rental date"
          isEmpty={!rentalDate}
          registration={register("rentalDate")}
          error={errors.rentalDate?.message}
          variant={variant}
        />
        <DateField
          id="return-date"
          label="Return date"
          isEmpty={!returnDate}
          registration={register("returnDate")}
          error={errors.returnDate?.message}
          variant={variant}
        />
      </div>

      <div className="flex w-full flex-col gap-3">
        <SubmitButton isSubmitting={isSubmitting}>Book now</SubmitButton>
        <p role="status" className={`text-center text-sm empty:hidden ${styles.status}`}>
          {hasSubmitted
            ? `Online booking isn't available yet. Call ${helpPhone.display} to reserve this car.`
            : ""}
        </p>
      </div>
    </form>
  );
}
