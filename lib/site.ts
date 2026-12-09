/**
 * SINGLE SOURCE OF TRUTH for every business fact on the site.
 * Titles, schema, sitemap, footer, phone links and buttons all read from here.
 *
 * RULE: an empty value ("", null, []) means the thing does NOT render anywhere.
 * Never put placeholder text in here — leave it empty until it's confirmed.
 * Every open question is tracked in NEEDS-CONFIRMATION.md.
 */

export type Hours = {
  /** schema.org day names */
  days: ("Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday")[];
  opens: string; // "09:00" (24h)
  closes: string; // "18:00" (24h)
};

export type Location = {
  slug: "calgary" | "lethbridge";
  city: string;
  province: string;
  address: string;
  postal: string;
  hours: Hours[];
  geo: { lat: number | null; lng: number | null };
  bookingUrl: string;
  gbpUrl: string; // Google Business Profile URL (for sameAs)
  reviewUrl: string; // Google "write a review" link → /review/<slug>
  googleReviewCount: number | null;
  active: boolean;
  /** Real local content. Empty arrays/strings don't render. */
  neighbourhoods: string[];
  landmarks: string[];
  parking: string;
  transit: string;
  travelTimes: string[];
  /** true = the "from $X" prices in services[] apply at this location */
  usesStandardPricing: boolean;
  lastModified: string; // YYYY-MM-DD, bump when the page content changes
};

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  keyword: string; // the phrase this page owns
  title: string;
  description: string;
  /** Calgary standard rates by minutes. null = not offered at that length. */
  prices: Partial<Record<45 | 60 | 75 | 90 | 120, number>>;
  pricesAreFrom: boolean; // deep tissue prices are "from"
  oneLiner: string; // who it's for, one line (cards)
  related: string[];
  lastModified: string;
};

