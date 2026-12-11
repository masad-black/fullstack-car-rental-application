import { AuthLayout } from "../AuthLayout";
import { RegisterForm } from "./RegisterForm";

export function RegisterPage() {
  return (
    <AuthLayout
      title="Your next drive starts here"
      description="Create your account with a name, an email address and a password."
      formTitle="Create account"
      switchPrompt={{ question: "Already have an account?", label: "Log in", href: "/login" }}
    >
      <RegisterForm />
    </AuthLayout>
  );
}
