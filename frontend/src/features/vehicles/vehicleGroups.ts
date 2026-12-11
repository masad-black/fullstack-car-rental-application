import type { StaticImageData } from "next/image";
import cabrioletIcon from "@/assets/icons/vehicle-types/cabriolet.svg";
import minivanIcon from "@/assets/icons/vehicle-types/minivan.svg";
import pickupIcon from "@/assets/icons/vehicle-types/pickup.svg";
import sedanIcon from "@/assets/icons/vehicle-types/sedan.svg";
import suvIcon from "@/assets/icons/vehicle-types/suv.svg";
import type { Car, VehicleCategory } from "@/shared/car";

export type VehicleGroupId = "all" | Exclude<VehicleCategory, "sport">;

export type VehicleGroup = {
  id: VehicleGroupId;
  label: string;
  /** Plural noun for messages such as "No pickups are available". */
  pluralName: string;
  /** 28px wide; the height keeps each icon's proportions. */
  icon?: { src: StaticImageData; height: number };
};

export const vehicleGroups: readonly VehicleGroup[] = [
  { id: "all", label: "All vehicles", pluralName: "vehicles" },
  { id: "sedan", label: "Sedan", pluralName: "sedans", icon: { src: sedanIcon, height: 13 } },
  { id: "cabriolet", label: "Cabriolet", pluralName: "cabriolets", icon: { src: cabrioletIcon, height: 11.27 } },
  { id: "pickup", label: "Pickup", pluralName: "pickups", icon: { src: pickupIcon, height: 14.77 } },
  { id: "suv", label: "SUV", pluralName: "SUVs", icon: { src: suvIcon, height: 14.76 } },
  { id: "minivan", label: "Minivan", pluralName: "minivans", icon: { src: minivanIcon, height: 13.02 } },
];

export function filterByGroup(cars: readonly Car[], groupId: VehicleGroupId): readonly Car[] {
  return groupId === "all" ? cars : cars.filter((car) => car.category === groupId);
}
