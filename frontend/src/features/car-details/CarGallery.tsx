import Image from "next/image";
import interior1Image from "@/assets/photos/gallery/interior-1.png";
import interior2Image from "@/assets/photos/gallery/interior-2.png";
import interior3Image from "@/assets/photos/gallery/interior-3.png";
import type { Car } from "@/shared/car";

/** Interior photos from the design, shown for every car until the API supplies photos per car. */
const interiorPhotos = [
  { src: interior1Image, alt: "Dashboard and steering wheel" },
  { src: interior2Image, alt: "Front seats" },
  { src: interior3Image, alt: "Interior details" },
];

export function CarGallery({ car }: { car: Car }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="relative h-[200px] w-full sm:h-[303px]">
        <Image
          src={car.image.src}
          alt={car.image.alt}
          fill
          preload
          sizes="(min-width: 1280px) 636px, 90vw"
          className="object-contain"
        />
      </div>
      <ul className="grid grid-cols-3 gap-3 sm:flex sm:gap-6">
        {interiorPhotos.map((photo) => (
          <li key={photo.alt} className="relative aspect-[7/5] overflow-hidden rounded-xl sm:h-[100px] sm:w-[140px]">
            <Image src={photo.src} alt={photo.alt} fill sizes="140px" className="object-cover" />
          </li>
        ))}
      </ul>
    </div>
  );
}
