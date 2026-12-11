import Image from "next/image";
import type { UseFormRegisterReturn } from "react-hook-form";
import { fieldStyles, type BookingVariant } from "./fieldStyles";

type SelectFieldProps = {
  id: string;
  label: string;
  options: readonly string[];
  registration: UseFormRegisterReturn;
  error?: string;
  variant: BookingVariant;
};

export function SelectField({ id, label, options, registration, error, variant }: SelectFieldProps) {
  const errorId = `${id}-error`;
  const styles = fieldStyles[variant];

  return (
    <div className="flex w-full flex-col gap-1.5">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          defaultValue=""
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`h-[38px] w-full cursor-pointer appearance-none truncate rounded-xl py-[9px] pr-10 pl-4 text-base leading-5 ${styles.field} ${styles.text} ${
            error ? styles.invalidRing : ""
          }`}
          {...registration}
        >
          <option value="" disabled hidden>
            {label}
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="bg-white text-black">
              {option}
            </option>
          ))}
        </select>
        <Image
          src={styles.selectArrow}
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
