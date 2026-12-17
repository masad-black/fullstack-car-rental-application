import { CalendarCheck, CircleHelp, UserRound, Wrench, type LucideIcon } from "lucide-react";
import {
  countDays,
  formatLongDate,
  nextIsoDate,
  unavailabilityReasonLabels,
  type UnavailabilityReason,
} from "@/shared/car";
import { getCarUnavailability } from "@/shared/car/server";

const reasonIcons: Record<UnavailabilityReason, LucideIcon> = {
  maintenance: Wrench,
  personal_use: UserRound,
  other: CircleHelp,
};

/** Placeholder with the notice's height, shown while availability loads. */
export function AvailabilityNoticeSkeleton() {
  return <div aria-hidden className="h-[58px] animate-pulse rounded-xl bg-surface" />;
}

/** Says whether the car can be rented now, and if not, why and for how long. Read at request time. */
export async function AvailabilityNotice({ carId }: { carId: string }) {
  const unavailability = await getCarUnavailability(carId);

  if (!unavailability) {
    return (
      <p className="flex items-start gap-3 rounded-xl bg-emerald-50 px-4 py-3.5 text-sm text-emerald-900 ring-1 ring-emerald-600/15 ring-inset sm:items-center sm:px-5 sm:py-4 sm:text-base">
        <CalendarCheck aria-hidden className="mt-px size-5 shrink-0 text-emerald-600 sm:mt-0" />
        <span>
          <span className="font-semibold">Available now.</span> Pick your dates and book it today.
        </span>
      </p>
    );
  }

  const { reason, startDate, endDate, note } = unavailability;
  const ReasonIcon = reasonIcons[reason];
  const days = countDays(startDate, endDate);

  return (
    <section
      aria-labelledby="availability-title"
      className="overflow-hidden rounded-xl bg-surface ring-1 ring-black/5 ring-inset"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-black/5 px-4 py-3.5 sm:px-5 sm:py-4">
        <h2 id="availability-title" className="flex items-center gap-2.5 text-base font-semibold sm:text-lg">
          <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-accent" />
          Not available right now
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-[#8a5200] sm:px-3 sm:text-sm">
          <ReasonIcon aria-hidden className="size-3.5 shrink-0 sm:size-4" />
          {unavailabilityReasonLabels[reason]}
        </span>
      </div>

      {/* Phones: label/value rows. From sm: From · duration · Until side by side. */}
      <dl className="grid gap-2.5 px-4 py-4 text-sm sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3 sm:px-5 sm:py-5 sm:text-base">
        <div className="flex min-w-0 items-baseline justify-between gap-3 sm:flex-col sm:items-start sm:justify-start sm:gap-1">
          <dt className="text-black/60 sm:text-sm">From</dt>
          <dd className="text-right font-semibold sm:text-left">{formatLongDate(startDate)}</dd>
        </div>
        <div className="order-last flex items-baseline justify-between gap-3 border-t border-black/5 pt-2.5 sm:order-0 sm:flex-col sm:items-center sm:gap-1 sm:border-0 sm:pt-0">
          <dt className="text-black/60 sm:sr-only">Duration</dt>
          <dd className="flex flex-col items-end gap-1 font-semibold text-brand sm:items-center sm:text-xs">
            {days} {days === 1 ? "day" : "days"}
            <span aria-hidden className="hidden h-px w-10 bg-brand/40 sm:block md:w-16" />
          </dd>
        </div>
        <div className="flex min-w-0 items-baseline justify-between gap-3 sm:flex-col sm:items-end sm:gap-1">
          <dt className="text-black/60 sm:text-sm">Until</dt>
          <dd className="text-right font-semibold">{formatLongDate(endDate)}</dd>
        </div>
      </dl>

      {note && (
        <div className="mx-4 mb-4 rounded-lg bg-white px-3.5 py-3 text-sm sm:mx-5 sm:mb-5 sm:px-4 sm:text-base">
          <p className="text-xs font-semibold text-black/60 sm:text-sm">Note</p>
          <p className="mt-1 break-words">{note}</p>
        </div>
      )}

      <p className="bg-brand/5 px-4 py-3 text-sm text-black/70 sm:px-5">
        You can book this car from{" "}
        <span className="font-semibold text-brand">{formatLongDate(nextIsoDate(endDate))}</span>.
      </p>
    </section>
  );
}
