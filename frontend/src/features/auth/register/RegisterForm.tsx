"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { SubmitButton } from "@/shared/ui/SubmitButton";
import { TextField } from "@/shared/ui/TextField";
import {
  passwordHint,
  registerSchema,
  type RegisterFormValues,
  type RegisterRequest,
} from "../authSchema";

export function RegisterForm() {
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues, unknown, RegisterRequest>({
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "" },
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit() {
    // No registration API exists yet. Once it does, send the validated values here.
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
          id="full-name"
          label="Full name"
          autoComplete="name"
          registration={register("fullName")}
          error={errors.fullName?.message}
        />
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
          autoComplete="new-password"
          hint={passwordHint}
          // Changing the password checks the repeated one again.
          registration={register("password", { deps: ["confirmPassword"] })}
          error={errors.password?.message}
        />
        <TextField
          id="confirm-password"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          registration={register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />
      </div>

      <div className="flex flex-col gap-3">
        <SubmitButton isSubmitting={isSubmitting}>Create account</SubmitButton>
        <p role="status" className="text-center text-sm text-black/60 empty:hidden">
          {hasSubmitted
            ? "Creating an account isn't available yet. Please check back soon."
            : ""}
        </p>
      </div>
    </form>
  );
}
