"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  accountLinks,
  isActiveNavItem,
  navigationItems,
} from "@/shared/utils/navigation";
import { Container } from "./Container";
import { Logo } from "./Logo";

/** Matches Tailwind's `lg`: from here the nav is a row in the bar and the drawer is not used. */
const desktopQuery = "(min-width: 1024px)";

/** Log in and Sign up. They sit in the header bar above 768px, and inside the menu at 768px and below. */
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
 * One header for every screen size. The same nav list is a row on large screens,
 * and below that a drawer that slides in from the right when the menu button is pressed.
 */
export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    // The drawer is not used on large screens, so close it if the window grows past `lg`.
    const desktop = window.matchMedia(desktopQuery);
    function handleDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) setIsMenuOpen(false);
    }

    const menuButton = menuButtonRef.current;
    const nav = navRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    window.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleDesktopChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleDesktopChange);
      // Give focus back to the button that opened the menu if it is still in the closing drawer.
      const active = document.activeElement;
      if (!active || active === document.body || nav?.contains(active)) menuButton?.focus();
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="relative z-20">
      <Container className="flex items-center justify-between gap-6 py-5 lg:py-7">
        <Logo />

        {/* Backdrop behind the drawer; fades in and closes the menu when clicked. */}
        <div
          aria-hidden="true"
          onClick={closeMenu}
          className={`fixed inset-0 z-30 bg-black/40 transition-[opacity,visibility] duration-300 motion-reduce:transition-none lg:hidden ${
            isMenuOpen ? "visible opacity-100" : "invisible opacity-0"
          }`}
        />

        <nav
          ref={navRef}
          id="main-menu"
          aria-label="Main"
          className={`fixed inset-y-0 right-0 z-40 flex w-[min(20rem,85vw)] flex-col overflow-y-auto bg-white p-5 shadow-2xl motion-reduce:transition-none sm:p-6 lg:visible lg:static lg:z-auto lg:w-auto lg:translate-x-0 lg:flex-row lg:overflow-visible lg:bg-transparent lg:p-0 lg:shadow-none lg:transition-none ${
            // Visible at once when opening (so focus can move in); hidden only after the slide-out ends.
            isMenuOpen
              ? "visible translate-x-0 [transition:translate_300ms_ease-out,visibility_0s]"
              : "invisible translate-x-full [transition:translate_300ms_ease-out,visibility_0s_300ms]"
          }`}
        >
          <div className="mb-6 flex items-center justify-between gap-4 lg:hidden">
            <div onClick={closeMenu}>
              <Logo />
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-black/10"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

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
                      isActive ? "bg-surface font-bold text-brand lg:bg-transparent lg:text-black" : "font-medium"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <AccountButtons
            className="mt-6 flex border-t border-black/5 pt-6 min-[769px]:hidden"
            onNavigate={closeMenu}
          />
        </nav>

        <div className="flex items-center gap-4">
          <AccountButtons className="hidden min-[769px]:flex" onNavigate={closeMenu} />
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="main-menu"
            aria-label="Open menu"
            onClick={() => setIsMenuOpen(true)}
            className="flex size-10 items-center justify-center rounded-full border border-black/10 lg:hidden"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </Container>
    </header>
  );
}
