import { site, mailto, activeLocations, locationPath, fullAddress } from "@/lib/site";
import { generalFaqs } from "@/lib/faq";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, FinalCTA, HoursList, InsurerList } from "@/components/Blocks";
import { BookButton, CallButton } from "@/components/Cta";
import { ContactForm } from "@/components/ContactForm";
import { FAQ } from "@/components/FAQ";
import { IconMail, IconPin } from "@/components/Icons";

export const metadata = pageMetadata({
  title: `Contact & FAQ | ${site.name}`,
  description: `Book, call or ask a question. Payment, direct billing, cancellation policy and what to expect at your first massage. Call ${site.phone}.`,
  path: "/contact",
});

export default function Contact() {
  const locs = activeLocations();
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact"
        title="Book, call or ask a question"
        intro={<p>The fastest way to book is online. For anything else, call me. I&rsquo;m happy to help you choose.</p>}
      />

      <section className="bg-cream py-20 sm:py-24">
        <div className={`container-x grid gap-10 ${site.formEndpoint ? "lg:grid-cols-[1fr_1.3fr]" : "max-w-3xl"}`}>
          <div className="space-y-6">
            <div className="rounded-xl bg-forest p-7 text-cream shadow-soft">
              <p className="text-sm uppercase tracking-widest text-cream/60">Phone</p>
              <a href={`tel:${site.phoneRaw}`} data-track="phone_click" className="font-serif text-4xl font-semibold hover:text-gold">
                {site.phone}
              </a>
              {site.email && (
                <p className="mt-4 flex items-center gap-2">
                  <IconMail className="h-5 w-5 text-gold" />
                  <a href={mailto} className="break-all hover:text-gold">
                    {site.email}
                  </a>
                </p>
              )}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <BookButton />
                <CallButton label="Call now" />
              </div>
            </div>

            {locs.map((l) => (
              <div key={l.slug} className="rounded-xl bg-white/70 p-6 ring-1 ring-forest/10">
                <h2 className="text-3xl">
                  <a href={locationPath(l)} className="hover:text-gold-ink">
                    {l.city}
                  </a>
                </h2>
                <p className="mt-3 flex gap-2">
                  <IconPin className="mt-1 h-5 w-5 shrink-0 text-gold-ink" />
                  {fullAddress(l) || `${l.city}, ${l.province}`}
                </p>
                <div className="mt-3">
                  <HoursList l={l} tone="dark" />
                </div>
              </div>
            ))}

            <div className="rounded-xl bg-white/70 p-6 ring-1 ring-forest/10">
              <h2 className="text-3xl">Payment</h2>
              <p className="mt-3">{site.payment.join(" · ")}</p>
              <div className="mt-5">
                <InsurerList />
              </div>
            </div>
          </div>

          {site.formEndpoint && (
            <div>
              <h2 className="h2 mb-6">Send a message</h2>
              <ContactForm />
            </div>
          )}
        </div>
      </section>

      <FAQ faqs={generalFaqs()} heading="Frequently asked questions" tone="sage" />
      <FinalCTA />
    </>
  );
}
