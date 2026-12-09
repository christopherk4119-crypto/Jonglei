import { site, activeLocations, locationPath, servicePath } from "./site";

export type Route = { path: string; lastModified: string; priority: number };

/**
 * Every indexable page. The sitemap, IndexNow script and domain check read this,
 * so a page can't exist without being listed.
 */
export function routes(): Route[] {
  const r: Route[] = [
    { path: "/", lastModified: site.pageDates.home, priority: 1 },
    ...activeLocations().map((l) => ({ path: locationPath(l), lastModified: l.lastModified, priority: 0.9 })),
    { path: "/services", lastModified: site.pageDates.services, priority: 0.8 },
    ...site.services.map((s) => ({ path: servicePath(s), lastModified: s.lastModified, priority: 0.8 })),
    { path: "/about", lastModified: site.pageDates.about, priority: 0.7 },
    { path: "/contact", lastModified: site.pageDates.contact, priority: 0.7 },
  ];
  if (site.giftCards.url) r.push({ path: "/gift-cards", lastModified: site.pageDates.giftCards, priority: 0.6 });
  r.push(
    { path: "/privacy", lastModified: site.pageDates.privacy, priority: 0.2 },
    { path: "/terms", lastModified: site.pageDates.terms, priority: 0.2 },
  );
  return r;
}
