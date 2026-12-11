import type { Metadata } from "next";
import { VehiclesPage } from "@/features/vehicles";

export const metadata: Metadata = {
  title: "Vehicles | Car Rental",
  description: "Browse our cars by group: sedans, cabriolets, pickups, SUVs and minivans.",
};

export default function Vehicles() {
  return <VehiclesPage />;
}
