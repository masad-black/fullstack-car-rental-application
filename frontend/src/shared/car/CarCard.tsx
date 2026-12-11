import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Car } from "./car";
import { formatPrice } from "./formatPrice";
import { AirConditionerIcon, FuelIcon, GearShiftIcon } from "./SpecIcons";

const imageSizes = "(min-width: 1280px) 368px, (min-width: 640px) 45vw, 90vw";

function Spec({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <li className="flex items-center gap-2">
      {icon}
      <span className="truncate">{label}</span>
    </li>
  );
}

export function CarCard({ car }: { car: Car }) {
  const name = `${car.make} ${car.bodyType}`;
  const { crop } = car.image;

  return (
    <article className="flex flex-col gap-10 overflow-hidden rounded-[20px] bg-surface p-6">
      <div className="flex flex-col gap-5">
        <div className="relative h-[240px] w-full overflow-hidden">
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
        </div>

        <div className="flex flex-col gap-10">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-1">
              <h3 className="truncate text-2xl lg:text-xl xl:text-2xl font-semibold">{car.make}</h3>
              <p className="truncate text-base text-black/60">{car.bodyType}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <p className="text-2xl lg:text-xl xl:text-2xl font-semibold text-brand">{formatPrice(car.pricePerDay)}</p>
              <p className="text-sm text-black/60">per day</p>
            </div>
          </div>

          <ul
            aria-label={`${name} features`}
            className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-base text-black/60"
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
        className="flex h-[50px] w-full items-center justify-center rounded-xl bg-brand px-7 font-inter text-base font-semibold text-white hover:brightness-110"
      >
        View Details
      </Link>
    </article>
  );
}
