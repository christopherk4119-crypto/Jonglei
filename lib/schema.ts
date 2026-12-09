import {
  site,
  abs,
  activeLocations,
  locationPath,
  servicePath,
  fromPrice,
  type Location,
  type Service,
} from "./site";
import type { Faq } from "./faq";

const businessId = (l: Location) => `${abs(locationPath(l))}#business`;
export const personId = () => `${abs("/about")}#nya`;

const sameAs = (l?: Location) =>
  [l?.gbpUrl, l?.bookingUrl, site.social.facebook, site.social.instagram].filter(Boolean) as string[];

/** HealthAndBeautyBusiness — one per active location. (Not MedicalBusiness: massage isn't regulated in Alberta.) */
export function businessSchema(l: Location) {
  const prices = site.services.map(fromPrice);
  const s: Record<string, unknown> = {
    "@type": "HealthAndBeautyBusiness",
    "@id": businessId(l),
    name: site.name,
    url: abs(locationPath(l)),
    telephone: site.phoneRaw,
    image: abs("/opengraph-image"),
    address: {
      "@type": "PostalAddress",
      ...(l.address ? { streetAddress: l.address } : {}),
      addressLocality: l.city,
      addressRegion: l.province,
      ...(l.postal ? { postalCode: l.postal } : {}),
      addressCountry: "CA",
    },
    areaServed: { "@type": "City", name: l.city },
    founder: { "@id": personId() },
    paymentAccepted: site.payment.join(", "),
  };
  if (site.email) s.email = site.email;
  if (l.geo.lat !== null && l.geo.lng !== null) {
    s.geo = { "@type": "GeoCoordinates", latitude: l.geo.lat, longitude: l.geo.lng };
  }
  if (l.hours.length) {
    s.openingHoursSpecification = l.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
      opens: h.opens,
      closes: h.closes,
    }));
  }
  if (l.usesStandardPricing) s.priceRange = `$${Math.min(...prices)}+`;
  const links = sameAs(l);
  if (links.length) s.sameAs = links;
  if (l.bookingUrl) s.potentialAction = { "@type": "ReserveAction", target: l.bookingUrl };
  return s;
}

export function personSchema() {
  return {
    "@type": "Person",
    "@id": personId(),
    name: site.ownerFullName,
    alternateName: site.ownerFirstName,
    jobTitle: site.jobTitle,
    url: abs("/about"),
    worksFor: activeLocations().map((l) => ({ "@id": businessId(l) })),
  };
}

export function serviceSchema(s: Service) {
  const locs = activeLocations();
  return {
    "@type": "Service",
    "@id": `${abs(servicePath(s))}#service`,
    name: s.name,
    serviceType: s.name,
    url: abs(servicePath(s)),
    provider: locs.map((l) => ({ "@id": businessId(l) })),
    areaServed: locs.map((l) => ({ "@type": "City", name: l.city })),
    offers: {
      "@type": "Offer",
      price: fromPrice(s).toFixed(2),
      priceCurrency: "CAD",
      description: `Calgary standard rate, from`,
      url: abs(servicePath(s)),
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function websiteSchema() {
  return { "@type": "WebSite", "@id": `${abs("/")}#website`, url: abs("/"), name: site.name };
}

/** Wrap a list of nodes in one @graph. */
export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
