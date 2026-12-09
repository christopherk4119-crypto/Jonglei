import { site, activeLocations, locationPath, servicePath, fromPrice, money, durations } from "@/lib/site";
import { pageMetadata, withPhone } from "@/lib/seo";
import { PageHeader, FinalCTA, FirstVisitOffer } from "@/components/Blocks";
import { ServiceCard } from "@/components/Services";

export const metadata = pageMetadata({
  title: "Massage Therapy Services & Prices | Jonglei Massage",
  description: withPhone("Compare Swedish, therapeutic, deep tissue, hot stone massage and cupping. Prices from $80. Direct billing available."),
  path: "/services",
});

export default function ServicesHub() {
  const lowest = Math.min(...site.services.map(fromPrice));
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Services & prices"
        title="Massage therapy services and prices"
        intro={
          <p>
            Five kinds of massage therapy, starting at {money(lowest)} in Calgary. Not sure which one fits? Start with what
            you&rsquo;re feeling. The short guide below will point you in the right direction.
          </p>
        }
      />

      <section className="bg-forest pb-20 text-cream">
        <div className="container-x">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {site.services.map((s, i) => (
              <ServiceCard key={s.slug} s={s} i={i} />
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <div className="container-x max-w-3xl space-y-14">
          <div>
            <h2 className="h2">Which type of massage should I get?</h2>
            <ul className="mt-6 space-y-4 text-lg text-forest/85">
              <li>
                <strong>Mostly stressed and want to unwind?</strong> Start with{" "}
                <a className="underline underline-offset-4" href="/services/swedish-massage">Swedish relaxation massage</a>.
              </li>
              <li>
                <strong>One area that&rsquo;s bothering you?</strong> Book{" "}
                <a className="underline underline-offset-4" href="/services/therapeutic-massage">therapeutic massage</a>.
              </li>
              <li>
                <strong>Deep, stubborn tension, and you like firm pressure?</strong> Try{" "}
                <a className="underline underline-offset-4" href="/services/deep-tissue-massage">deep tissue massage</a>.
              </li>
              <li>
                <strong>Always cold, or want something extra soothing?</strong> Book{" "}
                <a className="underline underline-offset-4" href="/services/hot-stone-massage">hot stone massage</a>.
              </li>
              <li>
                <strong>Tight, restricted areas that pressure alone doesn&rsquo;t reach?</strong> Ask about{" "}
                <a className="underline underline-offset-4" href="/services/cupping-therapy">cupping therapy</a>.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="h2">How much does massage therapy cost?</h2>
            <p className="mt-6 text-lg text-forest/85">
              Massage therapy at Jonglei starts at {money(lowest)} in Calgary. The price depends on the type of massage and
              the session length:
            </p>
            <ul className="mt-5 divide-y divide-forest/15 rounded-xl bg-white/60 px-5">
              {site.services.map((s) => (
                <li key={s.slug} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                  <a href={servicePath(s)} className="font-semibold underline-offset-4 hover:underline">
                    {s.name}
                  </a>
                  <span className="text-forest/80">
                    from <strong className="text-forest">{money(fromPrice(s))}</strong> · {durations(s).join(" / ")} min
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-forest/80">
              First-visit and seniors rates are also available, and current prices are always on the booking page.
              {site.directBilling ? " Direct billing to insurance is available." : ""}
              {activeLocations().some((l) => !l.usesStandardPricing) &&
                ` ${activeLocations()
                  .filter((l) => !l.usesStandardPricing)
                  .map((l) => l.city)
                  .join(" and ")} pricing is different.`}
            </p>
            <div className="mt-6">
              <FirstVisitOffer compact />
            </div>
          </div>

          <div>
            <h2 className="h2">Where can I book?</h2>
            <ul className="mt-6 space-y-2 text-lg">
              {activeLocations().map((l) => (
                <li key={l.slug}>
                  <a href={locationPath(l)} className="underline underline-offset-4 hover:text-gold-ink">
                    Massage therapy in {l.city}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FinalCTA heading="Ready to book?" />
    </>
  );
}
