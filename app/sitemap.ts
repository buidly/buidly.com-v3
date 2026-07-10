import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://buidly.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://buidly.com/work",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...CASE_STUDIES.map((c) => ({
      url: `https://buidly.com/work/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
