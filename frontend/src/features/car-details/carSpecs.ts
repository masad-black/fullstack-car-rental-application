import type { Car, VehicleCategory } from "@/shared/car";

export type CarSpecs = {
  gearbox: string;
  fuel: string;
  doors: number;
  seats: number;
  hasAirConditioning: boolean;
  /** Daily distance allowance. */
  distance: string;
  equipment: readonly string[];
};

/** Placeholder door and seat counts by body type, until the API supplies them per car. */
const bodySpecs: Record<VehicleCategory, { doors: number; seats: number }> = {
  sedan: { doors: 4, seats: 5 },
  sport: { doors: 2, seats: 2 },
  cabriolet: { doors: 2, seats: 4 },
  pickup: { doors: 4, seats: 5 },
  suv: { doors: 5, seats: 5 },
  minivan: { doors: 5, seats: 7 },
};

const fuelNames: Record<string, string> = { "PB 95": "Petrol" };

export function getCarSpecs(car: Car): CarSpecs {
  return {
    gearbox: car.transmission,
    fuel: fuelNames[car.fuel] ?? car.fuel,
    ...bodySpecs[car.category],
    hasAirConditioning: car.hasAirConditioning,
    distance: "500 km",
    equipment: ["ABS", "Air Bags", "Cruise Control", ...(car.hasAirConditioning ? ["Air Conditioner"] : [])],
  };
}
