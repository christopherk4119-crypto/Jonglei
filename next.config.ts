import type { NextConfig } from "next";
import { site } from "./lib/site";

/**
 * REDIRECTS — this is what carries bortown.ca's Google rankings across.
 *
 * Every rule is a single-hop 301 straight to the final canonical URL
 * (https://jongleimassage.ca/<path>, no trailing slash).
 *
 * For the bortown.ca rules to fire, bortown.ca must be added to the Vercel project
 * as a normal domain (NOT Vercel's "Redirect to another domain" option, which would
 * redirect before these rules run). See DEPLOY.md.
 */

const canonical = new URL(site.domain); // https://jongleimassage.ca
const OLD_HOST = "(www\\.)?bortown\\.ca";

/** Old path → new path. Each is matched with and without a trailing slash. */
const legacyPaths: [string, string][] = [
  ["/about", "/about"],
  ["/services", "/services"],
  ["/contact", "/contact"],
  ["/terms-of-service", "/terms"],
  ["/privacy-policy", "/privacy"],
  // NEEDS CONFIRMATION — old service page URLs. bortown.ca couldn't be crawled from the build
  // environment. Export the full list (Search Console → Pages, or a crawler) and add each here, e.g.:
  // ["/services/deep-tissue-massage", "/services/deep-tissue-massage"],
  // ["/swedish-massage", "/services/swedish-massage"],
];

const nextConfig: NextConfig = {
  // We handle trailing slashes ourselves so old URLs get ONE 301, not a 308 then a 301.
  skipTrailingSlashRedirect: true,
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,

  async redirects() {
    const toCanonical = (path: string) => `${canonical.origin}${path === "/" ? "/" : path}`;

    const legacy = legacyPaths.flatMap(([from, to]) =>
      [from, `${from}/`].map((source) => ({
        source,
        has: [{ type: "host" as const, value: OLD_HOST }],
        destination: toCanonical(to),
        statusCode: 301 as const,
      })),
    );

    const reviewLinks = site.locations
      .filter((l) => l.active && l.reviewUrl)
      .map((l) => ({ source: `/review/${l.slug}`, destination: l.reviewUrl, statusCode: 302 as const }));

    return [
      // 1. Old domain: specific pages
      ...legacy,
      // 2. Old domain: homepage + anything unmatched → new homepage (never a 404)
      {
        source: "/:path*",
        has: [{ type: "host", value: OLD_HOST }],
        destination: toCanonical("/"),
        statusCode: 301,
      },
      // 3. www → bare domain (backup — Vercel's domain redirect should also do this)
      {
        source: "/:path*",
        has: [{ type: "host", value: `www\\.${canonical.hostname.replace(/\./g, "\\.")}` }],
        destination: `${canonical.origin}/:path*`,
        statusCode: 301,
      },
      // 4. Trailing slash → none, on the canonical host
      { source: "/:path+/", destination: "/:path+", statusCode: 301 },
      // 5. Short review links for cards / QR codes (temporary: destination may change)
      ...reviewLinks,
    ];
  },
};

export default nextConfig;
