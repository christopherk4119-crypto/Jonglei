import { site, activeLocations, locationPath, fullAddress, cityList } from "@/lib/site";
import { fmt } from "@/lib/hours";
import { BookButton, CallButton, GiftCardButton } from "./Cta";
import { DirectBillingBadge } from "./Blocks";
import { IconPin, IconClock } from "./Icons";
import { SwirlDivider } from "./SwirlDivider";

/** Homepage hero. Everything a visitor needs to decide is above the fold. */
export function Hero() {
  const locs = activeLocations();
  return (
    <section id="top" className="relative isolate overflow-hidden bg-forest pb-14 pt-14 sm:pt-20">
      {/* soft brand glow instead of a stock photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_10%,rgba(201,160,74,0.18),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(221,227,211,0.08),transparent_50%)]"
      />
      <div className="container-x">
        <div className="max-w-3xl text-cream">
          <p className="eyebrow text-gold">{site.jobTitle} · {cityList()}</p>
          <h1 className="text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.25rem]">
            {site.name}: massage therapy in {cityList()}.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-cream/90 sm:text-xl">
            Hands-on care for the tension, stress and aches you&rsquo;ve been carrying, from {site.ownerFirstName}, a{" "}
            {site.jobTitle}. I offer Swedish, therapeutic, deep tissue and hot stone massage plus cupping. See all{" "}
            <a href="/services" className="font-semibold text-gold underline underline-offset-4 hover:text-cream">
              massage services and prices
            </a>
            .
          </p>

          <DirectBillingBadge className="mt-7 text-base sm:text-lg" />

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookButton className="text-lg" />
            <CallButton className="text-lg" />
            <GiftCardButton className="text-lg" />
          </div>

          {/* Address + hours visible without a click */}
          <ul className={`mt-10 grid gap-4 text-[15px] ${locs.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {locs.map((l) => (
              <li key={l.slug} className="rounded-xl border border-cream/15 p-4">
                <a href={locationPath(l)} className="font-serif text-2xl font-semibold hover:text-gold">
                  {l.city}
                </a>
                <p className="mt-1 flex gap-2 text-cream/85">
                  <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {fullAddress(l) || `${l.city}, ${l.province}`}
                </p>
                {l.hours.length > 0 && (
                  <p className="mt-1 flex gap-2 text-cream/85">
                    <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {l.hours.map((h) => `${h.days.map((d) => d.slice(0, 3)).join(", ")} ${fmt(h.opens)}–${fmt(h.closes)}`).join(" · ")}
                  </p>
                )}
              </li>
            ))}
          </ul>

          <SwirlDivider tone="cream" className="mt-12 justify-start" />
        </div>
      </div>
    </section>
  );
}
