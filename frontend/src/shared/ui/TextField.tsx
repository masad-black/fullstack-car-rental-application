"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

type TextFieldProps = {
  id: string;
  label: string;
  /** `password` adds a button that shows or hides the typed text. */
  type?: "text" | "email" | "password";
  autoComplete: string;
  registration: UseFormRegisterReturn;
  error?: string;
  /** Shown under the field until there is an error to show instead. */
  hint?: string;
};

/** A labelled text input for React Hook Form, styled like the booking form's fields. */
export function TextField({
  id,
  label,
  type = "text",
  autoComplete,
  registration,
  error,
  hint,
}: TextFieldProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const isPassword = type === "password";
  const message = error ?? hint;
  const messageId = `${id}-message`;

  return (
    <div className="flex w-full flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={isPassword && isPasswordVisible ? "text" : type}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={`h-11 w-full rounded-xl bg-surface pl-4 text-base text-black ring-1 ${
            isPassword ? "pr-12" : "pr-4"
          } ${error ? "ring-red-600" : "ring-black/10"}`}
          {...registration}
        />
        {isPassword && (
          <button
            type="button"
            aria-label={`${isPasswordVisible ? "Hide" : "Show"} ${label.toLowerCase()}`}
            aria-controls={id}
            onClick={() => setIsPasswordVisible((wasVisible) => !wasVisible)}
            className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-xl text-black/60 hover:text-brand"
          >
            {isPasswordVisible ? (
              <EyeOff size={20} aria-hidden="true" />
            ) : (
              <Eye size={20} aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {message && (
        <p id={messageId} className={`text-sm ${error ? "text-red-700" : "text-black/60"}`}>
          {message}
        </p>
      )}
    </div>
  );
}
