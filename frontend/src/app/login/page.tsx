import type { Metadata } from "next";
import { LoginPage } from "@/features/auth";

export const metadata: Metadata = {
  title: "Log In | Car Rental",
  description: "Log in to your Car Rental account.",
};

export default function Login() {
  return <LoginPage />;
}
