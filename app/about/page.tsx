import { site, activeLocations, locationPath, cityList } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { personSchema, graph } from "@/lib/schema";
import { JsonLd } from "@/components/Seo";
import { PageHeader, FinalCTA } from "@/components/Blocks";
import { BrandImage } from "@/components/BrandImage";
import { storyFull, mission } from "@/components/Story";
import { GrainDots } from "@/components/SwirlDivider";

export const metadata = pageMetadata({
  title: `About Nya Diing, RMT | ${site.name}`,
  description: `Meet Nya Diing, Registered Massage Therapist in ${cityList()}, and the story behind the Jonglei name. Direct billing. Call ${site.phone}.`,
  path: "/about",
});

export default function About() {
  return (
    <>
      <JsonLd data={graph(personSchema())} />
      <PageHeader
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow={site.credentials}
        title={`I'm ${site.ownerFirstName}. This is the story behind Jonglei.`}
        intro={
          <p>
            {site.name} (formerly {site.previousName}) is my massage therapy practice in {cityList()}. When you book,
            you&rsquo;re booking with me.
          </p>
        }
      />
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-x grid gap-12 md:grid-cols-[1fr_1.3fr] md:gap-16">
          <div>
            <BrandImage src={site.images.nya.src} alt={site.images.nya.alt} priority />
          </div>
          <div>
            <p className="eyebrow text-gold-ink">
              <GrainDots /> Why Jonglei
            </p>
            <h2 className="h2">A name rooted in courage and care</h2>
            {storyFull.map((p) => (
              <p key={p} className="mt-6 text-lg text-forest/85">
                {p}
              </p>
            ))}
            <h2 className="h2 mt-14">My mission</h2>
            <p className="mt-6 text-lg text-forest/85">{mission}</p>

            <h2 className="h2 mt-14">Credentials</h2>
            <ul className="mt-6 space-y-2 text-lg">
              <li>{site.credentials}</li>
              {site.yearsExperience && <li>{site.yearsExperience} years of experience</li>}
              {site.directBilling && <li>Direct billing to insurance available</li>}
            </ul>

            <h2 className="h2 mt-14">Where I practise</h2>
            <ul className="mt-6 space-y-2 text-lg">
              {activeLocations().map((l) => (
                <li key={l.slug}>
                  <a href={locationPath(l)} className="underline underline-offset-4 hover:text-gold-ink">
                    Massage therapy in {l.city}
                  </a>
                </li>
              ))}
              <li>
                <a href="/services" className="underline underline-offset-4 hover:text-gold-ink">
                  Massage services and prices
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <FinalCTA heading={`Book with ${site.ownerFirstName}`} />
    </>
  );
}
