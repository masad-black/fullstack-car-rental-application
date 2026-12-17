export type NavItem = { label: string; href: string };

/** Links in the site header. */
export const navigationItems: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Vehicles", href: "/vehicles" },
  { label: "Stores", href: "/stores" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

/** A link is active on its own route and the pages under it (Vehicles on /vehicles/mercedes-sedan). */
export function isActiveNavItem(item: NavItem, pathname: string): boolean {
  if (item.href === "/") return pathname === "/";
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

/** The number to call for help with a booking. */
export const helpPhone = { display: "+996 247-1680", href: "tel:+9962471680" } as const;

/** The account buttons in the header. The primary one is filled. */
export const accountLinks: readonly (NavItem & { isPrimary: boolean })[] = [
  { label: "Log in", href: "/login", isPrimary: false },
  { label: "Sign up", href: "/register", isPrimary: true },
];
