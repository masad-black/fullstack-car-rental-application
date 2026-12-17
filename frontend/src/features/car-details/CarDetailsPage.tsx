import Link from "next/link";
import { Suspense } from "react";
import { CarListSection, cars, formatPrice, type Car } from "@/shared/car";
import { Container } from "@/shared/ui/Container";
import { AvailabilityNotice, AvailabilityNoticeSkeleton } from "./AvailabilityNotice";
import { CarEquipment } from "./CarEquipment";
import { CarGallery } from "./CarGallery";
import { getCarSpecs } from "./carSpecs";
import { getCarReviews } from "./reviews/reviews";
import { ReviewsSection } from "./reviews/ReviewsSection";
import { TechnicalSpecs } from "./TechnicalSpecs";

const otherCarsCount = 6;

/** One car's page: photos, price and specs, its reviews, then a few other cars to choose from. */
export function CarDetailsPage({ car }: { car: Car }) {
  const specs = getCarSpecs(car);
  const otherCars = cars.filter((other) => other.id !== car.id).slice(0, otherCarsCount);

  return (
    <main>
      <Container className="grid gap-12 py-[60px] xl:grid-cols-2 xl:gap-6">
        <div className="flex min-w-0 flex-col gap-5">
          <div className="flex flex-col gap-5">
            <h1 className="text-[32px] font-bold md:text-[40px] lg:text-[36px] xl:text-[40px]">
              {car.make}
              <span className="sr-only"> {car.bodyType}</span>
            </h1>
            <p className="flex items-center gap-1">
              <span className="text-[32px] font-semibold text-brand md:text-[40px] lg:text-[36px] xl:text-[40px]">
                {formatPrice(car.pricePerDay)}
              </span>
              <span className="text-base text-black/60">/ day</span>
            </p>
            <Suspense fallback={<AvailabilityNoticeSkeleton />}>
              <AvailabilityNotice carId={car.id} />
            </Suspense>
          </div>
          <CarGallery car={car} />
        </div>

        <div className="flex min-w-0 flex-col gap-16">
          <TechnicalSpecs specs={specs} />
          <Link
            href="/#booking"
            className="flex h-[50px] w-full items-center justify-center rounded-xl bg-brand px-7 font-inter text-base font-semibold text-white hover:brightness-110 sm:w-[290px]"
          >
            Rent a car
          </Link>
          <CarEquipment items={specs.equipment} />
        </div>
      </Container>

      <ReviewsSection
        carId={car.id}
        carName={`${car.make} ${car.bodyType}`}
        initialReviews={getCarReviews(car.id)}
      />

      <CarListSection id="other-cars" title="Other cars" cars={otherCars} />
    </main>
  );
}
