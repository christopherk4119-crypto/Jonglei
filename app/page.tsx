import { site, activeLocations, cityList } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { businessSchema, personSchema, websiteSchema, graph } from "@/lib/schema";
import { JsonLd } from "@/components/Seo";
import { SplitHero, PressureTiles, NyaSplit, BigLocations } from "@/components/HomeSplit";
import { ForYouIf } from "@/components/ForYouIf";
import { FirstVisit } from "@/components/FirstVisit";
import { Testimonials } from "@/components/Testimonials";
import { FinalCTA } from "@/components/Blocks";

// 54 chars. Homepage owns the brand name.
const title = "Jonglei Massage & Wellness | RMT Calgary & Lethbridge";
const description = `Registered Massage Therapist in ${cityList()}. Swedish, deep tissue, hot stone & cupping. Direct billing available. Call ${site.phone}.`;

export const metadata = pageMetadata({ title, description, path: "/" });

export default function Home() {
  return (
    <>
      <JsonLd data={graph(websiteSchema(), personSchema(), ...activeLocations().map(businessSchema))} />
      {/* Option D "Bold Split": hero with gold offer panel */}
      <SplitHero />
      {/* 1. Services as pressure tiles */}
      <PressureTiles />
      {/* 2. Meet Nya */}
      <NyaSplit />
      {/* 3. Locations in big type */}
      <BigLocations />
      {/* 4. This is for you if… */}
      <ForYouIf />
      {/* 5. Reviews (real only), cream between the two sage bands */}
      <Testimonials />
      {/* 6. First visit */}
      <FirstVisit />
      {/* 7. Final CTA */}
      <FinalCTA heading="Book your massage" />
    </>
  );
}
