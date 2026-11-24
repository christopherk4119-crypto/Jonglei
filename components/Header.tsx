"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { IconPin, IconExternal } from "./Icons";
import { site } from "@/lib/site";

const nav = [
  { href: "#top", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#featured", label: "Swedish Massage" },
  { href: "#story", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "bg-forest/95 shadow-lg backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[76px] items-center justify-between gap-4">
        <a href="#top" aria-label={`${site.name} home`} className="shrink-0">
          <Logo />
        </a>

        {/* Centre trust badge (desktop). No phone yet, so the badge carries location. */}
        <div className="hidden items-center gap-2 rounded-full border border-cream/25 px-4 py-1.5 text-sm text-cream lg:flex">
          <IconPin className="h-4 w-4 text-gold" />
          Serving {site.location.city}, {site.location.region}
          {site.phone && (
            <a href={`tel:${site.phone.tel}`} className="ml-2 font-bold">
              {site.phone.display}
            </a>
          )}
        </div>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6 text-[15px] text-cream/90">
            {nav.slice(1).map((n) => (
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
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden !min-h-[44px] !px-5 !py-2 sm:inline-flex"
          >
            Book Now <span className="sr-only">(opens Vagaro in a new tab)</span>
          </a>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-lg text-cream md:hidden"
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
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-cream/10 bg-forest md:hidden">
          <ul className="container-x flex flex-col py-3">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-serif text-2xl text-cream hover:text-gold"
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li className="pb-3 pt-2">
              <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                Book Now <IconExternal />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
