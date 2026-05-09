import type { MetadataRoute } from "next";
import { db } from "@/lib/db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let apps: { slug: string; updatedAt: Date }[] = [];
  try {
    apps = await db.app.findMany({
      select: { slug: true, updatedAt: true },
    });
  } catch {
    // DB may not be available during build
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: "https://darajadigital.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://darajadigital.com/about",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: "https://darajadigital.com/products",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: "https://darajadigital.com/contact",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = apps.map((app) => ({
    url: `https://darajadigital.com/products/${app.slug}`,
    lastModified: app.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
