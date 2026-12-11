import type { Metadata } from "next";
import { RegisterPage } from "@/features/auth";

export const metadata: Metadata = {
  title: "Create Account | Car Rental",
  description: "Create a Car Rental account.",
};

export default function Register() {
  return <RegisterPage />;
}
