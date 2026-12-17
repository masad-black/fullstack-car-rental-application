import { Suspense } from "react";
import { cars } from "@/shared/car";
import { getUnavailabilityByCar } from "@/shared/car/server";
import { Container } from "@/shared/ui/Container";
import { BrandLogos } from "@/shared/ui/BrandLogos";
import { VehicleCatalog } from "./VehicleCatalog";

/** The catalog with today's availability, read at request time. */
async function VehicleCatalogWithAvailability() {
  const unavailabilityByCar = await getUnavailabilityByCar();
  return <VehicleCatalog cars={cars} unavailabilityByCar={unavailabilityByCar} />;
}

/** The Vehicles page: vehicle groups with their cars, then the brands we rent. */
export function VehiclesPage() {
  return (
    <main>
      <section aria-labelledby="vehicles-page-title">
        <Container className="flex flex-col gap-10 py-[60px]">
          <h1
            id="vehicles-page-title"
            className="text-center text-[32px] leading-normal font-bold md:text-[40px] lg:text-[36px] xl:text-[50px]"
          >
            Select a vehicle group
          </h1>
          <Suspense fallback={<VehicleCatalog cars={cars} />}>
            <VehicleCatalogWithAvailability />
          </Suspense>
        </Container>
      </section>
      <BrandLogos />
    </main>
  );
}
