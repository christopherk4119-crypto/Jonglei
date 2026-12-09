import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/Blocks";

/** Describes what THIS website actually does. Have it reviewed before launch (see NEEDS-CONFIRMATION.md). */
export const metadata = pageMetadata({
  title: `Privacy Policy | ${site.name}`,
  description: `How ${site.name} handles information collected through this website, including analytics and booking links. Questions? Call ${site.phone}.`,
  path: "/privacy",
});

export default function Privacy() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Privacy", path: "/privacy" }]} title="Privacy policy" />
      <section className="bg-cream py-16">
        <div className="container-x max-w-3xl space-y-8 text-lg text-forest/85 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-forest">
          <p className="text-sm text-forest/60">Last updated {site.pageDates.privacy}</p>
          <div>
            <h2>Who we are</h2>
            <p className="mt-3">
              This website is operated by {site.name}, a massage therapy practice in Alberta, Canada. You can reach us at{" "}
              {site.phone}
              {site.email ? ` or ${site.email}` : ""}.
            </p>
          </div>
          <div>
            <h2>Booking</h2>
            <p className="mt-3">
              Appointments are booked through Vagaro, a third-party booking service. When you click a booking link you
              leave this website, and the information you enter is handled under Vagaro&rsquo;s own privacy policy.
            </p>
          </div>
          {site.formEndpoint && (
            <div>
              <h2>Contact form</h2>
              <p className="mt-3">
                If you use our contact form, we receive the name, email, phone number (optional) and message you send,
                and use them only to reply to you. The form is processed by a third-party form service.
              </p>
            </div>
          )}
          {site.analytics.ga4Id && (
            <div>
              <h2>Analytics</h2>
              <p className="mt-3">
                We use Google Analytics to understand how visitors use this website, for example which pages are
                visited and how many people click to book or call. Google Analytics uses cookies and collects
                information such as your approximate location, device and browser. It does not give us your name or
                contact details. You can opt out with Google&rsquo;s browser add-on or your browser&rsquo;s cookie
                settings.
              </p>
            </div>
          )}
          <div>
            <h2>Health information</h2>
            <p className="mt-3">
              Health information you share during your intake or treatment is part of your client record. It is kept
              confidential and is not collected through this website.
            </p>
          </div>
          <div>
            <h2>Questions</h2>
            <p className="mt-3">
              To ask what personal information we hold about you, or to correct it, call {site.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
