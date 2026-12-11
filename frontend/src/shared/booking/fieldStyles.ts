import type { StaticImageData } from "next/image";
import calendarLightIcon from "@/assets/icons/calendar-light.svg";
import calendarIcon from "@/assets/icons/calendar.svg";
import selectArrowLightIcon from "@/assets/icons/select-arrow-light.svg";
import selectArrowIcon from "@/assets/icons/select-arrow.svg";

/** `light`: white card with gray fields (Home). `brand`: purple card with lighter purple fields (Contact Us). */
export type BookingVariant = "light" | "brand";

type FieldStyle = {
  /** Background and color scheme. */
  field: string;
  /** Text color, applied only when the field shows a value (an empty date field hides its mask). */
  text: string;
  /** Text color while the field has focus or a value. */
  focusText: string;
  error: string;
  invalidRing: string;
  selectArrow: StaticImageData;
  calendar: StaticImageData;
};

export const fieldStyles: Record<BookingVariant, FieldStyle> = {
  light: {
    field: "bg-surface",
    text: "text-black",
    focusText: "focus:text-black",
    error: "text-red-700",
    invalidRing: "ring-1 ring-red-600",
    selectArrow: selectArrowIcon,
    calendar: calendarIcon,
  },
  brand: {
    field: "bg-[#694be3] [color-scheme:dark]",
    text: "text-white",
    focusText: "focus:text-white",
    error: "font-medium text-white",
    invalidRing: "ring-2 ring-accent",
    selectArrow: selectArrowLightIcon,
    calendar: calendarLightIcon,
  },
};
