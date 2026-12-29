import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://neosis-builds-webpage.vercel.app",
      lastModified: "2026-12-29",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
