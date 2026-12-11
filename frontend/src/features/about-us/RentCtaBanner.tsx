import Image from "next/image";
import Link from "next/link";
import ctaTracksImage from "@/assets/about/cta-tracks.png";
import heroCarImage from "@/assets/cars/hero-car.png";
import { Container } from "@/shared/ui/Container";
import { contactDetails } from "@/shared/utils/contactDetails";

export function RentCtaBanner() {
  return (
    <section aria-labelledby="rent-cta-title">
      <Container className="py-[60px]">
        <div className="relative isolate overflow-hidden rounded-[20px] bg-brand px-6 py-12 sm:px-10 xl:h-[427px] xl:px-[86px] xl:py-[80.5px]">
          {/* Tire-track texture, exported from the design at its place in the banner. */}
          <Image
            src={ctaTracksImage}
            alt=""
            width={695}
            height={168}
            className="pointer-events-none absolute top-[23px] left-0 -z-10 max-w-none"
          />
          {/* Same photo and crop as the Home hero car. */}
          <div className="pointer-events-none absolute top-[45px] left-[609px] -z-10 hidden h-[389px] w-[671px] overflow-hidden xl:block">
            <span className="absolute top-[-12.93%] left-[-11.18%] h-[125.86%] w-[121.61%]">
              <Image src={heroCarImage} alt="" fill sizes="816px" />
            </span>
          </div>

          <div className="flex max-w-[586px] flex-col items-start gap-10 text-white">
            <div className="flex flex-col gap-6">
              <h2 id="rent-cta-title" className="text-[32px] font-bold md:text-[40px] lg:text-[36px] xl:text-[50px]">
                Looking for a car?
              </h2>
              <a href={contactDetails.phone.href} className="text-[28px] leading-[26px] font-semibold hover:underline md:text-[40px] lg:text-[36px] xl:text-[40px]">
                {contactDetails.phone.display}
              </a>
              <p className="max-w-[460px] text-base leading-6">
                Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien bibendum ullamcorper in. Diam
                tincidunt tincidunt erat
              </p>
            </div>
            <Link
              href="/#booking"
              className="flex h-10 items-center justify-center rounded-xl bg-accent px-7 font-inter text-base font-semibold text-white hover:brightness-95"
            >
              Book now
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
