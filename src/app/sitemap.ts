import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

/** Emitted as a static sitemap.xml file at build time. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CONFIG.siteUrl,
      lastModified: "2026-12-05",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
