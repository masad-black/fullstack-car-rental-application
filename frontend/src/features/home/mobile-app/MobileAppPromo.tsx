import Image from "next/image";
import { Container } from "@/shared/ui/Container";
import { StoreBadges } from "@/shared/ui/StoreBadges";
import iphoneImage from "@/assets/photos/iphone.png";

// Two phone mockups on a 438 × 583 canvas, positioned as in the design (percentages keep them scaling together).
const phoneSize = "w-[60.96%] h-[92.62%]";

export function MobileAppPromo() {
  return (
    <section aria-labelledby="app-title" className="overflow-hidden">
      <Container className="py-[45px]">
        <div className="flex flex-col items-center gap-12 xl:flex-row xl:gap-[99px] xl:pl-[86px]">
          <div className="flex w-full max-w-[536px] flex-col items-start gap-[60px]">
            <div className="flex flex-col gap-10">
              <h2
                id="app-title"
                className="text-[clamp(16px,5.5vw,32px)] leading-[1.17] font-bold xl:text-[44px]"
              >
                Download mobile app
              </h2>
              <p className="text-base leading-6 text-black/60">
                Imperdiet ut tristique viverra nunc. Ultrices orci vel auctor cursus turpis nibh
                placerat massa. Fermentum urna ut at et in. Turpis aliquet cras hendrerit enim
                condimentum. Condimentum interdum risus bibendum urna
              </p>
            </div>
            <StoreBadges variant="promo" className="flex-wrap gap-x-10 gap-y-4" />
          </div>

          <div aria-hidden="true" className="relative aspect-[438/583] w-full max-w-[438px] shrink-0">
            <div className={`absolute top-0 left-[39.04%] ${phoneSize}`}>
              <div className="absolute top-[2.78%] left-[5.99%] h-[94.35%] w-[88.01%] rounded-[20px] bg-white" />
              <Image src={iphoneImage} alt="" fill sizes="267px" className="object-cover" />
            </div>
            <div className={`absolute top-[7.29%] left-0 ${phoneSize}`}>
              <div className="absolute top-[2.59%] left-[5.99%] h-[94.81%] w-[88.39%] rounded-[20px] bg-white" />
              <Image
                src={iphoneImage}
                alt=""
                fill
                sizes="267px"
                className="rounded-[50px] object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
