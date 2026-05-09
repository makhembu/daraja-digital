"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";

type Result<T> = { success: true; data: T } | { success: false; error: string };

export async function updateSiteSettings(
  input: Record<string, unknown>
): Promise<Result<null>> {
  try {
    await db.siteSettings.update({
      where: { id: "default" },
      data: input,
    });
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/products");
    revalidatePath("/dashboard/content");
    return { success: true, data: null };
  } catch (error) {
    console.error("Failed to update settings:", error);
    return { success: false, error: "Failed to update settings" };
  }
}
