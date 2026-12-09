import { site, activeLocations } from "@/lib/site";
import { IconStar } from "./Icons";
import { GrainDots } from "./SwirlDivider";

/**
 * Real, named testimonials ONLY. Paste each client's words exactly, with permission.
 * Clients who've agreed: Dylan M., Tom P., Leah J., Kylie E., Pete T. — text to be supplied.
 * Never invent a testimonial. No Review/AggregateRating schema (manual-action risk) — plain text only.
 */
export const testimonials: { quote: string; name: string }[] = [
  // { quote: "…exact words…", name: "Dylan M." },
];

/** Renders only what's real: testimonial cards and/or the Google review count. */
export function Testimonials() {
  const counts = activeLocations().filter((l) => l.googleReviewCount);
  if (!testimonials.length && !counts.length) return null;

  return (
    <section id="reviews" className={`bg-cream text-forest ${testimonials.length ? "py-20 sm:py-28" : "py-16 sm:py-20"}`}>
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow text-gold-ink">
            <GrainDots /> Reviews
          </p>
          <h2 className="h2">What clients say</h2>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {counts.map((l) => {
              const badge = (
                <>
                  <span className="flex text-gold" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <IconStar key={i} />
                    ))}
                  </span>
                  {l.googleReviewCount} five-star Google reviews · {l.city}
                </>
              );
              const cls =
                "inline-flex min-h-[44px] items-center gap-2 rounded-full bg-forest px-5 py-2 text-sm font-semibold text-cream";
              return (
                <li key={l.slug}>
                  {l.gbpUrl ? (
                    <a href={l.gbpUrl} target="_blank" rel="noopener noreferrer" className={`${cls} hover:bg-forest-soft`}>
                      {badge}
                    </a>
                  ) : (
                    <p className={cls}>{badge}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {testimonials.length > 0 && (
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((r, i) => (
              <li
                key={r.name}
                data-reveal
                style={{ ["--delay" as string]: `${(i % 3) * 120}ms` }}
                className="flex flex-col rounded-xl bg-forest p-7 text-cream shadow-soft"
              >
                <span aria-hidden="true" className="font-serif text-6xl leading-none text-gold/70">
                  &ldquo;
                </span>
                <blockquote className="mt-2 flex-1 text-cream/90">{r.quote}</blockquote>
                <p className="mt-6 border-t border-cream/10 pt-4 font-semibold">{r.name}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export const reviewCountTotal = () => site.locations.reduce((n, l) => n + (l.googleReviewCount ?? 0), 0);
