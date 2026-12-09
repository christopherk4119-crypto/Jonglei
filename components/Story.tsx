import { site } from "@/lib/site";
import { BookButton } from "./Cta";
import { BrandImage } from "./BrandImage";
import { GrainDots } from "./SwirlDivider";

/** Her own words (lightly edited: "Bor Town" → "Jonglei", first person). Do not invent biography. */
export const storyFull = [
  // CONFIRM WITH CLIENT: the Bor → Jonglei connection (Jonglei is the state; Bor its capital). We don't assert it.
  "I founded Jonglei Massage & Wellness in memory of a legacy of courage and healing. I named my practice in honour of Bor, the South Sudanese town my father dedicated his life to defending. For me, it is more than a name. It represents unity, resilience, and the belief that true healing begins when pain is released with care and dignity.",
  "Through massage therapy, I carry this vision forward, creating a space where stress, tension and trauma can be lifted. Each session is guided by the belief that healing must be both physical and emotional: restoring balance with dignity, respect, and a human touch.",
];

export const mission =
  "My mission is simple: to heal. Many people carry stress, pain, and even unspoken trauma in their bodies, and too often it goes untouched. Through skilled hands and a caring presence, I create a space where that weight can be released. Every session is rooted in dignity, compassion, and cultural tradition, blending the wisdom of African practices with professional massage therapy.";

/** Homepage "Meet Nya" — first person, credentials high on the page. */
export function MeetNya() {
  const years = site.yearsExperience;
  return (
    <section id="meet-nya" className="bg-cream py-20 sm:py-28">
      <div className="container-x grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div data-reveal>
          <BrandImage src={site.images.nya.src} alt={site.images.nya.alt} />
        </div>
        <div data-reveal>
          <p className="eyebrow text-gold-ink">
            <GrainDots /> Meet {site.ownerFirstName}
          </p>
          <h2 className="h2">
            I&rsquo;m {site.ownerFirstName}, a {site.jobTitle}
            {years ? ` with ${years} years of experience` : ""}.
          </h2>
          <p className="mt-4 font-semibold text-gold-ink">{site.credentials}</p>
          <p className="mt-6 text-lg text-forest/85">{storyFull[0]}</p>
          <p className="mt-4 text-forest/80">
            When you book, you&rsquo;re booking with me. Read{" "}
            <a href="/about" className="font-semibold text-forest underline underline-offset-4 hover:text-gold-ink">
              the story behind Jonglei
            </a>
            .
          </p>
          <div className="mt-8">
            <BookButton label={`Book with ${site.ownerFirstName}`} />
          </div>
        </div>
      </div>
    </section>
  );
}
