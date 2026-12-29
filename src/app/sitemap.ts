import type { MetadataRoute } from "next";
import { configuredSiteUrl } from "@/lib/site-url";
import { PROJECTS } from "@/lib/work";
import { RESUME_PDF_HREF } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = configuredSiteUrl();
  const lastModified = new Date("2026-12-29");

  const pages: MetadataRoute.Sitemap = [
    { url: site, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site}/work`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site}/about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site}/contact`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site}${RESUME_PDF_HREF}`, lastModified, changeFrequency: "yearly", priority: 0.5 },
  ];

  const projects: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${site}${project.href}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: project.featured ? 0.9 : 0.8,
  }));

  return [...pages, ...projects];
}
