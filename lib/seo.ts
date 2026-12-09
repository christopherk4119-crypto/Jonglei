import type { Metadata } from "next";
import { site, abs } from "./site";

/** Every page builds its own metadata through this — nothing inherited from the homepage. */
export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const url = abs(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_CA",
      url,
      siteName: site.name,
      title,
      description,
      images: [{ url: abs("/opengraph-image"), width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [abs("/opengraph-image")] },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
  };
}

/** "…Call (368) 886-1564." appended so every description carries the phone. */
export const withPhone = (s: string) => `${s} Call ${site.phone}.`;
