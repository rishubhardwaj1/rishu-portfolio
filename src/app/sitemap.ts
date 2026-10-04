import type { MetadataRoute } from "next";
import { SITE } from "@/constants/site";

/** Sitemap — single-page site today; add routes here as pages are added. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
