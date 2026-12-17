import { connection } from "next/server";
import {
  carAvailability,
  findCurrentUnavailability,
  todayIsoDate,
  type CarAvailability,
  type UnavailabilityByCar,
} from "./availability";

/*
 * Both functions read at request time so a prerendered page never shows stale availability.
 * They stand in for API calls once the backend exists.
 */

/** The blocked period covering today for one car, or `null` when it can be rented. */
export async function getCarUnavailability(carId: string): Promise<CarAvailability | null> {
  await connection();
  return findCurrentUnavailability(carId, todayIsoDate()) ?? null;
}

/** Today's blocked periods for every car. */
export async function getUnavailabilityByCar(): Promise<UnavailabilityByCar> {
  await connection();
  const today = todayIsoDate();
  const byCar: UnavailabilityByCar = {};
  for (const block of carAvailability) {
    if (block.startDate <= today && today <= block.endDate) byCar[block.carId] = block;
  }
  return byCar;
}
