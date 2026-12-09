import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/Blocks";

/** Have reviewed before launch (see NEEDS-CONFIRMATION.md). Cancellation text is verbatim from config. */
export const metadata = pageMetadata({
  title: `Terms of Service | ${site.name}`,
  description: `Booking, cancellation, late arrival and payment terms for ${site.name}, plus terms for using this website. Questions? Call ${site.phone}.`,
  path: "/terms",
});

export default function Terms() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Terms", path: "/terms" }]} title="Terms of service" />
      <section className="bg-cream py-16">
        <div className="container-x max-w-3xl space-y-8 text-lg text-forest/85 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-forest">
          <p className="text-sm text-forest/60">Last updated {site.pageDates.terms}</p>
          <div>
            <h2>Cancellations and rescheduling</h2>
            <p className="mt-3">{site.cancellation}</p>
          </div>
          <div>
            <h2>Late arrivals</h2>
            <p className="mt-3">{site.lateArrival}</p>
          </div>
          <div>
            <h2>Payment</h2>
            <p className="mt-3">We accept {site.payment.join(", ").toLowerCase()}.</p>
          </div>
          <div>
            <h2>Prices</h2>
            <p className="mt-3">
              Prices shown on this website are a guide. Current prices are shown on the booking page when you book.
            </p>
          </div>
          <div>
            <h2>Health information</h2>
            <p className="mt-3">
              Massage therapy is not a substitute for medical care. Please tell your therapist about any health
              conditions, injuries, medications or pregnancy before your session, and consult your doctor about medical
              concerns.
            </p>
          </div>
          <div>
            <h2>Using this website</h2>
            <p className="mt-3">
              The content on this website is for general information. We work to keep it accurate but can&rsquo;t
              guarantee it is always complete or current. Links to other websites, including our booking provider, are
              governed by those websites&rsquo; own terms.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
