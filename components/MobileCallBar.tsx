import { site, mailto } from "@/lib/site";
import { IconCalendar, IconMail } from "./Icons";

/**
 * Mobile sticky bottom bar. No phone number yet, so it carries
 * "Book Now" + "Email". When site.phone is set, a Call button is added.
 */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cream/10 bg-forest/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="flex gap-2.5">
        <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1">
          <IconCalendar /> Book Now
        </a>
        {site.phone && (
          <a href={`tel:${site.phone.tel}`} className="btn-outline-light flex-1">
            Call
          </a>
        )}
        <a href={mailto} className="btn-outline-light flex-1">
          <IconMail /> Email
        </a>
      </div>
    </div>
  );
}
