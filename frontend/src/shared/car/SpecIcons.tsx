import Image, { type StaticImageData } from "next/image";
import ac1604 from "@/assets/icons/card/ac-1604.svg";
import ac1611 from "@/assets/icons/card/ac-1611.svg";
import ac1615 from "@/assets/icons/card/ac-1615.svg";
import ac1619 from "@/assets/icons/card/ac-1619.svg";
import ac1627 from "@/assets/icons/card/ac-1627.svg";
import ac1631 from "@/assets/icons/card/ac-1631.svg";
import ac1635 from "@/assets/icons/card/ac-1635.svg";
import ac1643 from "@/assets/icons/card/ac-1643.svg";
import ac1647 from "@/assets/icons/card/ac-1647.svg";
import ac1659 from "@/assets/icons/card/ac-1659.svg";
import fuelIcon from "@/assets/icons/card/fuel.svg";
import gearShiftIcon from "@/assets/icons/card/gear-shift.svg";
import { CompositeIcon, type IconPiece } from "@/shared/ui/CompositeIcon";

function SimpleSpecIcon({ src }: { src: StaticImageData }) {
  return (
    <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center">
      <Image src={src} alt="" width={22} height={22} />
    </span>
  );
}

export function GearShiftIcon() {
  return <SimpleSpecIcon src={gearShiftIcon} />;
}

export function FuelIcon() {
  return <SimpleSpecIcon src={fuelIcon} />;
}

/** Snowflake icon, rebuilt from its 13 vector layers as positioned in the design file. */
const airConditionerPieces: readonly IconPiece[] = [
  { src: ac1604, inset: "3.91% 50% 65.62% 50%", bleed: "-13.68% -1px" },
  { src: ac1604, inset: "65.63% 50% 3.91% 50%", bleed: "-13.68% -1px" },
  { src: ac1611, inset: "81.25% 40.23% 8.98% 40.23%", bleed: "-42.67% -21.33%" },
  { src: ac1615, inset: "8.98% 40.23% 81.25% 40.23%", bleed: "-42.67% -21.33%" },
  { src: ac1619, inset: "50% 65.62% 50% 3.91%", bleed: "-1px -13.68%" },
  { src: ac1619, inset: "50% 3.91% 50% 65.63%", bleed: "-1px -13.68%" },
  { src: ac1627, inset: "40.23% 8.98% 40.23% 81.25%", bleed: "-21.33% -42.67%" },
  { src: ac1631, inset: "40.23% 81.25% 40.23% 8.98%", bleed: "-21.33% -42.67%" },
  { src: ac1635, inset: "26.56% 61.13% 61.13% 26.56%", bleed: "-33.86%" },
  { src: ac1635, inset: "61.13% 26.56% 26.56% 61.13%", bleed: "-33.86%" },
  { src: ac1643, inset: "61.04% 61.04% 26.56% 26.56%", bleed: "-33.6%" },
  { src: ac1647, inset: "26.56% 26.56% 61.13% 61.13%", bleed: "-33.86%" },
  { src: ac1659, inset: "34.38% 34.37% 34.38% 34.38%", bleed: "-13.33%" },
];

export function AirConditionerIcon() {
  return <CompositeIcon pieces={airConditionerPieces} size={24} className="overflow-visible" />;
}
