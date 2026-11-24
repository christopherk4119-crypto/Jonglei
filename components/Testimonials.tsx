import { site } from "@/lib/site";
import { IconStar, IconExternal } from "./Icons";
import { GrainDots } from "./SwirlDivider";

/**
 * Reviews: do NOT write review text. Paste real reviews word for word
 * (with first name + town and the client's permission) into `reviews` below.
 */
const reviews: { quote: string; name: string; town: string }[] = [
  { quote: "", name: "", town: "" },
  { quote: "", name: "", town: "" },
  { quote: "", name: "", town: "" },
];

export function Testimonials() {
  // Google review link not provided → falls back to Vagaro. // CONFIRM WITH CLIENT
  const reviewLink = site.reviews.googleReviewUrl ?? site.reviews.url;

  return (
    <section id="reviews" className="bg-forest py-24 text-cream sm:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow text-gold">
            <GrainDots /> Kind words
          </p>
          <h2 className="h2">What Clients Say</h2>
          <a
            href={site.reviews.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-5 py-2 text-sm font-semibold text-cream hover:bg-gold/20"
          >
            <span className="flex text-gold" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <IconStar key={i} />
              ))}
            </span>
            {site.reviews.rating} on {site.reviews.platform}
            <span className="font-normal text-cream/70">
              · {site.reviews.count} review{site.reviews.count === 1 ? "" : "s"}
            </span>
            <IconExternal className="h-3.5 w-3.5" />
          </a>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <li
              key={i}
              data-reveal
              style={{ ["--delay" as string]: `${i * 120}ms` }}
              className="flex flex-col rounded-xl border border-cream/10 bg-forest-soft/60 p-7"
            >
              <span aria-hidden="true" className="font-serif text-6xl leading-none text-gold/70">
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 text-cream/75 italic">
                {r.quote || "[Customer review coming soon]"}
              </blockquote>
              <p className="mt-6 border-t border-cream/10 pt-4 text-sm text-cream/60">
                {r.name ? `${r.name}, ${r.town}` : " "}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center" data-reveal>
          <a href={reviewLink} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
            Been in for a session? Leave a review <IconExternal />
          </a>
        </div>
      </div>
    </section>
  );
}
