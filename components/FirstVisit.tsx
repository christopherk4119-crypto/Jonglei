import { site } from "@/lib/site";
import { SwirlDivider, GrainDots } from "./SwirlDivider";
import { BookButton, CallButton } from "./Cta";
import { FirstVisitOffer } from "./Blocks";

const steps = [
  {
    emoji: "🗓️",
    title: "Book online",
    body: "Pick a service and a time on the booking page. If you're not sure which massage to choose, call me first and we'll work it out.",
  },
  {
    emoji: "💬",
    title: "We talk before we start",
    body: "A few questions about what's bothering you, your health history and the pressure you like. Nothing complicated.",
  },
  {
    emoji: "🤲",
    title: "You set the pace",
    body: "Too much pressure, too little, a spot you'd rather skip? Just say so. You can speak up at any point.",
  },
  {
    emoji: "🌿",
    title: "Simple aftercare",
    body: "Before you go, I'll share a few tips for the next day or two. There's no rush to jump up off the table.",
  },
];

/** "What to expect at your first visit" — first-timer anxiety is the main reason people don't book. */
export function FirstVisit() {
  return (
    <section id="first-visit" className="bg-sage py-20 sm:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow text-gold-ink">
            <GrainDots /> New here?
          </p>
          <h2 className="h2">What to expect at your first visit</h2>
          <p className="mt-5 text-lg text-forest/80">
            First appointments come with a lot of unknowns. Here&rsquo;s what actually happens.
          </p>
        </div>

        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ ["--delay" as string]: `${i * 120}ms` }}
              className="rounded-xl bg-cream p-7 shadow-soft"
            >
              <span className="text-3xl" aria-hidden="true">
                {s.emoji}
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink">Step {i + 1}</p>
              <h3 className="mt-1 text-2xl leading-tight">{s.title}</h3>
              <p className="mt-3 text-forest/75">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <FirstVisitOffer />
        </div>

        {!site.firstVisit.fromPrice && (
          <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row" data-reveal>
            <BookButton label="Book your first visit" />
            <CallButton variant="outline-dark" />
          </div>
        )}

        <SwirlDivider tone="forest" className="mt-16" />
      </div>
    </section>
  );
}
