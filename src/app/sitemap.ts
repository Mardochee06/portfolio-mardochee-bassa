import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const publishedProjects = await getProjects({ onlyPublished: true });

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date(), priority: 1 },
    { url: `${baseUrl}/projets`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/a-propos`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/parcours`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), priority: 0.85 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = publishedProjects.map((p) => ({
    url: `${baseUrl}/projets/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    priority: 0.75,
  }));

  return [...staticRoutes, ...projectRoutes];
}
