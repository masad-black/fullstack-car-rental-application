import type { Metadata } from "next";
import { AboutPage } from "@/features/about-us";

export const metadata: Metadata = {
  title: "About Us | Car Rental",
  description: "Who we are, what our customers say, and answers to the most common car rental questions.",
};

export default function About() {
  return <AboutPage />;
}
