import type { Metadata } from "next";
import { site } from "@/lib/site";
import { BookButton, CallButton } from "@/components/Cta";

export const metadata: Metadata = {
  title: { absolute: `Page not found | ${site.name}` },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-forest py-24 text-cream">
      <div className="container-x max-w-2xl text-center">
        <h1 className="text-5xl">This page has moved or doesn&rsquo;t exist.</h1>
        <p className="mt-5 text-lg text-cream/85">
          {site.name} was formerly {site.previousName}. Try the{" "}
          <a href="/" className="text-gold underline underline-offset-4">
            homepage
          </a>{" "}
          or{" "}
          <a href="/services" className="text-gold underline underline-offset-4">
            massage services and prices
          </a>
          .
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <BookButton />
          <CallButton />
        </div>
      </div>
    </section>
  );
}
