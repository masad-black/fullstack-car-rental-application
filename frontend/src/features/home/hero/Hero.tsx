import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/shared/ui/Container";
import heroTracksImage from "@/assets/decor/hero-tracks.png";
import heroCarImage from "@/assets/cars/hero-car.png";

type HeroProps = {
  /** The booking form, composed in by the page. */
  bookingForm: ReactNode;
};

export function Hero({ bookingForm }: HeroProps) {
  return (
    <section id="home" aria-labelledby="hero-title">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[40px] bg-brand px-6 py-10 sm:px-10 sm:py-14 lg:py-10 xl:min-h-[660px] xl:px-[72px] xl:py-[78.5px]">
          {/* Tire-track texture, exported from the design at the panel's full size (660px, rounded corners baked in).
              Below xl the panel is taller than the image, so its bottom fades out to hide the corners. */}
          <Image
            src={heroTracksImage}
            alt=""
            width={1296}
            height={660}
            className="pointer-events-none absolute top-0 left-0 -z-10 h-[660px] w-[1296px] max-w-none max-xl:[mask-image:linear-gradient(to_bottom,black_70%,transparent_92%)] xl:rounded-[40px]"
          />

          <div className="flex flex-col gap-10 max-[769px]:gap-6 xl:flex-row xl:gap-11">
            <div className="relative z-10 flex flex-col items-start xl:max-w-[686px] xl:flex-1 xl:pt-[90px]">
              <h1
                id="hero-title"
                className="text-[40px] leading-[1.17] font-bold text-white sm:text-5xl lg:text-[44px] xl:text-[60px]"
              >
                Experience the road like never before
              </h1>
              <p className="mt-7 max-w-[464px] text-base text-white">
                Aliquam adipiscing velit semper morbi. Purus non eu cursus
                porttitor tristique et gravida. Quis nunc interdum gravida
                ullamcorper
              </p>
              <a
                href="/vehicles"
                className="mt-8 flex h-10 items-center justify-center rounded-xl bg-accent px-7 font-inter text-base font-semibold text-white hover:brightness-95"
              >
                View all cars
              </a>
            </div>

            {/* The photo has empty space above and below the car; at 768px and below the negative margins
                (a share of the width, so they scale with the photo) pull the text and form closer. */}
            <div className="relative mx-auto aspect-[698/418] w-full max-w-[698px] overflow-hidden max-[769px]:-mt-[6%] max-[769px]:-mb-[8%] lg:-mt-28 lg:-mb-16 xl:absolute xl:top-[243px] xl:left-[344.5px] xl:m-0 xl:w-[698px]">
              <span className="absolute top-[-12.93%] left-[-11.18%] h-[125.86%] w-[121.61%]">
                <Image
                  src={heroCarImage}
                  alt="Blue hatchback"
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 1280px) 849px, 100vw"
                />
              </span>
            </div>

            {bookingForm}
          </div>
        </div>
      </Container>
    </section>
  );
}
