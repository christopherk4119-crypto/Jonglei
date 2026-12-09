import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  site,
  activeLocations,
  locationPath,
  servicePath,
  fullAddress,
  fromPrice,
  money,
  type Location,
} from "@/lib/site";
import { locationFaqs } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";
import { businessSchema, graph } from "@/lib/schema";
import { JsonLd } from "@/components/Seo";
import { PageHeader, FinalCTA, HoursList, InsurerList, FirstVisitOffer } from "@/components/Blocks";
import { BookButton, CallButton } from "@/components/Cta";
import { FAQ } from "@/components/FAQ";
import { BrandImage } from "@/components/BrandImage";
import { IconPin } from "@/components/Icons";

/** /massage-calgary, /massage-lethbridge … built from site.locations (active only). */
export const dynamicParams = false;
export function generateStaticParams() {
  return activeLocations().map((l) => ({ location: `massage-${l.slug}` }));
}

const fromParam = (p: string) => activeLocations().find((l) => `massage-${l.slug}` === p);

function metaFor(l: Location) {
  const title = `Registered Massage Therapist ${l.city} | Direct Billing`;
  const where = l.address ? ` at ${l.address}` : "";
  const price = l.usesStandardPricing ? ` from ${money(Math.min(...site.services.map(fromPrice)))}` : "";
  const description = `Registered Massage Therapist in ${l.city}${where}. Swedish, deep tissue, hot stone & cupping${price}. Direct billing. Call ${site.phone}.`;
  return { title, description };
}

export async function generateMetadata({ params }: { params: Promise<{ location: string }> }): Promise<Metadata> {
  const l = fromParam((await params).location);
  if (!l) return {};
  return pageMetadata({ ...metaFor(l), path: locationPath(l) });
}

export default async function LocationPage({ params }: { params: Promise<{ location: string }> }) {
  const l = fromParam((await params).location);
  if (!l) notFound();
  const addr = fullAddress(l);
  const img = l.slug === "calgary" ? site.images.roomCalgary : site.images.roomLethbridge;
  const faqs = locationFaqs(l);
  const hasLocal = l.neighbourhoods.length || l.landmarks.length || l.parking || l.transit || l.travelTimes.length;

  return (
    <>
      <JsonLd data={graph(businessSchema(l))} />
      <PageHeader
        crumbs={[{ name: `Massage in ${l.city}`, path: locationPath(l) }]}
        eyebrow={`${site.name} · ${l.city}, ${l.province}`}
        title={`Registered Massage Therapist in ${l.city}`}
        location={l}
        intro={
          <p>
            Looking for a massage therapist in {l.city}? I&rsquo;m {site.ownerFirstName}, a {site.jobTitle} offering
            Swedish, therapeutic, deep tissue and hot stone massage and cupping
            {addr ? ` at ${l.address}` : ` in ${l.city}`}.
            {l.bookingUrl ? " Book online in a minute, or call." : ` Call ${site.phone} to book.`}
          </p>
        }
      />

      {/* Visit details */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-x grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="h2">Visiting the {l.city} clinic</h2>
            <div className="mt-8 space-y-5 text-lg">
              <p className="flex gap-3">
                <IconPin className="mt-1.5 h-5 w-5 shrink-0 text-gold-ink" />
                <span>
                  <strong className="block">{site.name}</strong>
                  {addr || `${l.city}, ${l.province}`}
                </span>
              </p>
              <HoursList l={l} tone="dark" />
              <p>
                <a href={`tel:${site.phoneRaw}`} data-track="phone_click" className="text-2xl font-bold hover:text-gold-ink">
                  {site.phone}
                </a>
              </p>
            </div>

            {hasLocal ? (
              <div className="mt-10 space-y-6 text-forest/85">
                {l.parking && (
                  <div>
                    <h3 className="text-2xl">Parking</h3>
                    <p className="mt-2">{l.parking}</p>
                  </div>
                )}
                {l.transit && (
                  <div>
                    <h3 className="text-2xl">Getting here by transit</h3>
                    <p className="mt-2">{l.transit}</p>
                  </div>
                )}
                {l.travelTimes.length > 0 && (
                  <div>
                    <h3 className="text-2xl">Travel times</h3>
                    <ul className="mt-2 list-disc pl-5">
                      {l.travelTimes.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {l.landmarks.length > 0 && (
                  <div>
                    <h3 className="text-2xl">Nearby</h3>
                    <p className="mt-2">{l.landmarks.join(" · ")}</p>
                  </div>
                )}
                {l.neighbourhoods.length > 0 && (
                  <div>
                    <h3 className="text-2xl">Neighbourhoods I see clients from</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {l.neighbourhoods.map((n) => (
                        <li key={n} className="rounded-full bg-sage px-4 py-1.5 text-sm">
                          {n}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : null}
          </div>

          <div className="space-y-6">
            {addr ? (
              <div className="overflow-hidden rounded-xl shadow-soft">
                <iframe
                  title={`Map to ${site.name} in ${l.city}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(addr)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block aspect-[4/3] w-full border-0"
                />
              </div>
            ) : null}
            <BrandImage src={img.src} alt={img.alt} aspect="aspect-[4/3]" tone="sage" />
          </div>
        </div>
      </section>

      {/* Services offered here */}
      <section className="bg-forest py-20 text-cream sm:py-24">
        <div className="container-x">
          <h2 className="h2 max-w-2xl">Massage services in {l.city}</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {site.services.map((s) => (
              <li key={s.slug} className="rounded-xl border border-cream/10 bg-forest-soft/60 p-6">
                <a href={servicePath(s)} className="font-serif text-2xl font-semibold hover:text-gold">
                  {s.name}
                </a>
                <p className="mt-2 text-cream/75">{s.oneLiner}</p>
                {l.usesStandardPricing && <p className="mt-3 font-semibold text-gold">From {money(fromPrice(s))}</p>}
              </li>
            ))}
          </ul>
          {!l.usesStandardPricing && (
            <p className="mt-8 text-cream/80">
              {l.city} pricing differs from Calgary.{" "}
              {l.bookingUrl ? (
                <a href={l.bookingUrl} target="_blank" rel="noopener noreferrer" data-track="book_click" data-location={l.slug} className="font-semibold text-gold underline underline-offset-4">
                  See {l.city} pricing
                </a>
              ) : (
                <>
                  Call{" "}
                  <a href={`tel:${site.phoneRaw}`} data-track="phone_click" className="font-semibold text-gold underline underline-offset-4">
                    {site.phone}
                  </a>{" "}
                  for current {l.city} prices.
                </>
              )}
            </p>
          )}
          {site.insurers.length > 0 && (
            <div className="mt-10">
              <InsurerList tone="light" />
            </div>
          )}
          {l.usesStandardPricing && (
            <div className="mt-10 text-forest">
              <FirstVisitOffer />
            </div>
          )}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            {l.bookingUrl ? <BookButton location={l} label={`Book in ${l.city}`} /> : <CallButton variant="primary" />}
            {l.bookingUrl && <CallButton />}
          </div>
        </div>
      </section>

      <FAQ faqs={faqs} heading={`Massage in ${l.city}: common questions`} />
      <FinalCTA heading={`Book your massage in ${l.city}`} location={l} />
    </>
  );
}
