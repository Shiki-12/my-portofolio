import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://fatargz.my.id/",
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];
}
