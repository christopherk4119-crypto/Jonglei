import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";
import { routes } from "@/lib/routes";

/** Generated from the route list, with real content dates (not build time). */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes().map((r) => ({
    url: abs(r.path),
    lastModified: r.lastModified,
    priority: r.priority,
  }));
}