export const site = {
  name: "Jonglei Massage & Wellness",
  shortName: "Jonglei",
  previousName: "Bor Town Massage & Wellness",
  owner: 'Nyamiti "Nya" Diing',
  ownerFirstName: "Nya",
  ownerFullName: "Nyamiti Diing",
  // CONFIRM — check spelling of the association & number against her certificate.
  credentials: "Registered Massage Therapist, CMMOTA #5195",
  jobTitle: "Registered Massage Therapist",
  domain: "https://jongleimassage.ca", // non-www canonical host. Nothing else hardcodes a URL.
  phone: "(368) 886-1564", // must match Google Business Profile formatting exactly
  phoneRaw: "+13688861564",
  email: "", // NEEDS CONFIRMATION — new address on jongleimassage.ca
  yearsExperience: null as number | null, // NEEDS CONFIRMATION — sources say both 8 and 15

  locations: [
    {
      slug: "calgary",
      city: "Calgary",
      province: "AB",
      address: "", // NEEDS CONFIRMATION — three versions exist
      postal: "",
      hours: [], // NEEDS CONFIRMATION — must match Google profile exactly
      geo: { lat: null, lng: null },
      bookingUrl: "https://www.vagaro.com/jongleimassageandwellness/book-now",
      gbpUrl: "",
      reviewUrl: "",
      googleReviewCount: null,
      active: true,
      neighbourhoods: [],
      landmarks: [],
      parking: "",
      transit: "",
      travelTimes: [],
      usesStandardPricing: true,
      lastModified: "2026-12-09",
    },
    {
      slug: "lethbridge",
      city: "Lethbridge",
      province: "AB",
      address: "249 12A Street North",
      postal: "T1H 2J2",
      hours: [], // NEEDS CONFIRMATION — five versions exist
      geo: { lat: null, lng: null },
      bookingUrl: "", // NEEDS CONFIRMATION — separate Vagaro account
      gbpUrl: "",
      reviewUrl: "",
      googleReviewCount: 25, // 25 five-star Google reviews (per client brief)
      active: true, // may become false — flipping this removes the page, nav, schema, sitemap entry and card
      neighbourhoods: [],
      landmarks: [],
      parking: "",
      transit: "",
      travelTimes: [],
      usesStandardPricing: false, // Lethbridge pricing differs and is unconfirmed
      lastModified: "2026-12-09",
    },
  ] as Location[],

  social: { facebook: "", instagram: "" }, // NEEDS CONFIRMATION — handles changing

  cancellation:
    "24 hours' notice is required for cancellations or rescheduling. Cancellations made with less than 24 hours' notice will be charged 50% of the session fee. Missed appointments without notice (no-shows) will be charged 100% of the session fee.",
  lateArrival: "Late arrivals are charged the full session fee.",

  payment: ["Direct billing", "Cash", "Debit", "E-transfer", "Major credit cards"],
  directBilling: true, // CONFIRM which insurers
  insurers: [] as string[], // NEEDS CONFIRMATION — e.g. Alberta Blue Cross, Sun Life, Manulife…

  /** New-client offer. CONFIRM exact offer and price with Nya before launch. */
  firstVisit: { fromPrice: 57 as number | null },
  /** She also runs Seniors rates and rolling promos — mentioned, never hard-coded. */
  otherRatesExist: true,

  giftCards: {
    url: "", // NEEDS CONFIRMATION — Vagaro gift certificate page. Empty = buttons + /gift-cards page hidden.
    neverExpire: null as boolean | null, // NEEDS CONFIRMATION
    delivery: "", // NEEDS CONFIRMATION — e.g. "emailed instantly, or printed"
  },

  /**
   * Site-wide dismissible banner. Each message shows between its dates
   * (inclusive, Alberta time). Edit text/dates here — no code change needed.
   * url "" = the Calgary booking URL.
   */
  promoBanners: [
    {
      from: "2026-12-01",
      to: "2026-12-31",
      text: "Still have 2026 massage benefits? Most plans expire December 31 — book before you lose them.",
      cta: "Book now",
      url: "",
    },
    {
      from: "2027-01-01",
      to: "2027-01-31",
      text: "Your 2027 benefits have reset — book your first session of the year.",
      cta: "Book now",
      url: "",
    },
  ],

  /** IndexNow key — must match the file /public/<key>.txt. Run `npm run indexnow` after deploys. */
  indexNowKey: "73b4fd9e1561c006853f93024fc48a32",

  analytics: {
    ga4Id: "", // e.g. "G-XXXXXXXXXX". Empty = no analytics script at all.
  },

  /** Formspree (or similar) endpoint. Empty = the contact form doesn't render. */
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",

  /** Photos in /public/images. A file that doesn't exist renders as a brand-colour block. */
  images: {
    nya: { src: "/images/nya-massage-therapist-calgary.webp", alt: "Nya Diing, Registered Massage Therapist, in her Calgary treatment room" },
    roomCalgary: { src: "/images/treatment-room-calgary-jonglei-massage.webp", alt: "Massage treatment room at Jonglei Massage & Wellness in Calgary" },
    roomLethbridge: { src: "/images/treatment-room-lethbridge-jonglei-massage.webp", alt: "Massage treatment room at Jonglei Massage & Wellness in Lethbridge" },
    deepTissue: { src: "/images/deep-tissue-massage-calgary.webp", alt: "Deep tissue massage session in Calgary" },
  },

  /** "This is for you if…" — CONFIRM WITH CLIENT: her real client base decides this list. */
  forYouIf: [
    "You carry chronic tension in your back, neck or shoulders",
    "Your body aches from physical work, or from long hours at a desk or behind the wheel",
    "Stress has settled into your body and you can't shake it",
    "You want to move more easily and recover between workouts or busy weeks",
  ],

  services: [
    {
      slug: "swedish-massage",
      name: "Swedish Relaxation Massage",
      shortName: "Swedish",
      keyword: "Swedish massage Calgary",
      title: "Swedish Massage Calgary | Relaxation Massage",
      description: "",
      prices: { 60: 100, 75: 110, 90: 125, 120: 170 },
      pricesAreFrom: false,
      oneLiner: "For unwinding — gentle, flowing pressure when stress is the main thing you're carrying.",
      related: ["therapeutic-massage", "hot-stone-massage", "deep-tissue-massage"],
      lastModified: "2026-12-09",
    },
    {
      slug: "therapeutic-massage",
      name: "Therapeutic Massage",
      shortName: "Therapeutic",
      keyword: "therapeutic massage Calgary",
      title: "Therapeutic Massage Calgary | Jonglei RMT",
      description: "",
      prices: { 45: 80, 60: 105, 75: 120, 90: 135.75, 120: 180 },
      pricesAreFrom: false,
      oneLiner: "For a specific problem area — a stiff neck, a sore low back, shoulders that won't let go.",
      related: ["deep-tissue-massage", "cupping-therapy", "swedish-massage"],
      lastModified: "2026-12-09",
    },
    {
      slug: "deep-tissue-massage",
      name: "Deep Tissue Massage",
      shortName: "Deep Tissue",
      keyword: "deep tissue massage Calgary",
      title: "Deep Tissue Massage Calgary | Jonglei RMT",
      description: "",
      prices: { 45: 85, 60: 110, 75: 130, 90: 145, 120: 186.67 },
      pricesAreFrom: true,
      oneLiner: "For deep, stubborn tension and people who like firm pressure.",
      related: ["therapeutic-massage", "cupping-therapy", "swedish-massage"],
      lastModified: "2026-12-09",
    },
    {
      slug: "hot-stone-massage",
      name: "Hot Stone Massage",
      shortName: "Hot Stone",
      keyword: "hot stone massage Calgary",
      title: "Hot Stone Massage Calgary | Jonglei RMT",
      description: "",
      prices: { 60: 120, 75: 145, 90: 155 },
      pricesAreFrom: false,
      oneLiner: "For people who run cold, or want warmth to help tight muscles soften.",
      related: ["swedish-massage", "deep-tissue-massage", "therapeutic-massage"],
      lastModified: "2026-12-09",
    },
    {
      slug: "cupping-therapy",
      name: "Cupping Therapy",
      shortName: "Cupping",
      keyword: "cupping therapy Calgary",
      title: "Cupping Therapy Calgary | Jonglei RMT",
      description: "",
      prices: { 60: 115, 75: 125, 90: 140 },
      pricesAreFrom: false,
      oneLiner: "For tight, restricted areas — suction lifts the tissue instead of pressing into it.",
      related: ["deep-tissue-massage", "therapeutic-massage", "hot-stone-massage"],
      lastModified: "2026-12-09",
    },
  ] as Service[],

  /** Content dates for the sitemap's <lastmod>. Bump when a page's content changes. */
  pageDates: {
    home: "2026-12-09",
    services: "2026-12-09",
    about: "2026-12-09",
    contact: "2026-12-09",
    giftCards: "2026-12-09",
    privacy: "2026-12-09",
    terms: "2026-12-09",
  },
};

