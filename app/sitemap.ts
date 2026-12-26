import type { MetadataRoute } from "next";
import { guides, site } from "@/lib/guides";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site }, ...guides.map((g) => ({ url: `${site}/guides/${g.slug}` }))];
}
