"use client";

import { useEffect, useState } from "react";
import { site, tel, primaryBookingUrl } from "@/lib/site";
import { IconExternal } from "./Icons";

export type NavItem = { href: string; label: string };

/**
 * Sticky header. Logo is rendered on the server and passed in (it checks for /public/logo.svg).
 * Nav items come from the layout, built from config — inactive locations never appear.
 */
export function Header({ logo, nav }: { logo: React.ReactNode; nav: NavItem[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const booking = primaryBookingUrl();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`sticky top-0 z-50 bg-forest transition-shadow duration-300 ${scrolled || open ? "shadow-lg" : ""}`}>
      <div className="container-x flex h-[76px] items-center justify-between gap-4">
        <a href="/" aria-label={`${site.name} home`} className="shrink-0">
          {logo}
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[15px] text-cream/90">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition hover:text-gold">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={tel}
            data-track="phone_click"
            className="hidden items-center px-2 font-bold text-cream hover:text-gold md:inline-flex"
          >
            {site.phone}
          </a>
          {site.giftCards.url && (
            <a
              href={site.giftCards.url}
              target="_blank"
              rel="noopener noreferrer"
              data-track="gift_card_click"
              className="btn-outline-light hidden !min-h-[44px] !px-4 !py-2 xl:inline-flex"
            >
              Gift Cards
            </a>
          )}
          {booking && (
            <a
              href={booking}
              target="_blank"
              rel="noopener noreferrer"
              data-track="book_click"
              data-location="calgary"
              className="btn-primary hidden !min-h-[44px] !px-5 !py-2 sm:inline-flex"
            >
              Book Now <span className="sr-only">(opens booking page in a new tab)</span>
            </a>
          )}
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-lg text-cream lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100svh-76px)] overflow-y-auto border-t border-cream/10 bg-forest lg:hidden">
          <ul className="container-x flex flex-col py-3">
            {[{ href: "/", label: "Home" }, ...nav].map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block py-3 font-serif text-2xl text-cream hover:text-gold">
                  {n.label}
                </a>
              </li>
            ))}
            {site.giftCards.url && (
              <li className="pt-2">
                <a
                  href={site.giftCards.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="gift_card_click"
                  className="btn-outline-light w-full"
                >
                  Gift Cards <IconExternal />
                </a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
