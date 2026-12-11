import fs from "node:fs";
import path from "node:path";
import {
  site,
  activeLocations,
  locationPath,
  servicePath,
  fullAddress,
  fromPrice,
  money,
  cityList,
  tel,
  type Service,
} from "@/lib/site";
import { BookButton, CallButton, GiftCardButton } from "./Cta";
import { HoursList, InsurerList } from "./Blocks";
import { BrandImage } from "./BrandImage";
import { GrainDots } from "./SwirlDivider";
import { storyFull } from "./Story";

/**
 * Homepage "Bold Split" direction (option D from the design canvas).
 * Every fact comes from lib/site.ts; a missing fact hides its block rather than showing a placeholder.
 */

/** Hero: forest left with the H1 and Book Now; gold right panel with first-visit price, phone, direct billing. */
export function SplitHero() {
  const fv = site.firstVisit.fromPrice;
  return (
    <section id="top" className="flex flex-col lg:flex-row lg:min-h-[calc(100svh-76px)]">
      <div className="flex flex-1 basis-[60%] flex-col justify-center bg-forest px-5 py-16 text-cream sm:px-8 sm:py-20 lg:px-16 xl:px-20">
        <div className="max-w-3xl">
          <p className="eyebrow text-gold">
            <GrainDots /> {site.jobTitle}
          </p>
          <h1 className="text-[2.75rem] leading-[1] sm:text-6xl lg:text-[4.75rem] xl:text-[5.5rem]">
            {site.name}: massage therapy in {cityList()}.
          </h1>
          <p className="mt-7 max-w-xl text-lg text-cream/90 sm:text-xl">
            I&rsquo;m {site.ownerFirstName}, a {site.jobTitle}. Hands-on care for the tension you&rsquo;ve been carrying.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BookButton className="text-lg" />
            <a href="/services" className="btn-outline-light text-lg">
              See services &amp; prices
            </a>
            <GiftCardButton className="text-lg" />
          </div>
        </div>
      </div>

      <div className="flex basis-[40%] flex-col justify-center gap-8 bg-gold px-5 py-14 text-forest sm:px-8 lg:px-12 xl:px-14">
        {fv != null && (
          <>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em]">New clients</p>
              <p className="mt-1 font-serif text-6xl font-semibold leading-none tracking-tight xl:text-7xl">
                From {money(fv)}
              </p>
              <p className="mt-2 text-lg">for your first visit</p>
            </div>
            <hr className="border-forest/30" />
          </>
        )}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em]">Call to book</p>
          <a
            href={tel}
            data-track="phone_click"
            className="mt-1 inline-block font-serif text-4xl font-semibold tracking-tight underline-offset-4 hover:underline xl:text-5xl"
          >
            {site.phone}
          </a>
        </div>
        {site.directBilling && (
          <>
            <hr className="border-forest/30" />
            <p className="flex items-center gap-2 text-lg font-semibold">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
              Direct billing available
            </p>
          </>
        )}
      </div>
    </section>
  );
}

/** Short pressure/feel label and tile colour per service. Labels are design copy, not claims. */
const feel: Record<string, { label: string; tone: "forest" | "soft" | "gold" }> = {
  "swedish-massage": { label: "Relaxing", tone: "forest" },
  "hot-stone-massage": { label: "Warm", tone: "forest" },
  "therapeutic-massage": { label: "Focused", tone: "soft" },
  "cupping-therapy": { label: "Release", tone: "soft" },
  "deep-tissue-massage": { label: "Firm", tone: "gold" },
};
const toneCls = {
  forest: "bg-forest text-cream",
  soft: "bg-forest-soft text-cream",
  gold: "bg-gold text-forest",
};

function PressureTile({ s }: { s: Service }) {
  const f = feel[s.slug] ?? { label: "", tone: "forest" as const };
  return (
    <li data-reveal>
      <a
        href={servicePath(s)}
        className={`group flex h-full min-h-[150px] sm:min-h-[240px] flex-col justify-between rounded-xl p-7 transition duration-300 hover:-translate-y-1.5 ${toneCls[f.tone]}`}
      >
        <span className={`text-sm font-semibold uppercase tracking-[0.15em] ${f.tone === "gold" ? "text-forest" : "text-gold"}`}>
          {f.label}
        </span>
        <span className="font-serif text-[2rem] font-semibold leading-tight tracking-tight">
          {s.name}
          <span className={`mt-1 block font-sans text-base font-semibold ${f.tone === "gold" ? "text-forest" : "text-cream/85"}`}>
            From {money(fromPrice(s))}
          </span>
        </span>
      </a>
    </li>
  );
}

