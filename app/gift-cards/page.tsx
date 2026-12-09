import { notFound } from "next/navigation";
import { site, servicePath, cityList, lc } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, FinalCTA } from "@/components/Blocks";
import { GiftCardButton } from "@/components/Cta";

/** Exists only when site.giftCards.url is set (also drops out of the sitemap). */
export const metadata = pageMetadata({
  title: `Massage Gift Cards Calgary | ${site.name}`,
  description: `Massage gift cards for Calgary & Lethbridge: a gift that isn't another candle. Swedish, deep tissue, hot stone & cupping. Call ${site.phone}.`,
  path: "/gift-cards",
});

export default function GiftCards() {
  if (!site.giftCards.url) notFound();
  const g = site.giftCards;
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Gift cards", path: "/gift-cards" }]}
        eyebrow="Gift cards"
        title="Massage gift cards in Calgary"
        intro={<p>A gift that isn&rsquo;t another candle. Give someone an hour that&rsquo;s actually for them.</p>}
      >
        <div className="mt-6">
          <GiftCardButton variant="primary" className="text-lg" />
        </div>
      </PageHeader>
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-x max-w-3xl space-y-12 text-lg text-forest/85">
          <div>
            <h2 className="h2 text-forest">Who are they for?</h2>
            <p className="mt-5">
              The person who carries everyone else&rsquo;s stress. The one with the sore back from work. The parent who
              hasn&rsquo;t had an hour to themselves all year. They can choose any service, from{" "}
              {site.services.map((s, i) => (
                <span key={s.slug}>
                  {i > 0 && (i === site.services.length - 1 ? " or " : ", ")}
                  <a href={servicePath(s)} className="underline underline-offset-4">
                    {lc(s.name)}
                  </a>
                </span>
              ))}
              , in {cityList()}.
            </p>
          </div>
          {g.delivery && (
            <div>
              <h2 className="h2 text-forest">How are gift cards delivered?</h2>
              <p className="mt-5">{g.delivery}</p>
            </div>
          )}
          {g.neverExpire === true && (
            <div>
              <h2 className="h2 text-forest">Do they expire?</h2>
              <p className="mt-5">No. Gift cards never expire.</p>
            </div>
          )}
          <div>
            <h2 className="h2 text-forest">How do I redeem a gift card?</h2>
            <p className="mt-5">
              Book your appointment online or call {site.phone}, and mention your gift card when you book or at your
              appointment.
            </p>
          </div>
          <GiftCardButton variant="primary" />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
