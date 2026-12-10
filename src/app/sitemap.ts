import type { MetadataRoute } from "next";
import { allProjects, projectHref } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-25");
  return [
    { url: "https://talhacaglar.github.io/", lastModified, changeFrequency: "monthly", priority: 1 },
    { url: "https://talhacaglar.github.io/projects/", lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...allProjects.map((project) => ({
      url: `https://talhacaglar.github.io${projectHref(project)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
