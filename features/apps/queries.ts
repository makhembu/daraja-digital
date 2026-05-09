import { db } from "@/lib/db";
import { parseJsonField } from "@/lib/utils";
import type { App, AppCard } from "./types";

interface RawApp {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  category: string;
  techStack: string;
  status: string;
  price: number | null;
  purchaseType: string;
  demoUrl: string | null;
  sourceUrl: string | null;
  images: string;
  featured: boolean;
  features: string;
  createdAt: Date;
  updatedAt: Date;
}

export function mapApp(raw: RawApp): App {
  return {
    ...raw,
    category: raw.category as App["category"],
    status: raw.status as App["status"],
    purchaseType: raw.purchaseType as App["purchaseType"],
    techStack: parseJsonField<string[]>(raw.techStack, []),
    features: parseJsonField<string[]>(raw.features, []),
    images: parseJsonField<string[]>(raw.images, []),
  };
}

export async function getAllApps(): Promise<App[]> {
  try {
    const apps = await db.app.findMany({ orderBy: { createdAt: "desc" } });
    return apps.map(mapApp);
  } catch (error) {
    console.error("Failed to fetch apps:", error);
    return [];
  }
}

export async function getFeaturedApps(): Promise<App[]> {
  try {
    const apps = await db.app.findMany({
      where: { featured: true },
      orderBy: { createdAt: "desc" },
    });
    if (apps.length === 0) {
      return (await db.app.findMany({ take: 3, orderBy: { createdAt: "desc" } })).map(mapApp);
    }
    return apps.map(mapApp);
  } catch (error) {
    console.error("Failed to fetch featured apps:", error);
    return [];
  }
}

export async function getAppBySlug(slug: string): Promise<App | null> {
  try {
    const app = await db.app.findUnique({ where: { slug } });
    return app ? mapApp(app) : null;
  } catch (error) {
    console.error("Failed to fetch app:", error);
    return null;
  }
}

export async function getSimilarApps(app: App, limit = 3): Promise<App[]> {
  try {
    const apps = await db.app.findMany({
      where: {
        category: app.category,
        NOT: { id: app.id },
      },
      take: limit,
    });
    return apps.map(mapApp);
  } catch (error) {
    console.error("Failed to fetch similar apps:", error);
    return [];
  }
}
