import type { StaticImageData } from "next/image";
import facebookIcon from "@/assets/icons/social/facebook.svg";
import instagramIcon from "@/assets/icons/social/instagram.svg";
import xIcon from "@/assets/icons/social/x.svg";
import youtubeIcon from "@/assets/icons/social/youtube.svg";
import { PLACEHOLDER_HREF } from "./links";

export type FooterLink = {
  label: string;
  href: string;
};

export const usefulLinks: readonly FooterLink[] = [
  { label: "About us", href: "/about" },
  { label: "Contact us", href: "/contact" },
  { label: "Gallery", href: PLACEHOLDER_HREF },
  { label: "Blog", href: PLACEHOLDER_HREF },
  { label: "F.A.Q", href: PLACEHOLDER_HREF },
];

export const vehicleLinks: readonly FooterLink[] = [
  { label: "Sedan", href: "/vehicles" },
  { label: "Cabriolet", href: "/vehicles" },
  { label: "Pickup", href: "/vehicles" },
  { label: "Minivan", href: "/vehicles" },
  { label: "SUV", href: "/vehicles" },
];

export const socialLinks: readonly (FooterLink & { icon: StaticImageData })[] =
  [
    { label: "Facebook", href: PLACEHOLDER_HREF, icon: facebookIcon },
    { label: "Instagram", href: PLACEHOLDER_HREF, icon: instagramIcon },
    { label: "X", href: PLACEHOLDER_HREF, icon: xIcon },
    { label: "YouTube", href: PLACEHOLDER_HREF, icon: youtubeIcon },
  ];

export const footerBlurb =
  "Faucibus faucibus pellentesque dictum turpis. Id pellentesque turpis massa a id iaculis lorem turpis euismod. Purus at quisque integer sit. Libero quis sapien tempus pellentesque netus leo feugiat augue ut. Sollicitudin vitae dictum sed vulputate.";

export const copyrightNotice =
  "© Copyright Car Rental 2026 | All Rights Reserved";
