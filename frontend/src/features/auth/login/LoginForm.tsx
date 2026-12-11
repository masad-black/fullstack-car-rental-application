"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { SubmitButton } from "@/shared/ui/SubmitButton";
import { TextField } from "@/shared/ui/TextField";
import { loginSchema, type LoginFormValues, type LoginRequest } from "../authSchema";

export function LoginForm() {
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues, unknown, LoginRequest>({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit() {
    // No login API exists yet. Once it does, send the validated values here.
    setHasSubmitted(true);
  }

  return (
    // `post` keeps the password out of the URL if the form is sent before the page's script loads.
    <form
      method="post"
      noValidate
      aria-labelledby="auth-form-title"
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-8"
    >
      <div className="flex flex-col gap-5">
        <TextField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          registration={register("email")}
          error={errors.email?.message}
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          registration={register("password")}
          error={errors.password?.message}
        />
      </div>

      <div className="flex flex-col gap-3">
        <SubmitButton isSubmitting={isSubmitting}>Log in</SubmitButton>
        <p role="status" className="text-center text-sm text-black/60 empty:hidden">
          {hasSubmitted ? "Logging in isn't available yet. Please check back soon." : ""}
        </p>
      </div>
    </form>
  );
}
