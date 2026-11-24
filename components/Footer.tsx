import { site, mailto, year } from "@/lib/site";
import { Logo } from "./Logo";

const links = [
  { href: "#top", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#featured", label: "Swedish Massage" },
  { href: "#story", label: "About" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-forest-deep pb-28 pt-16 text-cream md:pb-12">
      <div className="container-x grid gap-10 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-cream/75">{site.descriptor}.</p>
          <p className="mt-1 font-serif text-lg italic text-cream/90">{site.tagline}</p>
        </div>
        <div className="space-y-2 text-cream/85">
          <p className="font-semibold text-cream">Contact</p>
          {site.phone && (
            <p>
              <a href={`tel:${site.phone.tel}`} className="font-semibold hover:text-gold">
                {site.phone.display}
              </a>
            </p>
          )}
          <p>
            <a href={mailto} className="break-all hover:text-gold">
              {site.email}
            </a>
          </p>
          <p>
            {site.location.city}, {site.location.region}
          </p>
          <p>{site.hours ? site.hours.map((h) => `${h.days} ${h.hours}`).join(" · ") : "By appointment"}</p>
          <p>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
              Book on Vagaro
            </a>
          </p>
          {site.social.map((s) => (
            <p key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                {s.label}
              </a>
            </p>
          ))}
        </div>
        <nav aria-label="Footer">
          <p className="font-semibold">Explore</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-cream/85">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-block py-1.5 hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-x mt-12 border-t border-cream/10 pt-6 text-sm text-cream/60">
        <p>{site.services.map((s) => s.name).join(" · ")}</p>
        <p className="mt-3">
          © {year} {site.name}, {site.location.city}, {site.location.regionName}
        </p>
      </div>
    </footer>
  );
}
