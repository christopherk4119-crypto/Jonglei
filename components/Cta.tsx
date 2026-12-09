import { site, tel, primaryBookingUrl, type Location } from "@/lib/site";
import { IconCalendar, IconExternal } from "./Icons";

/**
 * Every Book / Call / Gift card link goes through these so analytics
 * (components/Analytics.tsx) sees each click with its page + location.
 * Empty URL → nothing renders.
 */

type Variant = "primary" | "outline-light" | "outline-dark";
const cls = (v: Variant) => (v === "primary" ? "btn-primary" : v === "outline-light" ? "btn-outline-light" : "btn-outline-dark");

export function BookButton({
  location,
  label = "Book Now",
  variant = "primary",
  className = "",
  icon = false,
}: {
  location?: Location;
  label?: string;
  variant?: Variant;
  className?: string;
  icon?: boolean;
}) {
  const url = location ? location.bookingUrl : primaryBookingUrl();
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-track="book_click"
      data-location={location?.slug ?? "calgary"}
      className={`${cls(variant)} ${className}`}
    >
      {icon && <IconCalendar />}
      {label}
      <span className="sr-only"> (opens booking page in a new tab)</span>
    </a>
  );
}

export function CallButton({
  variant = "outline-light",
  className = "",
  label,
}: {
  variant?: Variant;
  className?: string;
  label?: string;
}) {
  return (
    <a href={tel} data-track="phone_click" className={`${cls(variant)} ${className}`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
      </svg>
      {label ?? `Call ${site.phone}`}
    </a>
  );
}

export function PhoneLink({ className = "" }: { className?: string }) {
  return (
    <a href={tel} data-track="phone_click" className={className}>
      {site.phone}
    </a>
  );
}

export function GiftCardButton({ variant = "outline-light", className = "" }: { variant?: Variant; className?: string }) {
  if (!site.giftCards.url) return null;
  return (
    <a
      href={site.giftCards.url}
      target="_blank"
      rel="noopener noreferrer"
      data-track="gift_card_click"
      className={`${cls(variant)} ${className}`}
    >
      Gift Cards <IconExternal />
    </a>
  );
}
