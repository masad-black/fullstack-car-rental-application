import type { Metadata } from "next";
import { StoresPage } from "@/features/stores";

export const metadata: Metadata = {
  title: "Stores | Car Rental",
  description: "Find a Car Rental store near you.",
};

export default function Stores() {
  return <StoresPage />;
}
