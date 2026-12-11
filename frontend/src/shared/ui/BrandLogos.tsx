import Image from "next/image";
import audiLogo from "@/assets/logos/audi.svg";
import bmwLogo from "@/assets/logos/bmw.svg";
import fordLogo from "@/assets/logos/ford.svg";
import jeepLayer1 from "@/assets/logos/jeep-1.svg";
import jeepLayer2 from "@/assets/logos/jeep-2.svg";
import jeepLayer3 from "@/assets/logos/jeep-3.svg";
import jeepLayer4 from "@/assets/logos/jeep-4.svg";
import jeepLayer5 from "@/assets/logos/jeep-5.svg";
import jeepLayer6 from "@/assets/logos/jeep-6.svg";
import mercedesLogo from "@/assets/logos/mercedes.svg";
import toyotaLogo from "@/assets/logos/toyota.svg";
import { CompositeIcon, type IconPiece } from "@/shared/ui/CompositeIcon";
import { Container } from "@/shared/ui/Container";

/** The Jeep wordmark, rebuilt from its vector layers as positioned (and flipped) in the design file. */
const jeepPieces: readonly IconPiece[] = [
  { src: jeepLayer1, inset: "23.04% 0.05% 0.12% 75.92%", bleed: "0", isFlipped: true },
  { src: jeepLayer2, inset: "0.12% 74.43% 18.24% 0.05%", bleed: "0", isFlipped: true },
  { src: jeepLayer3, inset: "22.38% 50.09% 17.15% 27.03%", bleed: "0", isFlipped: true },
  { src: jeepLayer4, inset: "22.38% 25.75% 17.15% 51.37%", bleed: "0", isFlipped: true },
  { src: jeepLayer5, inset: "84.8% 0.44% 3.11% 94.69%", bleed: "0", isFlipped: true },
  { src: jeepLayer6, inset: "87.53% 1.9% 6.06% 96.25%", bleed: "0", isFlipped: true },
];

const logos = [
  { name: "Toyota", src: toyotaLogo, width: 82, height: 54 },
  { name: "Ford", src: fordLogo, width: 111.5, height: 44 },
  { name: "Mercedes-Benz", src: mercedesLogo, width: 52.25, height: 51.3 },
  { name: "Jeep", src: null, width: 109, height: 44 },
  { name: "BMW", src: bmwLogo, width: 55, height: 54 },
  { name: "Audi", src: audiLogo, width: 124, height: 42 },
] as const;

export function BrandLogos() {
  return (
    <section aria-labelledby="brands-title">
      <Container className="py-[60px]">
        <div className="rounded-[40px] bg-surface px-6 py-10 sm:px-10 sm:py-[60px]">
          <h2 id="brands-title" className="sr-only">
            Car brands we rent
          </h2>
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-10 lg:justify-between lg:gap-x-6">
            {logos.map((logo) => (
              <li key={logo.name} className="flex shrink-0 items-center">
                {logo.src ? (
                  <Image src={logo.src} alt={logo.name} width={logo.width} height={logo.height} />
                ) : (
                  <>
                    <CompositeIcon pieces={jeepPieces} size={logo.width} height={logo.height} />
                    <span className="sr-only">{logo.name}</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
