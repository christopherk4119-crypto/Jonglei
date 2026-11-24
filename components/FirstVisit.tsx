import { site, mailto } from "@/lib/site";
import { SwirlDivider, GrainDots } from "./SwirlDivider";

const steps = [
  {
    emoji: "🗓️",
    title: "Book what feels right",
    body: "Choose a service and time on Vagaro. If you're unsure which massage to pick, email me first and we'll figure it out.",
  },
  {
    emoji: "💬",
    title: "We talk before we start",
    body: "A few quick questions about how you're feeling and what you'd like from the session. Nothing complicated.",
  },
  {
    emoji: "🤲",
    title: "You set the pace",
    body: "Too much pressure, too little, a spot you'd rather skip? Just say so. You can speak up at any point.",
  },
  {
    emoji: "🌿",
    title: "Take your time after",
    body: "There's no rush to jump up. Sit for a moment, have some water and head out feeling settled.",
  },
];

/** Differentiator section: "What to Expect at Your First Visit" */
export function FirstVisit() {
  return (
    <section id="first-visit" className="bg-sage py-24 sm:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow text-gold-ink">
            <GrainDots /> New here?
          </p>
          <h2 className="h2">What to Expect at Your First Visit</h2>
          <p className="mt-5 text-lg text-forest/80">
            First appointments can feel like a lot of unknowns. Here&rsquo;s what actually happens.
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

        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row" data-reveal>
          <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Book Your First Visit <span className="sr-only">(opens Vagaro in a new tab)</span>
          </a>
          <a href={mailto} className="btn-outline-dark">
            Ask a Question First
          </a>
        </div>

        <SwirlDivider tone="forest" className="mt-20" />
      </div>
    </section>
  );
}
