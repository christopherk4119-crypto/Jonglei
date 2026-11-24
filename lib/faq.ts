import { site } from "./site";

/**
 * FAQ content. Answers marked CONFIRM WITH CLIENT are placeholders.
 * They are shown on the page in [brackets] and EXCLUDED from FAQPage schema
 * until confirmed (set confirmed: true once the real answer is in).
 */
export const faqs: { q: string; a: string; confirmed: boolean }[] = [
  {
    q: "Which massage should I book?",
    a: `If you mainly want to relax, Swedish relaxation is a good place to start. If there's a specific area that's tight or sore, therapeutic or deep tissue may suit you better. Hot stone adds warmth to a slower session, and cupping uses gentle suction cups. Still unsure? Email ${site.email} and I'll help you choose.`,
    confirmed: true,
  },
  {
    q: "How much does a massage cost, and how long are sessions?",
    a: "Current pricing, session options and open times are on my Vagaro booking page. Tap any “Book Now” button to see them.",
    // Verify Vagaro lists prices/durations publicly. // CONFIRM WITH CLIENT
    confirmed: true,
  },
  {
    q: "Are you a Registered Massage Therapist (RMT)?",
    a: "[Answer coming soon. RMT status and association membership to be confirmed.]", // CONFIRM WITH CLIENT
    confirmed: false,
  },
  {
    q: "Can I get an insurance receipt or direct billing?",
    a: "[Answer coming soon. Insurance receipts and direct billing to be confirmed.]", // CONFIRM WITH CLIENT
    confirmed: false,
  },
  {
    q: "Where are you located?",
    a: `I'm based in ${site.location.city}, ${site.location.region}. [Exact location details coming soon.]`, // CONFIRM WITH CLIENT (studio address or mobile)
    confirmed: false,
  },
  {
    q: "What if I need to cancel or reschedule?",
    a: "[Cancellation policy coming soon.]", // CONFIRM WITH CLIENT
    confirmed: false,
  },
];
