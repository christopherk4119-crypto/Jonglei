import { site, activeLocations, cityList } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { businessSchema, personSchema, websiteSchema, graph } from "@/lib/schema";
import { JsonLd } from "@/components/Seo";
import { Hero } from "@/components/Hero";
import { MeetNya } from "@/components/Story";
import { ForYouIf } from "@/components/ForYouIf";
import { Services } from "@/components/Services";
import { FirstVisit } from "@/components/FirstVisit";
import { Testimonials } from "@/components/Testimonials";
import { LocationCards, InsurerList, FinalCTA } from "@/components/Blocks";
import { GrainDots } from "@/components/SwirlDivider";

// 54 chars. Homepage owns the brand name.
const title = "Jonglei Massage & Wellness | RMT Calgary & Lethbridge";
const description = `Registered Massage Therapist in ${cityList()}. Swedish, deep tissue, hot stone & cupping. Direct billing available. Call ${site.phone}.`;

export const metadata = pageMetadata({ title, description, path: "/" });

export default function Home() {
  return (
    <>
      <JsonLd data={graph(websiteSchema(), personSchema(), ...activeLocations().map(businessSchema))} />
      {/* Above the fold: promise, Book Now, phone, direct billing, address + hours */}
      <Hero />
      {/* 1. Meet Nya */}
      <MeetNya />
      {/* 2. This is for you if… */}
      <ForYouIf />
      {/* 3. Location cards */}
      <section id="locations" className="bg-cream py-20 sm:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <p className="eyebrow text-gold-ink">
              <GrainDots /> Locations
            </p>
            <h2 className="h2">Where to find me</h2>
          </div>
          <div className="mt-12">
            <LocationCards />
          </div>
          <div className="mt-10 flex justify-center">
            <InsurerList />
          </div>
        </div>
      </section>
      {/* 4. Services */}
      <Services />
      {/* 5. First visit */}
      <FirstVisit />
      {/* 6. Reviews (real only) */}
      <Testimonials />
      {/* 7. Final CTA */}
      <FinalCTA heading="Book your massage" />
    </>
  );
}
