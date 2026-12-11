import Image from "next/image";
import type { UseFormRegisterReturn } from "react-hook-form";
import { fieldStyles, type BookingVariant } from "./fieldStyles";

type DateFieldProps = {
  id: string;
  label: string;
  isEmpty: boolean;
  registration: UseFormRegisterReturn;
  error?: string;
  variant: BookingVariant;
};

/**
 * A native date input styled like the design: while empty it shows the label as a placeholder
 * with a calendar icon, and a click anywhere on the field opens the browser's date picker.
 */
export function DateField({ id, label, isEmpty, registration, error, variant }: DateFieldProps) {
  const errorId = `${id}-error`;
  const styles = fieldStyles[variant];

  return (
    <div className="flex w-full flex-col gap-1.5">
      <div className="relative">
        <input
          id={id}
          type="date"
          aria-label={label}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`peer relative h-[38px] w-full cursor-pointer appearance-none rounded-xl py-[9px] pr-10 pl-4 text-base leading-5 ${styles.field} ${styles.focusText} [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:size-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 ${
            isEmpty ? "text-transparent" : styles.text
          } ${error ? styles.invalidRing : ""}`}
          {...registration}
        />
        {isEmpty && (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-4 flex items-center text-base leading-5 peer-focus:hidden ${
              variant === "brand" ? "text-white" : ""
            }`}
          >
            {label}
          </span>
        )}
        <Image
          src={styles.calendar}
          alt=""
          width={16}
          height={16}
          className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2"
        />
      </div>
      {error && (
        <p id={errorId} className={`text-sm ${styles.error}`}>
          {error}
        </p>
      )}
    </div>
  );
}
