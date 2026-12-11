"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  accountLinks,
  isActiveNavItem,
  navigationItems,
} from "@/shared/utils/navigation";
import { Container } from "./Container";
import { Logo } from "./Logo";

/** Log in and Sign up. They sit in the header bar, or inside the menu on phones. */
function AccountButtons({ className, onNavigate }: { className: string; onNavigate: () => void }) {
  return (
    <div className={`items-center gap-2 ${className}`}>
      {accountLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className={`flex h-10 flex-1 items-center justify-center rounded-xl px-5 font-inter text-base font-semibold whitespace-nowrap ${
            link.isPrimary
              ? "bg-brand text-white hover:brightness-110"
              : "text-brand ring-1 ring-brand ring-inset hover:bg-brand/5"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}

/**
 * One header for every screen size. The same nav list is a row on large screens
 * and a dropdown, opened by the menu button, below that.
 */
export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="relative z-20">
      <Container className="flex items-center justify-between gap-6 py-5 lg:py-7">
        <Logo />

        <nav
          id="main-menu"
          aria-label="Main"
          className={`${isMenuOpen ? "block" : "hidden"} absolute inset-x-5 top-full rounded-[20px] bg-white p-4 shadow-lg ring-1 ring-black/5 sm:inset-x-10 lg:static lg:block lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none lg:ring-0`}
        >
          <ul className="flex flex-col lg:flex-row lg:gap-2 xl:gap-5">
            {navigationItems.map((item) => {
              const isActive = isActiveNavItem(item, pathname);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={closeMenu}
                    className={`block rounded-xl px-3 py-3 font-inter text-lg whitespace-nowrap hover:bg-surface hover:text-brand lg:rounded-none lg:py-1 lg:text-base xl:text-lg lg:hover:bg-transparent ${
                      isActive ? "font-bold" : "font-medium"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <AccountButtons className="mt-3 flex sm:hidden" onNavigate={closeMenu} />
        </nav>

        <div className="flex items-center gap-4">
          <AccountButtons className="hidden sm:flex" onNavigate={closeMenu} />
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((wasOpen) => !wasOpen)}
            className="flex size-10 items-center justify-center rounded-full border border-black/10 lg:hidden"
          >
            {isMenuOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>
    </header>
  );
}
