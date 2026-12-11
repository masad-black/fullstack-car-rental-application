import Image, { type StaticImageData } from "next/image";
import mapPinIcon from "@/assets/icons/contact/map-pin.svg";
import mailIcon from "@/assets/icons/contact/mail.svg";
import phoneOrangeIcon from "@/assets/icons/contact/phone-orange.svg";
import { contactDetails } from "@/shared/utils/contactDetails";
import {
  copyrightNotice,
  footerBlurb,
  socialLinks,
  usefulLinks,
  vehicleLinks,
  type FooterLink,
} from "@/shared/utils/footerContent";
import { ContactItem } from "./ContactItem";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { StoreBadges } from "./StoreBadges";

function OrangeIcon({
  src,
  offsetLeft = 8,
}: {
  src: StaticImageData;
  offsetLeft?: number;
}) {
  return (
    <span className="relative block size-10 shrink-0 overflow-hidden rounded-full bg-accent">
      <Image
        src={src}
        alt=""
        width={24}
        height={24}
        className="absolute top-2"
        style={{ left: offsetLeft }}
      />
    </span>
  );
}

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: readonly FooterLink[];
}) {
  return (
    <nav aria-label={title} className="xl:w-[180px]">
      <h2 className="text-xl lg:text-lg xl:text-xl font-semibold">{title}</h2>
      <ul className="mt-6 flex flex-col gap-[7px] text-base leading-5">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} className="hover:text-brand">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact">
      <Container className="flex flex-col items-center gap-20 pb-10 pt-[60px]">
        <div className="flex w-full flex-col gap-[60px]">
          <div className="grid gap-8 sm:grid-cols-2 xl:flex xl:items-center xl:justify-between">
            <Logo />
            <ContactItem
              className="xl:w-[180px]"
              label="Address"
              value={contactDetails.address}
              icon={<OrangeIcon src={mapPinIcon} />}
            />
            <ContactItem
              className="xl:w-[180px]"
              label="Email"
              value={contactDetails.email}
              // href={`mailto:${contactDetails.email}`}
              icon={<OrangeIcon src={mailIcon} offsetLeft={7.66} />}
            />
            <ContactItem
              className="xl:w-[180px]"
              label="Phone"
              value={contactDetails.phone.display}
              // href={contactDetails.phone.href}
              icon={
                <Image src={phoneOrangeIcon} alt="" width={40} height={40} />
              }
            />
          </div>

          <div className="grid gap-10 sm:grid-cols-2 xl:flex xl:justify-between">
            <div className="flex flex-col justify-between gap-6 xl:w-[280px]">
              <p className="line-clamp-4 text-xl lg:text-lg xl:text-xl leading-7 font-semibold">
                {footerBlurb}
              </p>
              <ul className="flex items-center gap-5">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      aria-label={link.label}
                      className="block hover:opacity-70"
                    >
                      <Image src={link.icon} alt="" width={24} height={24} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <LinkColumn title="Useful links" links={usefulLinks} />
            <LinkColumn title="Vehicles" links={vehicleLinks} />

            <div className="xl:w-[180px]">
              <h2 className="text-xl lg:text-lg xl:text-xl font-semibold">Download App</h2>
              <StoreBadges variant="footer" className="mt-6 flex-col gap-6" />
            </div>
          </div>
        </div>

        <p className="font-inter text-sm text-black/50">{copyrightNotice}</p>
      </Container>
    </footer>
  );
}
