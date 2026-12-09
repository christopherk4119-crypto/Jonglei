import { site, tel, primaryBookingUrl } from "@/lib/site";
import { IconCalendar } from "./Icons";

/** Mobile sticky bottom bar on every page: Book Now + Call. */
export function MobileCallBar() {
  const booking = primaryBookingUrl();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cream/10 bg-forest/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="flex gap-2.5">
        {booking && (
          <a
            href={booking}
            target="_blank"
            rel="noopener noreferrer"
            data-track="book_click"
            data-location="calgary"
            className="btn-primary flex-1"
          >
            <IconCalendar /> Book Now
          </a>
        )}
        <a href={tel} data-track="phone_click" className="btn-outline-light flex-1" aria-label={`Call ${site.phone}`}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
          </svg>
          Call
        </a>
      </div>
    </div>
  );
}
