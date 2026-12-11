import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CarDetailsPage, CarDetailsSkeleton } from "@/features/car-details";
import { cars, findCarById } from "@/shared/car";

type Params = PageProps<"/vehicles/[id]">["params"];

export function generateStaticParams() {
  return cars.map((car) => ({ id: car.id }));
}

export async function generateMetadata({ params }: PageProps<"/vehicles/[id]">): Promise<Metadata> {
  const { id } = await params;
  const car = findCarById(id);
  if (!car) return { title: "Car not found | Car Rental" };
  return {
    title: `${car.make} ${car.bodyType} | Car Rental`,
    description: `Rent the ${car.make} ${car.bodyType}: ${car.transmission}, ${car.fuel}, from $${car.pricePerDay} per day.`,
  };
}

/** Reads the car id from the URL. Kept inside <Suspense> so navigating here never blocks. */
async function CarDetailsContent({ params }: { params: Params }) {
  const { id } = await params;
  const car = findCarById(id);
  if (!car) notFound();

  return <CarDetailsPage car={car} />;
}

export default function CarDetails({ params }: PageProps<"/vehicles/[id]">) {
  return (
    <Suspense fallback={<CarDetailsSkeleton />}>
      <CarDetailsContent params={params} />
    </Suspense>
  );
}
