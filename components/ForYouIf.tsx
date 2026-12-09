import { site } from "@/lib/site";
import { BookButton, CallButton } from "./Cta";
import { IconCheck } from "./Icons";
import { GrainDots } from "./SwirlDivider";

/** "This is for you if…" — list lives in site.forYouIf. CONFIRM WITH CLIENT: her real client base. */
export function ForYouIf() {
  if (!site.forYouIf.length) return null;
  return (
    <section id="for-you" className="bg-sage py-20 sm:py-24">
      <div className="container-x grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-center">
        <div data-reveal>
          <p className="eyebrow text-gold-ink">
            <GrainDots /> Is this for you?
          </p>
          <h2 className="h2">This is for you if…</h2>
          <p className="mt-5 text-lg text-forest/80">
            Most people come in with something specific. If any of these sound familiar, we should talk.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <BookButton />
            <CallButton variant="outline-dark" label="Ask me first" />
          </div>
        </div>
        <ul className="grid gap-4" data-reveal>
          {site.forYouIf.map((t) => (
            <li key={t} className="flex gap-4 rounded-xl bg-cream p-5 shadow-soft">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest text-gold">
                <IconCheck className="h-4 w-4" />
              </span>
              <span className="text-lg">{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
