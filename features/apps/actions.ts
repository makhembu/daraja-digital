"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { serializeJsonField } from "@/lib/utils";
import { AppSchema } from "./schema";
import { mapApp } from "./queries";
import type { App } from "./types";

type Result<T> = { success: true; data: T } | { success: false; error: string };

export async function createApp(
  input: Record<string, unknown>
): Promise<Result<App>> {
  try {
    const validated = AppSchema.parse(input);
    const app = await db.app.create({
      data: {
        ...validated,
        techStack: validated.techStack,
        features: validated.features,
        images: validated.images ?? "[]",
        demoUrl: validated.demoUrl || null,
        sourceUrl: validated.sourceUrl || null,
        price: validated.price,
      },
    });
    revalidatePath("/products");
    revalidatePath("/dashboard/apps");
    revalidatePath("/");
    return { success: true, data: mapApp(app) };
  } catch (error) {
    console.error("Failed to create app:", error);
    return { success: false, error: "Failed to create app" };
  }
}

export async function updateApp(
  id: string,
  input: Record<string, unknown>
): Promise<Result<App>> {
  try {
    const validated = AppSchema.partial().parse(input);
    const existing = await db.app.findUnique({ where: { id } });
    if (!existing) {
      return { success: false, error: "App not found" };
    }
    const app = await db.app.update({
      where: { id },
      data: {
        ...validated,
        demoUrl: validated.demoUrl === "" ? null : validated.demoUrl,
        sourceUrl: validated.sourceUrl === "" ? null : validated.sourceUrl,
      },
    });
    revalidatePath("/products");
    revalidatePath(`/products/${app.slug}`);
    revalidatePath("/dashboard/apps");
    revalidatePath("/");
    return { success: true, data: mapApp(app) };
  } catch (error) {
    console.error("Failed to update app:", error);
    return { success: false, error: "Failed to update app" };
  }
}

export async function deleteApp(id: string): Promise<Result<null>> {
  if (process.env.NEXT_PUBLIC_DEMO_MODE === 'true') {
    return { success: false, error: "Not available in demo mode" };
  }
  try {
    await db.app.delete({ where: { id } });
    revalidatePath("/products");
    revalidatePath("/dashboard/apps");
    revalidatePath("/");
    return { success: true, data: null };
  } catch (error) {
    console.error("Failed to delete app:", error);
    return { success: false, error: "Failed to delete app" };
  }
}
