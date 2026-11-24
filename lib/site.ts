/**
 * ALL business details live here. Edit this file to update the whole site.
 * Anything marked // CONFIRM WITH CLIENT is a placeholder or unverified.
 */

export type Service = {
  id: string;
  name: string;
  short: string;
  description: string;
  suits: string;
  icon: "leaf" | "hands" | "layers" | "stone" | "cup";
};

export const site = {
  name: "Jonglei Massage & Wellness",
  // Vagaro lists the name as "Jonglei Massage And Wellness". Site uses "&". // CONFIRM WITH CLIENT
  shortName: "Jonglei",
  descriptor: "Massage & Wellness in Calgary",
  tagline: "Rooted in care. Restored by touch.", // CONFIRM WITH CLIENT (placeholder brand line)

  owner: {
    name: "Nyamiti Diing",
    firstName: "Nyamiti",
  },

  // CONFIRM WITH CLIENT: the domain (bortown.ca) doesn't match the business name.
  email: "Info@bortown.ca",

  // No phone number yet. Set both fields when one is available,
  // e.g. display: "403-555-1234", tel: "+14035551234". // CONFIRM WITH CLIENT
  phone: null as null | { display: string; tel: string },

  location: {
    city: "Calgary",
    region: "AB",
    regionName: "Alberta",
    country: "CA",
    // No street address provided. Studio vs. mobile service unknown. // CONFIRM WITH CLIENT
    address: null as null | string,
  },

  // Only Calgary is confirmed. Add nearby communities once confirmed. // CONFIRM WITH CLIENT
  serviceAreas: ["Calgary"],

  // Hours not provided. Example format: [{ days: "Mon–Fri", hours: "10am–7pm" }] // CONFIRM WITH CLIENT
  hours: null as null | { days: string; hours: string }[],
  // schema.org openingHours strings, e.g. ["Mo-Fr 10:00-19:00"] // CONFIRM WITH CLIENT
  openingHoursSchema: null as null | string[],

  bookingUrl: "https://www.vagaro.com/jongleimassageandwellness",

  reviews: {
    platform: "Vagaro",
    rating: "5.0",
    count: 1,
    url: "https://www.vagaro.com/jongleimassageandwellness",
    // Google Business Profile review link not provided. // CONFIRM WITH CLIENT
    googleReviewUrl: null as null | string,
  },

  // Social links: none provided. Add { label, url } entries when available. // CONFIRM WITH CLIENT
  social: [] as { label: string; url: string }[],

  // Used for canonical URLs, sitemap and Open Graph. // CONFIRM WITH CLIENT (final domain)
  url: "https://www.jongleimassage.ca",

  heroServiceId: "swedish",

  services: [
    {
      id: "swedish",
      name: "Swedish Relaxation Massage",
      short: "Swedish Relaxation",
      description:
        "Long, flowing strokes with light to medium pressure. A gentle, full-body massage focused on helping you unwind.",
      suits: "A good fit if you're new to massage or simply want to relax.",
      icon: "leaf",
    },
    {
      id: "therapeutic",
      name: "Therapeutic Massage",
      short: "Therapeutic",
      description:
        "A focused session built around the areas you want attention on, like tight shoulders, a stiff neck or a sore lower back.",
      suits: "A good fit if there's a specific spot that's bothering you.",
      icon: "hands",
    },
    {
      id: "deep-tissue",
      name: "Deep Tissue Massage",
      short: "Deep Tissue",
      description:
        "Slower, firmer pressure that works into deeper layers of muscle. Pressure is always adjusted to what feels right for you.",
      suits: "A good fit if you like firm pressure or carry a lot of tension.",
      icon: "layers",
    },
    {
      id: "hot-stone",
      name: "Hot Stone Massage",
      short: "Hot Stone",
      description:
        "Smooth, heated stones are used alongside hands-on massage. The warmth adds a deeply calming feel to the session.",
      suits: "A good fit if you love warmth and want a slower, soothing session.",
      icon: "stone",
    },
    {
      id: "cupping",
      name: "Cupping",
      short: "Cupping",
      description:
        "Cups create gentle suction on the skin to lift and stretch the tissue underneath. It may leave temporary circular marks.",
      suits: "A good fit if you're curious about a different approach to bodywork.",
      icon: "cup",
    },
  ] as Service[],

  keywords: [
    "massage Calgary",
    "Swedish massage Calgary",
    "relaxation massage Calgary",
    "deep tissue massage Calgary",
    "therapeutic massage Calgary",
    "hot stone massage Calgary",
    "cupping Calgary",
  ],

  brand: {
    colors: {
      forest: "#1F3322", // dark base
      cream: "#F5EEDC", // light base + logo colour
      gold: "#C9A04A", // CTA / accent (dark green text on gold)
      goldDeep: "#B08A35", // CTA hover
      sage: "#DDE3D3", // alternate sections
    },
  },
} as const;

export const heroService = site.services.find((s) => s.id === site.heroServiceId)!;
export const mailto = `mailto:${site.email}`;
export const year = new Date().getFullYear();
