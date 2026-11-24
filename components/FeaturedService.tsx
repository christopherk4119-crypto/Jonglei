import { site, heroService } from "@/lib/site";
import { GrainDots, SwirlDivider } from "./SwirlDivider";
import { IconExternal } from "./Icons";

const steps = [
  {
    title: "Book online",
    body: "Choose Swedish Relaxation and a time that suits you on Vagaro. It takes a minute.",
  },
  {
    title: "Short intake",
    body: "We start with a quick chat about how you're feeling, any areas to focus on or avoid, and the pressure you like.",
  },
  {
    title: "Your session",
    body: "Long, flowing strokes at an easy pace. You can ask for lighter or firmer pressure at any time.",
  },
  {
    title: "Aftercare tips",
    body: "Before you head out, I'll share a few simple tips to help you hold on to that relaxed feeling.",
  },
];

export function FeaturedService() {
  return (
    <section id="featured" className="bg-cream py-24 sm:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow text-gold-ink">
            <GrainDots /> Featured: {heroService.name}
          </p>
          <h2 className="h2">An hour that&rsquo;s just for you.</h2>
          <p className="mt-5 text-lg text-forest/80">
            Swedish relaxation massage is where a lot of people start, and it&rsquo;s a favourite to come back to.
            Here&rsquo;s how a visit goes, from booking to heading home.
          </p>
          {/* "An hour" is figurative. Swap if session lengths differ. // CONFIRM WITH CLIENT */}
        </div>

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* connector line */}
          <span aria-hidden="true" className="absolute left-[23px] top-2 h-[calc(100%-2rem)] w-px bg-gold/50 md:left-[12%] md:right-[12%] md:top-[23px] md:h-px md:w-auto" />
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ ["--delay" as string]: `${i * 160}ms` }}
              className="relative flex gap-5 md:flex-col md:items-center md:text-center"
            >
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-gold bg-forest font-serif text-xl font-semibold text-cream">
                {i + 1}
              </span>
              <div>
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-2 text-forest/75">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-center gap-3" data-reveal>
          <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-lg">
            Book a Swedish Relaxation Massage <IconExternal />
          </a>
          <p className="text-sm text-forest/70">See pricing &amp; availability on Vagaro.</p>
        </div>

        <SwirlDivider className="mt-20" />
      </div>
    </section>
  );
}
