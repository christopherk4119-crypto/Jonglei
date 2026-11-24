import { site, mailto } from "@/lib/site";
import { IconPin } from "./Icons";
import { GrainDots } from "./SwirlDivider";

export function ServiceArea() {
  const others = site.serviceAreas.filter((a) => a !== site.location.city);
  return (
    <section id="area" className="bg-sage py-24 sm:py-28">
      <div className="container-x grid items-center gap-12 md:grid-cols-2">
        <div data-reveal>
          <p className="eyebrow text-gold-ink">
            <GrainDots /> Where I am
          </p>
          <h2 className="h2">
            Serving {site.location.city}, {site.location.region}
          </h2>
          <p className="mt-5 text-lg text-forest/80">
            {site.name} is based in {site.location.city}.
            {site.location.address ? ` You'll find me at ${site.location.address}.` : ""}
          </p>
          {/* Studio address or mobile service area not provided. // CONFIRM WITH CLIENT */}

          <ul className="mt-7 flex flex-wrap gap-2.5">
            <li className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 font-semibold text-cream">
              <IconPin className="h-4 w-4 text-gold" /> {site.location.city}
            </li>
            {others.map((a) => (
              <li key={a} className="rounded-full border border-forest/30 bg-cream px-4 py-2">
                {a}
              </li>
            ))}
          </ul>

          <p className="mt-8 font-semibold">Not sure if I&rsquo;m close to you?</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <a href={mailto} className="btn-outline-dark">
              Email {site.owner.firstName}
            </a>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Now <span className="sr-only">(opens Vagaro in a new tab)</span>
            </a>
          </div>
        </div>

        {/* Stylized map: Bow & Elbow rivers meeting in Calgary. Decorative only. */}
        <div data-reveal className="relative mx-auto w-full max-w-md">
          <svg viewBox="0 0 400 400" className="h-auto w-full" role="img" aria-label={`Stylized map with ${site.location.city} marked`}>
            <circle cx="200" cy="200" r="190" fill="#1F3322" />
            <circle cx="200" cy="200" r="150" fill="none" stroke="#F5EEDC" strokeOpacity=".12" strokeDasharray="2 8" />
            <circle cx="200" cy="200" r="100" fill="none" stroke="#F5EEDC" strokeOpacity=".16" strokeDasharray="2 8" />
            {/* grid streets */}
            <g stroke="#F5EEDC" strokeOpacity=".07">
              {[80, 120, 160, 240, 280, 320].map((v) => (
                <g key={v}>
                  <line x1={v} y1="40" x2={v} y2="360" />
                  <line x1="40" y1={v} x2="360" y2={v} />
                </g>
              ))}
            </g>
            {/* Bow River */}
            <path d="M30 140 C90 150 120 120 170 160 C210 192 250 180 300 220 C330 244 350 280 372 300" fill="none" stroke="#C9A04A" strokeWidth="6" strokeLinecap="round" strokeOpacity=".8" />
            {/* Elbow River */}
            <path d="M120 360 C140 320 130 290 160 260 C180 240 180 210 205 188" fill="none" stroke="#C9A04A" strokeWidth="4" strokeLinecap="round" strokeOpacity=".6" />
            {/* pin */}
            <circle cx="200" cy="190" r="34" fill="#C9A04A" fillOpacity=".18">
              <animate attributeName="r" values="26;40;26" dur="3.5s" repeatCount="indefinite" />
            </circle>
            <path d="M200 214s-18-16-18-30a18 18 0 0 1 36 0c0 14-18 30-18 30Z" fill="#F5EEDC" />
            <circle cx="200" cy="184" r="6" fill="#1F3322" />
            <text x="200" y="245" textAnchor="middle" fill="#F5EEDC" fontFamily="Georgia, serif" fontSize="22">
              {site.location.city}
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
