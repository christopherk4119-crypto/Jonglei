import { notFound, redirect } from "next/navigation";
import { site, activeLocations } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

/**
 * /review — short link for cards, QR codes and follow-up texts.
 * One location with a review link → straight there. Several → pick a location.
 * Per-location short links (/review/calgary …) are redirects in next.config.ts.
 * Not indexed, not in the sitemap.
 */
export const metadata = pageMetadata({
  title: `Leave a review | ${site.name}`,
  description: "Thank you for taking a moment to leave a review.",
  path: "/review",
  noindex: true,
});

export const dynamic = "force-dynamic";

export default function Review() {
  const withLinks = activeLocations().filter((l) => l.reviewUrl);
  if (!withLinks.length) notFound();
  if (withLinks.length === 1) redirect(withLinks[0].reviewUrl);
  return (
    <section className="bg-forest py-24 text-center text-cream">
      <div className="container-x max-w-xl">
        <h1 className="text-5xl">Thank you!</h1>
        <p className="mt-5 text-lg text-cream/85">Which clinic did you visit?</p>
        <div className="mt-8 flex flex-col gap-3">
          {withLinks.map((l) => (
            <a key={l.slug} href={l.reviewUrl} className="btn-primary text-lg">
              Review {site.name} — {l.city}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
