import Image from "next/image";
import { site, mailto } from "@/lib/site";
import { IconCheck, IconMail } from "./Icons";
import { SwirlDivider } from "./SwirlDivider";

const trust = [
  `Based in ${site.location.city}, ${site.location.region}`,
  "5 massage styles to choose from",
  "Book online anytime",
  `One practitioner: ${site.owner.firstName}, every visit`,
];

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-forest pb-16 pt-32">
      <Image
        src="/images/hero-massage-treatment.jpg"
        alt="A massage therapist's hands working on a client's upper back in a bright treatment room"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest via-forest/85 to-forest/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-forest/80 to-transparent" />

      <div className="container-x">
        <div className="max-w-2xl text-cream">
          <p className="eyebrow text-gold">{site.descriptor}</p>
          <h1 className="text-[2.9rem] leading-[1.02] sm:text-6xl lg:text-7xl">
            Relax, Restore, Feel Like Yourself Again.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-cream/90 sm:text-xl">
            I&rsquo;m {site.owner.firstName}. I offer Swedish relaxation, therapeutic, deep tissue and hot stone
            massage, plus cupping, here in {site.location.city}. Pick what you need and book your time online.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-lg">
              Book Now <span className="sr-only">(opens Vagaro in a new tab)</span>
            </a>
            <a href={mailto} className="btn-outline-light text-lg">
              <IconMail /> Email Us
            </a>
          </div>

          <ul className="mt-10 grid gap-3 text-[15px] text-cream/95 sm:grid-cols-2">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold text-forest">
                  <IconCheck className="h-4 w-4" />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <SwirlDivider tone="cream" className="mt-12 justify-start" />
        </div>
      </div>
    </section>
  );
}
