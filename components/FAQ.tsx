import { site, mailto } from "@/lib/site";
import { faqs } from "@/lib/faq";
import { GrainDots, SwirlDivider } from "./SwirlDivider";

export function FAQ() {
  return (
    <section id="faq" className="bg-cream py-24 sm:py-28">
      <div className="container-x max-w-3xl">
        <div className="text-center" data-reveal>
          <p className="eyebrow text-gold-ink">
            <GrainDots /> Questions
          </p>
          <h2 className="h2">Good to Know Before You Book</h2>
        </div>

        <div className="mt-12 divide-y divide-forest/15 border-y border-forest/15" data-reveal>
          {faqs.map((f) => (
            <details key={f.q} className="group py-2">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-serif text-2xl font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold text-gold-ink transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className={`pb-5 pr-10 text-forest/80 ${f.confirmed ? "" : "italic"}`}>{f.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-center" data-reveal>
          <p>Still have a question?</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={mailto} className="btn-outline-dark">
              Email {site.owner.firstName}
            </a>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Now <span className="sr-only">(opens Vagaro in a new tab)</span>
            </a>
          </div>
        </div>

        <SwirlDivider className="mt-20" />
      </div>
    </section>
  );
}
