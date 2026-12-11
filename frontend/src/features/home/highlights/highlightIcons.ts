import car0Layer from "@/assets/icons/info/car-0.svg";
import car1Layer from "@/assets/icons/info/car-1.svg";
import car2Layer from "@/assets/icons/info/car-2.svg";
import car3Layer from "@/assets/icons/info/car-3.svg";
import car4Layer from "@/assets/icons/info/car-4.svg";
import car5Layer from "@/assets/icons/info/car-5.svg";
import car6Layer from "@/assets/icons/info/car-6.svg";
import car7Layer from "@/assets/icons/info/car-7.svg";
import car8Layer from "@/assets/icons/info/car-8.svg";
import location1Layer from "@/assets/icons/info/location-1.svg";
import location2Layer from "@/assets/icons/info/location-2.svg";
import location3Layer from "@/assets/icons/info/location-3.svg";
import wallet1Layer from "@/assets/icons/info/wallet-1.svg";
import wallet2Layer from "@/assets/icons/info/wallet-2.svg";
import wallet3Layer from "@/assets/icons/info/wallet-3.svg";
import type { IconPiece } from "@/shared/ui/CompositeIcon";

// Each 64px icon is rebuilt from the vector layers of the design file, with their positions and flips.

export const locationIcon: readonly IconPiece[] = [
  { src: location1Layer, inset: "68.17% 19.85% 14.95% 19.85%", bleed: "-18.51% -5.18%", isFlipped: true },
  { src: location2Layer, inset: "72.68% 2.93% 2.93% 2.93%", bleed: "-12.81% -3.32%", isFlipped: true },
  { src: location3Layer, inset: "2.93% 25.7% 26.63% 25.7%", bleed: "-4.44% -6.43%", isFlipped: true },
];

export const carIcon: readonly IconPiece[] = [
  { src: car0Layer, inset: "67.26% 35.88% 32.74% 35.88%", bleed: "-2px -11.06%", isFlipped: true },
  { src: car1Layer, inset: "42.16% 2.93% 32.74% 2.93%", bleed: "-12.45% -3.32%", isFlipped: true },
  { src: car2Layer, inset: "67.26% 35.88% 32.74% 35.88%", bleed: "-2px -11.06%", isFlipped: true },
  { src: car3Layer, inset: "23.33% 53.14% 57.85% 46.86%", bleed: "-16.6% -2px", isFlipped: true },
  { src: car4Layer, inset: "23.33% 21.76% 57.84% 15.48%", bleed: "-16.6% -4.98%", isFlipped: true },
  { src: car5Layer, inset: "57.84% 17.05% 23.33% 64.12%", bleed: "-16.6%", isFlipped: true },
  { src: car6Layer, inset: "57.84% 64.12% 23.33% 17.05%", bleed: "-16.6%", isFlipped: true },
  { src: car7Layer, inset: "54.71% 3.25% 45.29% 92.36%", bleed: "-2px -71.19%", isFlipped: true },
  { src: car8Layer, inset: "54.71% 48.43% 45.29% 48.43%", bleed: "-2px -99.59%", isFlipped: true },
];

export const walletIcon: readonly IconPiece[] = [
  { src: wallet1Layer, inset: "10.93% 3.92% 53.91% 3.89%", bleed: "0 -3.39% -8.89% -3.39%", isFlipped: true },
  { src: wallet2Layer, inset: "18.74% 3.92% 10.94% 3.89%", bleed: "-4.44% -3.39% 0 -3.39%", isFlipped: true },
  { src: wallet3Layer, inset: "46.09% 3.92% 30.48% 64.83%", bleed: "-13.33% -10%", isFlipped: true },
];
