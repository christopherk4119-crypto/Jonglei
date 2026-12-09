import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";

/** User-Agent: *, Allow: /, one Sitemap line on the canonical host. No Host line, no Disallow. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: abs("/sitemap.xml") };
}
