import { formatShortDate, nextIsoDate, type CarAvailability } from "./availability";

type AvailabilityBadgeProps = {
  /** The blocked period covering today, or `null` when the car can be rented. */
  unavailability: CarAvailability | null;
  className?: string;
};

const pill =
  "inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-full py-1 pr-2.5 pl-2 text-xs whitespace-nowrap min-[769px]:gap-2 min-[769px]:py-1.5 min-[769px]:pr-3 min-[769px]:pl-2.5 min-[769px]:text-sm";
const dot = "size-2 shrink-0 rounded-full";

/** A small status pill: "Available", or "Unavailable" with the day the car comes back. */
export function AvailabilityBadge({ unavailability, className = "" }: AvailabilityBadgeProps) {
  if (!unavailability) {
    return (
      <span className={`${pill} bg-emerald-50 font-semibold text-emerald-800 ring-1 ring-emerald-600/20 ring-inset ${className}`}>
        <span aria-hidden className={`${dot} bg-emerald-500`} />
        Available
      </span>
    );
  }

  return (
    <span className={`${pill} bg-neutral-900 text-white ${className}`}>
      <span aria-hidden className={`${dot} bg-accent`} />
      <span className="shrink-0 font-semibold">Unavailable</span>
      <span className="min-w-0 truncate text-white/70">
        · back {formatShortDate(nextIsoDate(unavailability.endDate))}
      </span>
    </span>
  );
}
