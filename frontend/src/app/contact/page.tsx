import type { Metadata } from "next";
import { ContactPage } from "@/features/contact-us";

export const metadata: Metadata = {
  title: "Contact Us | Car Rental",
  description: "Book a car, find our address, email, phone number and opening hours.",
};

export default function Contact() {
  return <ContactPage />;
}
