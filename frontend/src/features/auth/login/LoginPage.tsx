import { AuthLayout } from "../AuthLayout";
import { LoginForm } from "./LoginForm";

export function LoginPage() {
  return (
    <AuthLayout
      title="Welcome back"
      description="Log in with the email address you signed up with, and get back on the road."
      formTitle="Log in"
      switchPrompt={{ question: "New here?", label: "Create an account", href: "/register" }}
    >
      <LoginForm />
    </AuthLayout>
  );
}
