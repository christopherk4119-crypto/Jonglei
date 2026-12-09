import { lc, type Service } from "@/lib/site";

/** "What a session is like" — process timeline used on every service page. */
export function SessionSteps({ s, steps }: { s: Service; steps: { title: string; body: string }[] }) {
  return (
    <div>
      <h2 className="h2">What a {lc(s.name)} session is like</h2>
      <ol className="relative mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
        <span
          aria-hidden="true"
          className="absolute left-[23px] top-2 h-[calc(100%-2rem)] w-px bg-gold/50 md:left-[12%] md:right-[12%] md:top-[23px] md:h-px md:w-auto"
        />
        {steps.map((st, i) => (
          <li
            key={st.title}
            data-reveal
            style={{ ["--delay" as string]: `${i * 160}ms` }}
            className="relative flex gap-5 md:flex-col md:items-center md:text-center"
          >
            <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-gold bg-forest font-serif text-xl font-semibold text-cream">
              {i + 1}
            </span>
            <div>
              <h3 className="text-2xl">{st.title}</h3>
              <p className="mt-2 text-forest/75">{st.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
