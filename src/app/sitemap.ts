import type { MetadataRoute } from "next";
import { GLASSES } from "@/data/glasses";
import { GUIDES } from "@/data/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/glasses",
    "/guides",
    ...GLASSES.map((g) => `/glasses/${g.slug}`),
    ...GUIDES.map((g) => `/guides/${g.slug}`),
  ].map((path) => ({ url: `https://smartglass.games${path}` }));
}
