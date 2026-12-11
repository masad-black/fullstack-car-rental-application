"use client";

import Image from "next/image";
import { useState } from "react";
import { CarCard, type Car } from "@/shared/car";
import { filterByGroup, vehicleGroups, type VehicleGroupId } from "./vehicleGroups";

type VehicleCatalogProps = {
  cars: readonly Car[];
};

/** Vehicle group buttons and the cars in the selected group. */
export function VehicleCatalog({ cars }: VehicleCatalogProps) {
  const [selectedGroupId, setSelectedGroupId] = useState<VehicleGroupId>("all");
  const selectedGroup = vehicleGroups.find((group) => group.id === selectedGroupId) ?? vehicleGroups[0];
  const visibleCars = filterByGroup(cars, selectedGroupId);

  return (
    <>
      <div role="group" aria-label="Vehicle group" className="flex flex-wrap justify-center gap-3 sm:gap-6">
        {vehicleGroups.map((group) => {
          const isSelected = group.id === selectedGroupId;
          return (
            <button
              key={group.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedGroupId(group.id)}
              className={`flex h-[50px] w-[148px] items-center justify-center gap-2 rounded-[50px] px-4 py-1 text-base font-medium transition-colors ${
                isSelected ? "bg-brand text-white" : "bg-[#f9f9f9] text-black hover:bg-black/5"
              }`}
            >
              {group.icon && (
                <span aria-hidden="true" className="flex size-7 shrink-0 items-center">
                  <Image src={group.icon.src} alt="" width={28} height={group.icon.height} />
                </span>
              )}
              {group.label}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {visibleCars.length === 1 ? "1 car shown" : `${visibleCars.length} cars shown`}
      </p>

      {visibleCars.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visibleCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      ) : (
        <p className="py-10 text-center text-base text-black/60">
          No {selectedGroup.pluralName} are available right now. Try another group, or call us and we&apos;ll
          find one for you.
        </p>
      )}
    </>
  );
}
