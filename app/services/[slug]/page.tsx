import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  site,
  activeLocations,
  serviceBySlug,
  servicePath,
  locationPath,
  fromPrice,
  durations,
  money,
  lc,
} from "@/lib/site";
import { serviceContent } from "@/lib/serviceContent";
import { serviceFaqs } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";
import { serviceSchema, graph } from "@/lib/schema";
import { JsonLd } from "@/components/Seo";
import { PageHeader, FinalCTA, FirstVisitOffer } from "@/components/Blocks";
import { BookButton, CallButton } from "@/components/Cta";
import { SessionSteps } from "@/components/SessionSteps";
import { FAQ } from "@/components/FAQ";
import { BrandImage } from "@/components/BrandImage";
import { IconCheck } from "@/components/Icons";

export const dynamicParams = false;
export function generateStaticParams() {
  return site.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  if (!s) return {};
  const description = serviceContent[s.slug].metaDescription
    .replace("{price}", money(fromPrice(s)))
    .replace("{phone}", site.phone);
  return pageMetadata({ title: s.title, description, path: servicePath(s) });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const c = serviceContent[s.slug];
  const locs = activeLocations();
  const p60 = s.prices[60];
  const related = s.related.map(serviceBySlug).filter(Boolean).slice(0, 3);
  const faqs = serviceFaqs(s);

  return (
    <>
      <JsonLd data={graph(serviceSchema(s))} />
      <PageHeader
        crumbs={[
          { name: "Services", path: "/services" },
          { name: s.name, path: servicePath(s) },
        ]}
        eyebrow={`${s.name} · from ${money(fromPrice(s))}`}
        title={c.h1}
        intro={<p>{c.firstSentence}</p>}
      />

      <section className="bg-cream py-20 sm:py-24">
        <div className="container-x grid gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
          <div>
            <h2 className="h2">What is {lc(s.name)}?</h2>
            {c.whatItIs.map((p) => (
              <p key={p} className="mt-5 text-lg text-forest/85">
                {p}
              </p>
            ))}
            <h2 className="h2 mt-14">Who is {lc(s.name)} for?</h2>
            <ul className="mt-6 grid gap-3">
              {c.whoFor.map((w) => (
                <li key={w} className="flex gap-3 text-lg">
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-gold">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            {s.slug === "deep-tissue-massage" && (
              <BrandImage src={site.images.deepTissue.src} alt={site.images.deepTissue.alt} aspect="aspect-[4/3]" />
            )}
            <div className="rounded-xl bg-forest p-7 text-cream shadow-soft">
              <p className="text-sm uppercase tracking-widest text-cream/60">Calgary rates</p>
              <p className="mt-2 font-serif text-4xl font-semibold">From {money(fromPrice(s))}</p>
              <p className="mt-2 text-cream/80">{durations(s).join(", ")}-minute sessions</p>
              {site.directBilling && <p className="mt-2 font-semibold text-gold">Direct billing available</p>}
              <div className="mt-6 flex flex-col gap-3">
                <BookButton label="See prices & book" />
                <CallButton />
              </div>
            </div>
            <FirstVisitOffer compact />
          </div>
        </div>
      </section>

      <section className="bg-sage py-20 sm:py-24">
        <div className="container-x">
          <SessionSteps s={s} steps={c.steps} />
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <div className="container-x max-w-3xl space-y-14">
          <div>
            <h2 className="h2">How much does {lc(s.name)} cost in Calgary?</h2>
            <p className="mt-6 text-lg text-forest/85">
              {p60
                ? `A 60-minute ${lc(s.name)} session ${s.pricesAreFrom ? "starts at" : "is"} ${money(p60)} in Calgary, and sessions start from ${money(fromPrice(s))}.`
                : `${s.name} in Calgary starts at ${money(fromPrice(s))}.`}{" "}
              {c.priceFactors}
            </p>
            <p className="mt-4 text-forest/80">
              First-visit and seniors rates are available, and current prices are always on the booking page.
              {locs.some((l) => !l.usesStandardPricing) &&
                ` ${locs.filter((l) => !l.usesStandardPricing).map((l) => l.city).join(" and ")} pricing is different.`}
              {site.directBilling ? " Direct billing to your insurance is available." : ""}
            </p>
          </div>

          <div>
            <h2 className="h2">{c.compare.q}</h2>
            {c.compare.a.map((p) => (
              <p key={p} className="mt-5 text-lg text-forest/85">
                {p}
              </p>
            ))}
          </div>

          <div>
            <h2 className="h2">Where can I book {lc(s.name)}?</h2>
            <ul className="mt-6 space-y-4">
              {locs.map((l) => (
                <li key={l.slug} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/60 p-5">
                  <a href={locationPath(l)} className="text-lg font-semibold underline-offset-4 hover:underline">
                    Massage in {l.city}
                  </a>
                  {l.bookingUrl ? (
                    <BookButton location={l} label={`Book in ${l.city}`} />
                  ) : (
                    <CallButton variant="outline-dark" label={`Call to book in ${l.city}`} />
                  )}
                </li>
              ))}
            </ul>
          </div>

          {related.length > 0 && (
            <div>
              <h2 className="h2">Related massage services</h2>
              <ul className="mt-6 space-y-2 text-lg">
                {related.map((r) => (
                  <li key={r!.slug}>
                    <a href={servicePath(r!)} className="underline underline-offset-4 hover:text-gold-ink">
                      {r!.name} in Calgary
                    </a>
                  </li>
                ))}
                <li>
                  <a href="/services" className="underline underline-offset-4 hover:text-gold-ink">
                    All massage services and prices
                  </a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </section>

      <FAQ faqs={faqs} heading={`${s.name}: common questions`} tone="sage" />
      <FinalCTA heading={`Book ${lc(s.name)}`} />
    </>
  );
}
