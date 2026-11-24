import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ValueStrip } from "@/components/ValueStrip";
import { FeaturedService } from "@/components/FeaturedService";
import { Services } from "@/components/Services";
import { FirstVisit } from "@/components/FirstVisit";
import { Story } from "@/components/Story";
import { Testimonials } from "@/components/Testimonials";
import { ServiceArea } from "@/components/ServiceArea";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { RevealObserver } from "@/components/RevealObserver";
import { site } from "@/lib/site";
import { faqs } from "@/lib/faq";

function JsonLd() {
  const business: Record<string, unknown> = {
    "@context": "https://schema.org",
    // schema.org has no dedicated massage type; HealthAndBeautyBusiness is the closest fit.
    "@type": "HealthAndBeautyBusiness",
    name: site.name,
    alternateName: "Jonglei Massage And Wellness",
    url: site.url,
    image: `${site.url}/opengraph-image`,
    founder: { "@type": "Person", name: site.owner.name },
    email: site.email, // CONFIRM WITH CLIENT (bortown.ca domain)
    // telephone: "+1XXXXXXXXXX", // CONFIRM WITH CLIENT (not provided)
    // openingHours: ["Mo-Fr 10:00-19:00"], // CONFIRM WITH CLIENT
    address: {
      "@type": "PostalAddress",
      // streetAddress: "", // CONFIRM WITH CLIENT
      addressLocality: site.location.city,
      addressRegion: site.location.region,
      addressCountry: site.location.country,
    },
    areaServed: site.serviceAreas.map((a) => ({ "@type": "City", name: a })),
    sameAs: [site.bookingUrl, ...site.social.map((s) => s.url)],
    potentialAction: { "@type": "ReserveAction", target: site.bookingUrl },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Massage services",
      itemListElement: site.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.description },
      })),
    },
    // aggregateRating intentionally omitted: Google disallows self-serving review markup
    // for LocalBusiness, and 1 review is too thin to mark up anyway.
  };
  if (site.phone) business.telephone = site.phone.tel;
  if (site.openingHoursSchema) business.openingHours = site.openingHoursSchema;

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs
      .filter((f) => f.confirmed)
      .map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([business, faq]).replace(/</g, "\\u003c") }}
    />
  );
}

export default function Home() {
  return (
    <>
      <JsonLd />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-forest"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <ValueStrip />
        <FeaturedService />
        <Services />
        <FirstVisit />
        <Story />
        <Testimonials />
        <ServiceArea />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <MobileCallBar />
      <RevealObserver />
    </>
  );
}
