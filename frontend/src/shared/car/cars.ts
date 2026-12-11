import maybachSedanImage from "@/assets/cars/maybach-sedan.png";
import mercedesSedan2Image from "@/assets/cars/mercedes-sedan-2.png";
import mercedesSedanImage from "@/assets/cars/mercedes-sedan.png";
import mercedesSportImage from "@/assets/cars/mercedes-sport.png";
import mercedesVanImage from "@/assets/cars/mercedes-van.png";
import porscheSuv2Image from "@/assets/cars/porsche-suv-2.png";
import porscheSuvImage from "@/assets/cars/porsche-suv.png";
import toyotaSedanImage from "@/assets/cars/toyota-sedan.png";
import toyotaSportImage from "@/assets/cars/toyota-sport.png";
import type { Car } from "./car";

const standardSpecs = {
  fuel: "PB 95",
  hasAirConditioning: true,
} as const;

/** Every car in the design, in the order of the Vehicles page. Replace with data from the API once it exists. */
export const cars: readonly Car[] = [
  {
    id: "mercedes-sedan",
    make: "Mercedes",
    bodyType: "Sedan",
    category: "sedan",
    pricePerDay: 25,
    transmission: "Automat",
    ...standardSpecs,
    image: { src: mercedesSedanImage, alt: "Mercedes sedan" },
  },
  {
    id: "mercedes-sport",
    make: "Mercedes",
    bodyType: "Sport",
    category: "sport",
    pricePerDay: 50,
    transmission: "Manual",
    ...standardSpecs,
    image: { src: mercedesSportImage, alt: "Mercedes sports car" },
  },
  {
    id: "mercedes-sedan-2",
    make: "Mercedes",
    bodyType: "Sedan",
    category: "sedan",
    pricePerDay: 45,
    transmission: "Automat",
    ...standardSpecs,
    image: {
      src: mercedesSedan2Image,
      alt: "Mercedes sedan",
      crop: { top: "-5.75%", left: "-10.6%", width: "121.2%", height: "111.5%" },
    },
  },
  {
    id: "porsche-suv",
    make: "Porsche",
    bodyType: "SUV",
    category: "suv",
    pricePerDay: 40,
    transmission: "Automat",
    ...standardSpecs,
    image: { src: porscheSuvImage, alt: "Porsche SUV" },
  },
  {
    id: "toyota-sedan",
    make: "Toyota",
    bodyType: "Sedan",
    category: "sedan",
    pricePerDay: 35,
    transmission: "Manual",
    ...standardSpecs,
    image: { src: toyotaSedanImage, alt: "Toyota sedan" },
  },
  {
    id: "porsche-suv-2",
    make: "Porsche",
    bodyType: "SUV",
    category: "suv",
    pricePerDay: 50,
    transmission: "Automat",
    ...standardSpecs,
    image: { src: porscheSuv2Image, alt: "Porsche SUV" },
  },
  {
    id: "mercedes-van",
    make: "Mercedes",
    bodyType: "Van",
    category: "minivan",
    pricePerDay: 50,
    transmission: "Automat",
    ...standardSpecs,
    image: { src: mercedesVanImage, alt: "Mercedes van" },
  },
  {
    id: "toyota-sport",
    make: "Toyota",
    bodyType: "Sport",
    category: "sport",
    pricePerDay: 60,
    transmission: "Manual",
    ...standardSpecs,
    image: { src: toyotaSportImage, alt: "Toyota sports car" },
  },
  {
    id: "maybach-sedan",
    make: "Maybach",
    bodyType: "Sedan",
    category: "sedan",
    pricePerDay: 70,
    transmission: "Automat",
    ...standardSpecs,
    image: { src: maybachSedanImage, alt: "Maybach sedan" },
  },
];

/** The first six cars, shown on the Home page. */
export const featuredCars: readonly Car[] = cars.slice(0, 6);

export function findCarById(id: string): Car | undefined {
  return cars.find((car) => car.id === id);
}
