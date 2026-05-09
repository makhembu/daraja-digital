"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { InquirySchema } from "@/features/apps/schema";
import type { Inquiry } from "./types";

type Result<T> = { success: true; data: T } | { success: false; error: string };

export async function createInquiry(
  input: Record<string, unknown>
): Promise<Result<Inquiry>> {
  try {
    const validated = InquirySchema.parse(input);

    if (validated.website) {
      return { success: false, error: "Invalid submission" };
    }

    const appConnections =
      validated.appIds?.map((appId: string) => ({ appId })) ?? [];

    const inquiry = await db.inquiry.create({
      data: {
        name: validated.name,
        email: validated.email,
        company: validated.company || null,
        message: validated.message,
        type: validated.type,
        apps: { create: appConnections },
      },
      include: {
        apps: {
          include: {
            app: { select: { id: true, name: true, slug: true } },
          },
        },
      },
    });

    revalidatePath("/dashboard/inquiries");
    return {
      success: true,
      data: {
        ...inquiry,
        type: inquiry.type as Inquiry["type"],
        status: inquiry.status as Inquiry["status"],
        priority: inquiry.priority as Inquiry["priority"],
      },
    };
  } catch (error) {
    console.error("Failed to create inquiry:", error);
    return { success: false, error: "Failed to submit inquiry" };
  }
}

export async function updateInquiryStatus(
  id: string,
  status: string
): Promise<Result<Inquiry>> {
  try {
    const inquiry = await db.inquiry.update({
      where: { id },
      data: { status },
      include: {
        apps: {
          include: {
            app: { select: { id: true, name: true, slug: true } },
          },
        },
      },
    });
    revalidatePath("/dashboard/inquiries");
    revalidatePath(`/dashboard/inquiries/${id}`);
    return {
      success: true,
      data: {
        ...inquiry,
        type: inquiry.type as Inquiry["type"],
        status: inquiry.status as Inquiry["status"],
        priority: inquiry.priority as Inquiry["priority"],
      },
    };
  } catch (error) {
    console.error("Failed to update inquiry:", error);
    return { success: false, error: "Failed to update inquiry" };
  }
}

export async function updateInquiryNotes(
  id: string,
  notes: string
): Promise<Result<Inquiry>> {
  try {
    const inquiry = await db.inquiry.update({
      where: { id },
      data: { notes },
      include: {
        apps: {
          include: {
            app: { select: { id: true, name: true, slug: true } },
          },
        },
      },
    });
    revalidatePath(`/dashboard/inquiries/${id}`);
    return {
      success: true,
      data: {
        ...inquiry,
        type: inquiry.type as Inquiry["type"],
        status: inquiry.status as Inquiry["status"],
        priority: inquiry.priority as Inquiry["priority"],
      },
    };
  } catch (error) {
    console.error("Failed to update notes:", error);
    return { success: false, error: "Failed to update notes" };
  }
}
