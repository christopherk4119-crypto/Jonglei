import { site, mailto } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { IconMail, IconPin, IconClock, IconCalendar, IconExternal } from "./Icons";
import { GrainDots } from "./SwirlDivider";

export function Contact() {
  return (
    <section id="contact" className="bg-forest py-24 text-cream sm:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow text-gold">
            <GrainDots /> Get in touch
          </p>
          <h2 className="h2">Book Your Massage</h2>
          <p className="mt-5 text-lg text-cream/80">
            The fastest way is to book online. Have a question first? Send me a note and I&rsquo;ll reply by email.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <aside className="space-y-6" data-reveal>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full py-4 text-lg">
              <IconCalendar /> Book Now on Vagaro <IconExternal />
            </a>

            <ul className="space-y-5 rounded-xl border border-cream/10 p-6">
              <li className="flex gap-4">
                <IconMail className="mt-1 h-6 w-6 shrink-0 text-gold" />
                <div>
                  <p className="text-sm uppercase tracking-widest text-cream/60">Email</p>
                  <a href={mailto} className="break-all font-serif text-2xl hover:text-gold">
                    {site.email}
                  </a>
                </div>
              </li>
              {site.phone && (
                <li className="flex gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-widest text-cream/60">Phone</p>
                    <a href={`tel:${site.phone.tel}`} className="font-serif text-3xl font-semibold hover:text-gold">
                      {site.phone.display}
                    </a>
                  </div>
                </li>
              )}
              <li className="flex gap-4">
                <IconPin className="mt-1 h-6 w-6 shrink-0 text-gold" />
                <div>
                  <p className="text-sm uppercase tracking-widest text-cream/60">Location</p>
                  <p className="font-serif text-2xl">
                    {site.location.city}, {site.location.region}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <IconClock className="mt-1 h-6 w-6 shrink-0 text-gold" />
                <div>
                  <p className="text-sm uppercase tracking-widest text-cream/60">Hours</p>
                  {site.hours ? (
                    <ul>
                      {site.hours.map((h) => (
                        <li key={h.days}>
                          {h.days}: {h.hours}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-cream/85">
                      By appointment.{" "}
                      <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-gold">
                        See open times on Vagaro
                      </a>
                    </p>
                  )}
                </div>
              </li>
            </ul>
          </aside>

          <div data-reveal>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
