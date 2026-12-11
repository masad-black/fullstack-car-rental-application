import type { StaticImageData } from "next/image";

/** The vehicle groups a car can be filtered by. Sports cars only appear under "All vehicles". */
export type VehicleCategory = "sedan" | "sport" | "cabriolet" | "pickup" | "suv" | "minivan";

export type Car = {
  id: string;
  make: string;
  bodyType: string;
  category: VehicleCategory;
  /** Daily price in whole US dollars. */
  pricePerDay: number;
  transmission: string;
  fuel: string;
  hasAirConditioning: boolean;
  image: {
    src: StaticImageData;
    alt: string;
    /** Some photos are zoomed in the design; values are CSS lengths relative to the 240px image box. */
    crop?: { top: string; left: string; width: string; height: string };
  };
};
