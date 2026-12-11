import type { ReactNode } from "react";

type SubmitButtonProps = {
  children: ReactNode;
  isSubmitting?: boolean;
};

/** The full-width orange button that submits a form. Disabled while the form is being sent. */
export function SubmitButton({ children, isSubmitting = false }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className="flex h-10 w-full items-center justify-center rounded-xl bg-accent px-7 font-inter text-base font-semibold text-white hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {children}
    </button>
  );
}
