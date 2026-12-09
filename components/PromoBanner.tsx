import { site, primaryBookingUrl } from "@/lib/site";
import { PromoDismiss } from "./PromoDismiss";

/** Today's date in Alberta, YYYY-MM-DD. */
const todayAB = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Edmonton" });

/**
 * Site-wide benefits banner, rendered on the server from config dates.
 * Pages revalidate hourly (see app/layout.tsx), so messages switch on their own.
 * Dismissal is per browser session; an inline script in <head> hides it before paint (no layout shift).
 */
export function PromoBanner() {
  const today = todayAB();
  const banner = site.promoBanners.find((b) => b.from <= today && today <= b.to);
  const url = banner?.url || primaryBookingUrl();
  if (!banner || !url) return null;
  return (
    <div id="promo-banner" className="relative bg-gold text-forest">
      <div className="container-x flex min-h-[48px] items-center justify-center gap-x-4 gap-y-1 py-2 pr-12 text-center text-[15px] font-medium sm:flex-row">
        <p>
          {banner.text}{" "}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            data-track="book_click"
            data-location="banner"
            className="whitespace-nowrap font-bold underline decoration-2 underline-offset-4"
          >
            {banner.cta} →
          </a>
        </p>
      </div>
      <PromoDismiss />
    </div>
  );
}
