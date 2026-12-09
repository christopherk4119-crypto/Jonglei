import {
  site,
  mailto,
  tel,
  year,
  activeLocations,
  locationPath,
  servicePath,
  fullAddress,
} from "@/lib/site";
import { fmt } from "@/lib/hours";
import { Logo } from "./Logo";

/** NAP block reads straight from config so it matches the Google profile exactly. */
export function Footer() {
  const locs = activeLocations();
  const social = [
    { label: "Facebook", url: site.social.facebook },
    { label: "Instagram", url: site.social.instagram },
  ].filter((s) => s.url);

  return (
    <footer className="bg-forest-deep pb-28 pt-16 text-cream md:pb-12">
      <div className="container-x grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-cream/75">
            {site.jobTitle} {site.ownerFirstName} Diing. Massage therapy in {locs.map((l) => l.city).join(" & ")}.
          </p>
          <p className="mt-4">
            <a href={tel} data-track="phone_click" className="text-xl font-bold hover:text-gold">
              {site.phone}
            </a>
          </p>
          {site.email && (
            <p>
              <a href={mailto} className="break-all hover:text-gold">
                {site.email}
              </a>
            </p>
          )}
        </div>

        {locs.map((l) => (
          <div key={l.slug} className="space-y-1 text-cream/85">
            <p className="font-semibold text-cream">
              <a href={locationPath(l)} className="hover:text-gold">
                {site.name} — {l.city}
              </a>
            </p>
            <p>{fullAddress(l) || `${l.city}, ${l.province}`}</p>
            {l.hours.map((h) => (
              <p key={h.days.join()}>
                {h.days.map((d) => d.slice(0, 3)).join(", ")}: {fmt(h.opens)}–{fmt(h.closes)}
              </p>
            ))}
            {l.bookingUrl && (
              <p>
                <a
                  href={l.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="book_click"
                  data-location={l.slug}
                  className="text-gold hover:underline"
                >
                  Book in {l.city}
                </a>
              </p>
            )}
          </div>
        ))}

        <nav aria-label="Footer">
          <p className="font-semibold">Explore</p>
          <ul className="mt-2 space-y-1 text-cream/85">
            {[
              { href: "/services", label: "Massage services" },
              { href: "/about", label: `About ${site.ownerFirstName}` },
              { href: "/contact", label: "Contact & FAQ" },
              ...(site.giftCards.url ? [{ href: "/gift-cards", label: "Gift cards" }] : []),
              { href: "/privacy", label: "Privacy" },
              { href: "/terms", label: "Terms" },
            ].map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-block py-1 hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
            {social.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:text-gold">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-x mt-12 border-t border-cream/10 pt-6 text-sm text-cream/60">
        <p>
          {site.services.map((s, i) => (
            <span key={s.slug}>
              {i > 0 && " · "}
              <a href={servicePath(s)} className="hover:text-gold">
                {s.name}
              </a>
            </span>
          ))}
        </p>
        <p className="mt-3">
          © {year} {site.name}, Alberta. Formerly {site.previousName}.
        </p>
      </div>
    </footer>
  );
}
