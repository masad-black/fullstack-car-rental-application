import Image from "next/image";
import Link from "next/link";
import arrowRightIcon from "@/assets/icons/arrow-right.svg";
import { Suspense } from "react";
import { Container } from "@/shared/ui/Container";
import type { Car } from "./car";
import { CarCard } from "./CarCard";
import type { UnavailabilityByCar } from "./availability";
import { getUnavailabilityByCar } from "./server";

type CarListSectionProps = {
  id?: string;
  title: string;
  cars: readonly Car[];
};

/** Without `unavailabilityByCar` the cards show no availability badge (used while it loads). */
function CarGrid({ cars, unavailabilityByCar }: { cars: readonly Car[]; unavailabilityByCar?: UnavailabilityByCar }) {
  return (
    <div className="grid gap-6 max-[769px]:gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cars.map((car) => (
        <CarCard
          key={car.id}
          car={car}
          unavailability={unavailabilityByCar && (unavailabilityByCar[car.id] ?? null)}
        />
      ))}
    </div>
  );
}

async function CarGridWithAvailability({ cars }: { cars: readonly Car[] }) {
  const unavailabilityByCar = await getUnavailabilityByCar();
  return <CarGrid cars={cars} unavailabilityByCar={unavailabilityByCar} />;
}

/** A titled grid of car cards with a "View All" link to the Vehicles page. */
export function CarListSection({ id, title, cars }: CarListSectionProps) {
  const titleId = `${id ?? "car-list"}-title`;

  return (
    <section id={id} aria-labelledby={titleId}>
      <Container className="flex flex-col gap-10 py-[60px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id={titleId}
            className="text-[clamp(16px,5.5vw,32px)] leading-[1.17] font-bold xl:text-[50px]"
          >
            {title}
          </h2>
          <Link href="/vehicles" className="flex items-center gap-2 text-xl lg:text-lg xl:text-xl font-bold hover:text-brand">
            View All
            <Image src={arrowRightIcon} alt="" width={24} height={24} />
          </Link>
        </div>

        {cars.length > 0 ? (
          <Suspense fallback={<CarGrid cars={cars} />}>
            <CarGridWithAvailability cars={cars} />
          </Suspense>
        ) : (
          <p className="text-base text-black/60">
            No cars are available right now. Call us and we&apos;ll find one for you.
          </p>
        )}
      </Container>
    </section>
  );
}
