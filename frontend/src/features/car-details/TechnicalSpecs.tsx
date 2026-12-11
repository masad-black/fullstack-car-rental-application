import type { ReactNode } from "react";
import { AirConditionerIcon, FuelIcon, GearShiftIcon } from "@/shared/car";
import { CompositeIcon } from "@/shared/ui/CompositeIcon";
import type { CarSpecs } from "./carSpecs";
import { distanceIcon, doorIcon, seatIcon } from "./specIcons";

function SpecCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex min-h-[148px] flex-col justify-center gap-5 rounded-xl bg-surface p-6">
      {icon}
      <dl className="flex flex-col gap-2 text-base">
        <dt className="font-semibold">{label}</dt>
        <dd className="text-black/60">{value}</dd>
      </dl>
    </div>
  );
}

export function TechnicalSpecs({ specs }: { specs: CarSpecs }) {
  return (
    <section aria-labelledby="specs-title" className="flex flex-col gap-10">
      <h2 id="specs-title" className="text-2xl lg:text-xl xl:text-2xl font-semibold">
        Technical Specification
      </h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        <SpecCard icon={<GearShiftIcon />} label="Gear Box" value={specs.gearbox} />
        <SpecCard icon={<FuelIcon />} label="Fuel" value={specs.fuel} />
        <SpecCard
          icon={<CompositeIcon pieces={doorIcon} size={24} className="-scale-y-100" />}
          label="Doors"
          value={String(specs.doors)}
        />
        <SpecCard
          icon={<AirConditionerIcon />}
          label="Air Conditioner"
          value={specs.hasAirConditioning ? "Yes" : "No"}
        />
        <SpecCard icon={<CompositeIcon pieces={seatIcon} size={24} />} label="Seats" value={String(specs.seats)} />
        <SpecCard icon={<CompositeIcon pieces={distanceIcon} size={24} />} label="Distance" value={specs.distance} />
      </div>
    </section>
  );
}
