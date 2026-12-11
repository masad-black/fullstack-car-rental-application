import Image, { type StaticImageData } from "next/image";
import clockIcon from "@/assets/icons/contact/clock-large.svg";
import mailIcon from "@/assets/icons/contact/mail-large.svg";
import mapPinIcon from "@/assets/icons/contact/map-pin-large.svg";
import phoneIcon from "@/assets/icons/contact/phone-large.svg";
import { ContactItem } from "@/shared/ui/ContactItem";
import { Container } from "@/shared/ui/Container";
import { contactDetails } from "@/shared/utils/contactDetails";

function OrangeIcon({ src, offsetLeft = 18 }: { src: StaticImageData; offsetLeft?: number }) {
  return (
    <span className="relative block size-16 shrink-0 overflow-hidden rounded-full bg-accent">
      <Image src={src} alt="" width={28} height={28} className="absolute top-[18px]" style={{ left: offsetLeft }} />
    </span>
  );
}

export function ContactDetails() {
  return (
    <section aria-label="Contact details">
      <Container className="py-[60px]">
        <ul className="grid gap-8 sm:grid-cols-2 xl:flex xl:items-center xl:justify-between">
          <li>
            <ContactItem size="large" label="Address" value={contactDetails.address} icon={<OrangeIcon src={mapPinIcon} />} />
          </li>
          <li>
            <ContactItem
              size="large"
              label="Email"
              value={contactDetails.email}
              href={`mailto:${contactDetails.email}`}
              icon={<OrangeIcon src={mailIcon} offsetLeft={17.67} />}
            />
          </li>
          <li>
            <ContactItem
              size="large"
              label="Phone"
              value={contactDetails.phone.display}
              href={contactDetails.phone.href}
              icon={<OrangeIcon src={phoneIcon} offsetLeft={18.34} />}
            />
          </li>
          <li>
            <ContactItem
              size="large"
              label="Opening hours"
              value={contactDetails.openingHours}
              icon={<OrangeIcon src={clockIcon} />}
            />
          </li>
        </ul>
      </Container>
    </section>
  );
}
