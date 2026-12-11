import { CarListSection, featuredCars } from "@/shared/car";
import { BookingForm } from "@/shared/booking";
import { FactsBanner } from "./facts/FactsBanner";
import { Hero } from "./hero/Hero";
import { Highlights } from "./highlights/Highlights";
import { HowItWorks } from "./how-it-works/HowItWorks";
import { MobileAppPromo } from "./mobile-app/MobileAppPromo";
import { NewsletterBanner } from "./newsletter/NewsletterBanner";

/** The Home page: every section in the order of the Figma "Homepage" frame. */
export function HomePage() {
  return (
    <main>
      <Hero bookingForm={<BookingForm />} />
      <Highlights />
      <HowItWorks />
      <CarListSection id="vehicles" title="Choose the car that suits you" cars={featuredCars} />
      <FactsBanner />
      <MobileAppPromo />
      <NewsletterBanner />
    </main>
  );
}
