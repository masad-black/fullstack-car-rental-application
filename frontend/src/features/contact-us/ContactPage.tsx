import { BrandLogos } from "@/shared/ui/BrandLogos";
import { PageHero } from "@/shared/ui/PageHero";
import { BookingSection } from "./BookingSection";
import { ContactDetails } from "./ContactDetails";
import { LatestPosts } from "./LatestPosts";

/** The Contact Us page: every section in the order of the Figma "Contact Us" frame. */
export function ContactPage() {
  return (
    <main>
      <PageHero title="Contact Us" />
      <BookingSection />
      <ContactDetails />
      <LatestPosts />
      <BrandLogos />
    </main>
  );
}
