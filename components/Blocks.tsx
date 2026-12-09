import { site, activeLocations, locationPath, fullAddress, type Location } from "@/lib/site";
import { BookButton, CallButton, GiftCardButton } from "./Cta";
import { OpenNow } from "./OpenNow";
import { fmt } from "@/lib/hours";
import { IconPin, IconClock } from "./Icons";
import { GrainDots, SwirlDivider } from "./SwirlDivider";
import { Breadcrumbs } from "./Seo";

/** Named insurers (empty list renders nothing). */
export function InsurerList({ tone = "dark" }: { tone?: "dark" | "light" }) {
  if (!site.insurers.length) return null;
  return (
    <div>
      <p className={`text-sm font-semibold uppercase tracking-widest ${tone === "dark" ? "text-forest/70" : "text-cream/70"}`}>
        Direct billing to
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {site.insurers.map((i) => (
          <li
            key={i}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              tone === "dark" ? "bg-cream text-forest ring-1 ring-forest/15" : "bg-cream/10 text-cream ring-1 ring-cream/20"
            }`}
          >
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DirectBillingBadge({ className = "" }: { className?: string }) {
  if (!site.directBilling) return null;
  return (
    <p className={`inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-[15px] font-bold text-forest ${className}`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      </svg>
      Direct billing available
    </p>
  );
}

export function HoursList({ l, tone = "light" }: { l: Location; tone?: "light" | "dark" }) {
  if (!l.hours.length) return null;
  return (
    <div className="flex gap-3">
      <IconClock className="mt-1 h-5 w-5 shrink-0 text-gold" />
      <div>
        <OpenNow hours={l.hours} />
        <ul className={tone === "light" ? "text-cream/85" : "text-forest/80"}>
          {l.hours.map((h) => (
            <li key={h.days.join()}>
              {h.days.length > 2 ? `${h.days[0].slice(0, 3)}–${h.days[h.days.length - 1].slice(0, 3)}` : h.days.map((d) => d.slice(0, 3)).join(" & ")}
              : {fmt(h.opens)}–{fmt(h.closes)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** One card per active location: address, hours, own Book button. */
export function LocationCards() {
  const locs = activeLocations();
  return (
    <ul className={`grid gap-6 ${locs.length > 1 ? "md:grid-cols-2" : ""}`}>
      {locs.map((l) => {
        const addr = fullAddress(l);
        return (
          <li key={l.slug} data-reveal className="flex flex-col rounded-xl bg-forest p-7 text-cream shadow-soft">
            <h3 className="text-3xl">
              <a href={locationPath(l)} className="hover:text-gold">
                Massage in {l.city}
              </a>
            </h3>
            <div className="mt-4 space-y-3">
              <p className="flex gap-3">
                <IconPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
                <span>{addr || `${l.city}, ${l.province}`}</span>
              </p>
              <HoursList l={l} />
            </div>
            <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
              {l.bookingUrl ? (
                <BookButton location={l} label={`Book in ${l.city}`} />
              ) : (
                <CallButton label="Call to book" variant="primary" />
              )}
              <a href={locationPath(l)} className="btn-outline-light">
                {l.city} details
              </a>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Dark page header for every page below the homepage. */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  intro,
  location,
  children,
}: {
  crumbs: { name: string; path: string }[];
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  location?: Location;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-forest pb-16 pt-10 text-cream sm:pb-20">
      <div className="container-x">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 max-w-3xl">
          {eyebrow && <p className="eyebrow text-gold">{eyebrow}</p>}
          <h1 className="text-[2.6rem] leading-[1.05] sm:text-6xl">{title}</h1>
          {intro && <div className="mt-6 max-w-2xl text-lg text-cream/90 sm:text-xl">{intro}</div>}
          <DirectBillingBadge className="mt-6" />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {location && !location.bookingUrl ? <CallButton variant="primary" /> : <BookButton location={location} />}
            {(!location || location.bookingUrl) && <CallButton />}
          </div>
          {children}
        </div>
        <SwirlDivider tone="cream" className="mt-12 justify-start" />
      </div>
    </section>
  );
}

/** Closing CTA used at the bottom of every page. */
export function FinalCTA({
  heading = "Ready when you are.",
  location,
}: {
  heading?: string;
  location?: Location;
}) {
  return (
    <section className="bg-forest py-20 text-center text-cream sm:py-24">
      <div className="container-x" data-reveal>
        <p className="eyebrow text-gold">
          <GrainDots /> Book with {site.ownerFirstName}
        </p>
        <h2 className="h2">{heading}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-cream/80">
          Pick a time online in a minute, or call {site.phone}.{site.directBilling ? " Direct billing available." : ""}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {location && !location.bookingUrl ? <CallButton variant="primary" /> : <BookButton location={location} />}
          {(!location || location.bookingUrl) && <CallButton />}
          <GiftCardButton />
        </div>
      </div>
    </section>
  );
}

/** "First visit? Sessions start at $57." — hidden when firstVisit.fromPrice is null. */
export function FirstVisitOffer({ compact = false }: { compact?: boolean }) {
  const p = site.firstVisit.fromPrice;
  if (!p) return null;
  if (compact) {
    return (
      <p className="rounded-xl border border-gold/50 bg-gold/10 p-4 text-[15px]">
        <strong>First visit?</strong> New-client sessions start at ${p}.{" "}
        <BookButton label="See first-visit rates" variant="outline-dark" className="!min-h-0 !border-0 !p-0 !font-semibold underline" />
      </p>
    );
  }
  return (
    <div data-reveal className="flex flex-col items-center gap-4 rounded-xl bg-gold px-6 py-8 text-center text-forest sm:flex-row sm:justify-between sm:text-left">
      <div>
        <p className="font-serif text-3xl font-semibold">First visit? Sessions start at ${p}.</p>
        <p className="mt-1 text-forest/80">New-client rates are on the booking page.</p>
      </div>
      <BookButton label="Book your first visit" variant="outline-dark" className="shrink-0" />
    </div>
  );
}
