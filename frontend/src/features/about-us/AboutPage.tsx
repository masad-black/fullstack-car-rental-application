import { AboutFeatures } from "./AboutFeatures";
import { AboutStats } from "./AboutStats";
import { AppDownloadBanner } from "./AppDownloadBanner";
import { Faq } from "./Faq";
import { RentCtaBanner } from "./RentCtaBanner";
import { RoadMemories } from "./RoadMemories";
import { Testimonials } from "./Testimonials";
import { VideoCover } from "./VideoCover";
import { PageHero } from "@/shared/ui/PageHero";

/** The About Us page: every section in the order of the Figma "About Us" frame. */
export function AboutPage() {
  return (
    <main>
      <PageHero title="About Us" />
      <AboutFeatures />
      <VideoCover />
      <AboutStats />
      <RoadMemories />
      <AppDownloadBanner />
      <Testimonials />
      <Faq />
      <RentCtaBanner />
    </main>
  );
}
