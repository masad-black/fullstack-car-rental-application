import distanceLayer from "@/assets/icons/specs/distance.svg";
import door1Layer from "@/assets/icons/specs/door-1.svg";
import door2Layer from "@/assets/icons/specs/door-2.svg";
import door3Layer from "@/assets/icons/specs/door-3.svg";
import seat1Layer from "@/assets/icons/specs/seat-1.svg";
import seat2Layer from "@/assets/icons/specs/seat-2.svg";
import type { IconPiece } from "@/shared/ui/CompositeIcon";

// 24px icons rebuilt from the vector layers of the design file, with their positions and flips.

/** Drawn upside down in the design file: render the whole icon with a vertical flip. */
export const doorIcon: readonly IconPiece[] = [
  { src: door1Layer, inset: "2.93% 2.96% 2.93% 2.92%", bleed: "-4.43%" },
  { src: door2Layer, inset: "61.77% 20.59% 14.7% 14.69%", bleed: "-17.7% -6.44%" },
  { src: door3Layer, inset: "38.23% 61.78% 50% 14.69%", bleed: "-35.41% -17.7%" },
];

export const seatIcon: readonly IconPiece[] = [
  { src: seat1Layer, inset: "3.91% 30.48% 57.03% 30.46%", bleed: "-10.67%", isFlipped: true },
  { src: seat2Layer, inset: "42.97% 16.97% 3.91% 16.94%", bleed: "-7.84% -6.3%", isFlipped: true },
];

export const distanceIcon: readonly IconPiece[] = [
  { src: distanceLayer, inset: "8.33% 8.28% 8.33% 8.29%", bleed: "-5% -4.99%" },
];
