import Image from "next/image";
import { Container } from "@/shared/ui/Container";
import { CitySearchForm } from "./CitySearchForm";
import newsletterTracksImage from "@/assets/decor/newsletter-tracks.png";
import newsletterCarIcon from "@/assets/decor/newsletter-car.svg";

export function NewsletterBanner() {
  return (
    <section aria-labelledby="newsletter-title">
      <Container className="py-[60px]">
        <div className="relative isolate overflow-hidden rounded-[20px] bg-brand px-6 py-12 sm:px-10 xl:h-[415px] xl:px-[86px] xl:py-[58px]">
          <Image
            src={newsletterTracksImage}
            alt=""
            width={771}
            height={168}
            className="pointer-events-none absolute top-[41px] left-0 -z-10 max-w-none"
          />
          <Image
            src={newsletterCarIcon}
            alt=""
            width={380}
            height={380}
            className="pointer-events-none absolute top-[28px] right-[74px] -z-10 hidden xl:block"
          />

          <div className="max-w-[756px]">
            <h2
              id="newsletter-title"
              className="text-[32px] leading-[1.17] font-bold text-white md:text-[40px] lg:text-[36px] xl:min-h-[160px] xl:text-[50px]"
            >
              Enjoy every mile with adorable companionship.
            </h2>
            <p className="mt-6 max-w-[550px] text-base text-white xl:mt-0">
              Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien bibendum ullamcorper
              in. Diam tincidunt tincidunt erat
            </p>
            <CitySearchForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
