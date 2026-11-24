import Image from "next/image";
import { site, mailto } from "@/lib/site";
import { GrainDots } from "./SwirlDivider";

/**
 * "The Story Behind Jonglei": PLACEHOLDER COPY ONLY.
 * // CONFIRM WITH CLIENT: replace the bracketed text with Nyamiti's own story
 * (what the name Jonglei means to her, how she came to massage, her training).
 * Do NOT publish an invented backstory.
 */
export function Story() {
  return (
    <section id="story" className="bg-cream py-24 sm:py-28">
      <div className="container-x grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="relative" data-reveal>
          <div className="overflow-hidden rounded-xl shadow-lift">
            <Image
              src="/images/about-spa-detail.jpg"
              alt="A rolled white towel, reed diffuser and fresh greenery on a bright, clean surface"
              width={1000}
              height={1250}
              sizes="(min-width: 768px) 45vw, 100vw"
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-3 hidden rounded-xl bg-forest px-6 py-4 text-cream shadow-lift sm:block">
            <p className="font-serif text-2xl">{site.owner.name}</p>
            <p className="text-sm text-cream/75">Owner, {site.name}</p>
          </div>
        </div>

        <div data-reveal>
          <p className="eyebrow text-gold-ink">
            <GrainDots /> About
          </p>
          <h2 className="h2">The Story Behind Jonglei</h2>
          <p className="mt-6 text-lg">
            Hi, I&rsquo;m {site.owner.firstName}. I run {site.name} on my own, so when you book, you&rsquo;re
            booking with me.
          </p>
          <div className="mt-5 space-y-4 text-forest/80">
            <p>
              <span className="placeholder-note">
                [Story coming soon: what the name &ldquo;Jonglei&rdquo; means to {site.owner.firstName} and why she
                chose it.]
              </span>
            </p>
            <p>
              <span className="placeholder-note">
                [Coming soon: how {site.owner.firstName} came to massage, her training and what she loves about the
                work.]
              </span>
            </p>
          </div>
          <p className="mt-6 font-serif text-2xl italic text-forest">&ldquo;{site.tagline}&rdquo;</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book with {site.owner.firstName} <span className="sr-only">(opens Vagaro in a new tab)</span>
            </a>
            <a href={mailto} className="btn-outline-dark">
              Say Hello
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