export function PressureTiles() {
  return (
    <section id="services" className="bg-cream py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between" data-reveal>
          <div>
            <p className="eyebrow text-gold-ink">
              <GrainDots /> Services
            </p>
            <h2 className="h2">Pick your pressure</h2>
          </div>
          <p className="max-w-md text-forest/80">
            Not sure which one? Book the closest. We talk before we start and adjust as we go. Compare all{" "}
            <a href="/services" className="font-semibold text-forest underline underline-offset-4 hover:text-gold-ink">
              massage services and prices
            </a>
            .
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {site.services.map((s) => (
            <PressureTile key={s.slug} s={s} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Meet Nya as a two-panel split: photo (or brand block) left, her words right on sage. */
export function NyaSplit() {
  const years = site.yearsExperience;
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", site.images.nya.src));
  return (
    <section id="meet-nya" className={`grid bg-sage ${hasPhoto ? "md:grid-cols-2" : ""}`}>
      {/* Until her photo is in /public, skip the image half instead of showing an empty block. */}
      {hasPhoto && (
        <div className="bg-sage-deep p-5 sm:p-8 lg:p-12" data-reveal>
          <BrandImage src={site.images.nya.src} alt={site.images.nya.alt} tone="sage" className="h-full" />
        </div>
      )}
      <div
        className={`flex flex-col justify-center px-5 py-16 sm:px-8 lg:py-24 ${hasPhoto ? "lg:px-16" : "mx-auto w-full max-w-3xl"}`}
        data-reveal
      >
        <p className="eyebrow text-gold-ink">
          <GrainDots /> Meet {site.ownerFirstName}
        </p>
        <h2 className="h2">When you book, you&rsquo;re booking with me.</h2>
        <p className="mt-4 font-semibold text-gold-ink">
          {site.ownerFullName}, {site.jobTitle}
          {years ? `, ${years} years of experience` : ""}
        </p>
        <p className="mt-6 text-lg text-forest/85">{storyFull[0]}</p>
        <p className="mt-4 text-forest/80">
          Read{" "}
          <a href="/about" className="font-semibold text-forest underline underline-offset-4 hover:text-gold-ink">
            the story behind Jonglei
          </a>
          .
        </p>
      </div>
    </section>
  );
}

/** Locations in big type on forest. Calgary books online; a location without a booking URL gets Call. */
export function BigLocations() {
  const locs = activeLocations();
  return (
    <section id="locations" className="bg-forest py-20 text-cream sm:py-28">
      <div className="container-x">
        <p className="eyebrow text-gold" data-reveal>
          <GrainDots /> Where to find me
        </p>
        <ul className={`mt-6 grid gap-14 ${locs.length > 1 ? "md:grid-cols-2" : ""}`}>
          {locs.map((l) => {
            const addr = fullAddress(l);
            return (
              <li key={l.slug} data-reveal className="flex flex-col gap-4">
                <h2 className="font-serif text-6xl font-semibold leading-none tracking-tight sm:text-7xl lg:text-[5rem]">
                  <a href={locationPath(l)} className="hover:text-gold">
                    {l.city}
                  </a>
                </h2>
                <p className="text-lg text-cream/85">
                  {addr || (l.bookingUrl ? "Book online and pick your time." : `${l.city}, ${l.province}`)}
                  {l.googleReviewCount ? ` · ${l.googleReviewCount} Google reviews` : ""}
                </p>
                <HoursList l={l} />
                <div className="flex flex-wrap gap-3">
                  {l.bookingUrl ? (
                    <BookButton location={l} label={`Book in ${l.city}`} />
                  ) : (
                    <CallButton label="Call to book" />
                  )}
                  <a href={locationPath(l)} className="btn-outline-light">
                    Massage in {l.city}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-14">
          <InsurerList tone="light" />
        </div>
      </div>
    </section>
  );
}
