import { site } from "@/lib/site";
import { IconArrow } from "./Icons";

export function ValueStrip() {
  return (
    <div className="bg-gold text-forest">
      <div className="container-x flex flex-col items-center justify-center gap-2 py-5 text-center sm:flex-row sm:gap-4">
        <p className="font-serif text-2xl font-semibold">Booking now in {site.location.city}.</p>
        <a
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold underline decoration-2 underline-offset-4 hover:decoration-forest/40"
        >
          See open times on Vagaro <IconArrow />
        </a>
      </div>
    </div>
  );
}
