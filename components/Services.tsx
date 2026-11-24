import { site } from "@/lib/site";
import { ServiceIcon, IconArrow } from "./Icons";
import { GrainDots } from "./SwirlDivider";

export function Services() {
  return (
    <section id="services" className="bg-forest py-24 text-cream sm:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow text-gold">
            <GrainDots /> Massage in {site.location.city}
          </p>
          <h2 className="h2">Five ways to feel better. One place to book.</h2>
          <p className="mt-5 text-lg text-cream/80">
            Not sure which one to choose? Read the short notes below, or send me an email and I&rsquo;ll help you pick.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.map((s, i) => (
            <li
              key={s.id}
              data-reveal
              style={{ ["--delay" as string]: `${(i % 3) * 120}ms` }}
              className="group flex flex-col rounded-xl border border-cream/10 bg-forest-soft/60 p-7 transition duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_0_0_1px_rgba(201,160,74,0.4),0_24px_40px_-20px_rgba(0,0,0,0.6)]"
            >
              <span className="grid h-14 w-14 place-items-center rounded-xl bg-gold/15 text-gold ring-1 ring-gold/30">
                <ServiceIcon icon={s.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-[1.75rem] leading-tight">{s.name}</h3>
              <p className="mt-3 text-cream/80">{s.description}</p>
              <p className="mt-3 text-[15px] text-cream/65">{s.suits}</p>
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-[48px] items-center gap-1.5 pt-5 font-semibold text-gold hover:text-cream"
              >
                See pricing &amp; availability <IconArrow />
                <span className="sr-only">for {s.name} (opens Vagaro)</span>
              </a>
            </li>
          ))}
          <li
            data-reveal
            className="flex flex-col justify-center rounded-xl border border-dashed border-gold/40 p-7 text-center"
          >
            <h3 className="text-[1.75rem] leading-tight">Ready when you are</h3>
            <p className="mt-3 text-cream/75">Pick a service and a time that works for you on my booking page.</p>
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mx-auto mt-6"
            >
              Book Now <span className="sr-only">(opens Vagaro in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
