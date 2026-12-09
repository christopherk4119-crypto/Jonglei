import type { Faq } from "@/lib/faq";
import { faqSchema, graph } from "@/lib/schema";
import { JsonLd } from "./Seo";
import { GrainDots } from "./SwirlDivider";

/** Visible FAQ + matching FAQPage schema (schema only ever describes what's on the page). */
export function FAQ({
  faqs,
  heading,
  eyebrow = "Questions",
  id = "faq",
  tone = "cream",
}: {
  faqs: Faq[];
  heading: string;
  eyebrow?: string;
  id?: string;
  tone?: "cream" | "sage";
}) {
  if (!faqs.length) return null;
  return (
    <section id={id} className={`${tone === "cream" ? "bg-cream" : "bg-sage"} py-20 sm:py-24`}>
      <JsonLd data={graph(faqSchema(faqs))} />
      <div className="container-x max-w-3xl">
        <div className="text-center" data-reveal>
          <p className="eyebrow text-gold-ink">
            <GrainDots /> {eyebrow}
          </p>
          <h2 className="h2">{heading}</h2>
        </div>
        <div className="mt-12 divide-y divide-forest/15 border-y border-forest/15" data-reveal>
          {faqs.map((f) => (
            <details key={f.q} className="group py-2">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-serif text-2xl font-semibold [&::-webkit-details-marker]:hidden">
                <h3 className="text-[inherit]">{f.q}</h3>
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold text-gold-ink transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-5 pr-10 text-forest/80">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
