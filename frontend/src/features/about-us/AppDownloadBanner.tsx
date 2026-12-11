import Image from "next/image";
import appBannerTracksImage from "@/assets/about/app-banner-tracks.png";
import iphoneImage from "@/assets/photos/iphone.png";
import { Container } from "@/shared/ui/Container";
import { StoreBadges } from "@/shared/ui/StoreBadges";

export function AppDownloadBanner() {
  return (
    <section aria-labelledby="app-banner-title">
      <Container className="py-[60px] xl:pt-[200px]">
        <div className="relative isolate rounded-[20px] bg-brand px-6 py-12 sm:px-10 xl:h-[444px] xl:py-20 xl:pr-[136px] xl:pl-[560px]">
          {/* Tire-track texture, exported from the design at its place in the banner. */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[20px]">
            <Image
              src={appBannerTracksImage}
              alt=""
              width={911}
              height={168}
              className="absolute top-[35px] left-[385px] hidden max-w-none xl:block"
            />
          </div>

          {/* Phone mockup rising out of the top of the banner. */}
          <div aria-hidden="true" className="absolute top-[-163px] left-[169px] hidden h-[540px] w-[267px] xl:block">
            <span className="absolute top-[14px] left-4 h-[512px] w-[236px] rounded-[20px] bg-white" />
            <Image src={iphoneImage} alt="" fill sizes="267px" className="rounded-[50px] object-cover" />
          </div>

          <div className="flex max-w-[600px] flex-col gap-10">
            <div className="flex flex-col gap-10 text-white">
              <div className="flex flex-col gap-1">
                <p className="text-base uppercase">Download our app</p>
                <h2 id="app-banner-title" className="text-[32px] font-bold md:text-[40px] lg:text-[36px] xl:text-[50px]">
                  Download our app
                </h2>
              </div>
              <p className="text-base leading-6">
                Turpis morbi enim nisi pulvinar leo dui tellus. Faucibus egestas semper diam rutrum dictumst ut
                donec. Nisi nisi morbi vel in vulputate. Nulla nam eget urna fusce vulputate at risus
              </p>
            </div>
            <StoreBadges variant="light" className="flex-wrap gap-6" />
          </div>
        </div>
      </Container>
    </section>
  );
}