/* ---------- derived helpers ---------- */

export const activeLocations = () => site.locations.filter((l) => l.active);
export const locationBySlug = (slug: string) => activeLocations().find((l) => l.slug === slug);
export const locationPath = (l: Location) => `/massage-${l.slug}`;
export const serviceBySlug = (slug: string) => site.services.find((s) => s.slug === slug);
export const servicePath = (s: Service) => `/services/${s.slug}`;
export const abs = (path = "/") => (path === "/" ? `${site.domain}/` : `${site.domain}${path}`);

/** The default booking URL (first active location that has one). */
export const primaryBookingUrl = () => activeLocations().find((l) => l.bookingUrl)?.bookingUrl ?? "";

export function fromPrice(s: Service): number {
  return Math.min(...Object.values(s.prices).filter((v): v is number => typeof v === "number"));
}
export function durations(s: Service): number[] {
  return Object.keys(s.prices).map(Number).sort((a, b) => a - b);
}
export const money = (n: number) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);

export const cityList = () => {
  const c = activeLocations().map((l) => l.city);
  return c.length > 1 ? `${c.slice(0, -1).join(", ")} & ${c[c.length - 1]}` : c[0] ?? "";
};

export const fullAddress = (l: Location) =>
  l.address ? `${l.address}, ${l.city}, ${l.province}${l.postal ? ` ${l.postal}` : ""}` : "";

export const mailto = site.email ? `mailto:${site.email}` : "";
export const tel = `tel:${site.phoneRaw}`;
export const year = new Date().getFullYear();

/** Lower-case a service name for use mid-sentence, keeping "Swedish" capitalised. */
export const lc = (n: string) => n.toLowerCase().replace("swedish", "Swedish");
