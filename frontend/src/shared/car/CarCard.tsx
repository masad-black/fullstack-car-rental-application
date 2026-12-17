import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { CarAvailability } from "./availability";
import { AvailabilityBadge } from "./AvailabilityBadge";
import type { Car } from "./car";
import { formatPrice } from "./formatPrice";
import { AirConditionerIcon, FuelIcon, GearShiftIcon } from "./SpecIcons";

const imageSizes = "(min-width: 1280px) 368px, (min-width: 640px) 45vw, 90vw";

/* At 768px and below (`max-[769px]`, i.e. narrower than 769px) the card uses a smaller size tier. */

function Spec({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <li className="flex min-w-0 items-center gap-2 max-[769px]:gap-1.5">
      {/* zoom (unlike scale) also shrinks the space the fixed 24px icon takes up */}
      <span className="flex shrink-0 max-[769px]:[zoom:0.8]">{icon}</span>
      <span className="truncate">{label}</span>
    </li>
  );
}

type CarCardProps = {
  car: Car;
  /**
   * The blocked period covering today, or `null` when the car can be rented.
   * Leave out while availability is still loading; no badge is shown then.
   */
  unavailability?: CarAvailability | null;
};

export function CarCard({ car, unavailability }: CarCardProps) {
  const name = `${car.make} ${car.bodyType}`;
  const { crop } = car.image;

  return (
    <article className="flex flex-col gap-10 overflow-hidden rounded-[20px] bg-surface p-6 max-[769px]:gap-5 max-[769px]:rounded-2xl max-[769px]:p-4">
      <div className="flex flex-col gap-5 max-[769px]:gap-3">
        <div className="relative h-[240px] w-full overflow-hidden max-[769px]:h-[180px]">
          {crop ? (
            <span className="absolute" style={crop}>
              <Image src={car.image.src} alt={car.image.alt} fill sizes={imageSizes} />
            </span>
          ) : (
            <Image
              src={car.image.src}
              alt={car.image.alt}
              fill
              sizes={imageSizes}
              className="object-cover"
            />
          )}
          {unavailability && <span aria-hidden className="absolute inset-0 bg-surface/45" />}
          {unavailability !== undefined && (
            <AvailabilityBadge
              unavailability={unavailability}
              className="absolute top-2 left-2 max-w-[calc(100%-1rem)] min-[769px]:top-3 min-[769px]:left-3 min-[769px]:max-w-[calc(100%-1.5rem)]"
            />
          )}
        </div>

        <div className="flex flex-col gap-10 max-[769px]:gap-4">
          <div className="flex items-start justify-between gap-4 max-[769px]:gap-3">
            <div className="flex min-w-0 flex-col gap-1 max-[769px]:gap-0.5">
              <h3 className="truncate text-2xl font-semibold max-[769px]:text-lg lg:text-xl xl:text-2xl">{car.make}</h3>
              <p className="truncate text-base text-black/60 max-[769px]:text-sm">{car.bodyType}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1 max-[769px]:gap-0.5">
              <p className="text-2xl font-semibold text-brand max-[769px]:text-lg lg:text-xl xl:text-2xl">
                {formatPrice(car.pricePerDay)}
              </p>
              <p className="text-sm text-black/60 max-[769px]:text-xs">per day</p>
            </div>
          </div>

          <ul
            aria-label={`${name} features`}
            className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-base text-black/60 max-[769px]:gap-y-1.5 max-[769px]:text-sm"
          >
            <Spec icon={<GearShiftIcon />} label={car.transmission} />
            <Spec icon={<FuelIcon />} label={car.fuel} />
            {car.hasAirConditioning && <Spec icon={<AirConditionerIcon />} label="Air Conditioner" />}
          </ul>
        </div>
      </div>

      <Link
        href={`/vehicles/${car.id}`}
        aria-label={`View details for the ${name}`}
        className="flex h-[50px] w-full items-center justify-center rounded-xl bg-brand px-7 font-inter text-base font-semibold text-white hover:brightness-110 max-[769px]:h-11 max-[769px]:rounded-[10px] max-[769px]:text-sm"
      >
        View Details
      </Link>
    </article>
  );
}
