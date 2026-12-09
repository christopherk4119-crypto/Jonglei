import { site, servicePath, fromPrice, money, lc, type Service } from "@/lib/site";
import { ServiceIcon, IconArrow } from "./Icons";
import { GrainDots } from "./SwirlDivider";
import { BookButton } from "./Cta";

const iconFor: Record<string, "leaf" | "hands" | "layers" | "stone" | "cup"> = {
  "swedish-massage": "leaf",
  "therapeutic-massage": "hands",
  "deep-tissue-massage": "layers",
  "hot-stone-massage": "stone",
  "cupping-therapy": "cup",
};

export function ServiceCard({ s, i = 0 }: { s: Service; i?: number }) {
  return (
    <li
      data-reveal
      style={{ ["--delay" as string]: `${(i % 3) * 120}ms` }}
      className="group relative flex flex-col rounded-xl border border-cream/10 bg-forest-soft/60 p-7 transition duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_0_0_1px_rgba(201,160,74,0.4),0_24px_40px_-20px_rgba(0,0,0,0.6)]"
    >
      <span className="grid h-14 w-14 place-items-center rounded-xl bg-gold/15 text-gold ring-1 ring-gold/30">
        <ServiceIcon icon={iconFor[s.slug] ?? "leaf"} className="h-7 w-7" />
      </span>
      <h3 className="mt-5 text-[1.75rem] leading-tight">
        <a href={servicePath(s)} className="after:absolute after:inset-0 hover:text-gold">
          {s.name}
        </a>
      </h3>
      <p className="mt-3 text-cream/80">{s.oneLiner}</p>
      <p className="mt-auto pt-5 font-semibold text-gold">
        From {money(fromPrice(s))} <span className="font-normal text-cream/60">· Calgary</span>
      </p>
      <span className="mt-2 inline-flex items-center gap-1.5 text-[15px] text-cream/80 group-hover:text-cream">
        About {lc(s.name)} <IconArrow />
      </span>
    </li>
  );
}

/** Homepage services grid: five cards, one line each on who it's for. */
export function Services() {
  return (
    <section id="services" className="bg-forest py-20 text-cream sm:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow text-gold">
            <GrainDots /> Services
          </p>
          <h2 className="h2">Which massage is right for you?</h2>
          <p className="mt-5 text-lg text-cream/80">
            Five kinds of massage, each for a different need. Compare them all on the{" "}
            <a href="/services" className="text-gold underline underline-offset-4 hover:text-cream">
              massage services and prices
            </a>{" "}
            page.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.map((s, i) => (
            <ServiceCard key={s.slug} s={s} i={i} />
          ))}
          <li data-reveal className="flex flex-col justify-center rounded-xl border border-dashed border-gold/40 p-7 text-center">
            <h3 className="text-[1.75rem] leading-tight">Not sure which one?</h3>
            <p className="mt-3 text-cream/75">
              Book the one that sounds closest. We&rsquo;ll talk before we start and adjust as we go.
            </p>
            <BookButton className="mx-auto mt-6" />
          </li>
        </ul>
      </div>
    </section>
  );
}
