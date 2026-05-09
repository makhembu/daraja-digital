import { db } from "@/lib/db";
import type { Inquiry } from "./types";

interface RawInquiry {
  id: string;
  name: string;
  email: string;
  company: string | null;
  message: string;
  type: string;
  status: string;
  priority: string;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
  apps: {
    inquiryId: string;
    appId: string;
    app: { id: string; name: string; slug: string };
  }[];
}

function mapInquiry(raw: RawInquiry): Inquiry {
  return {
    ...raw,
    type: raw.type as Inquiry["type"],
    status: raw.status as Inquiry["status"],
    priority: raw.priority as Inquiry["priority"],
  };
}

export async function getAllInquiries(): Promise<Inquiry[]> {
  try {
    const inquiries = await db.inquiry.findMany({
      include: { apps: { include: { app: { select: { id: true, name: true, slug: true } } } } },
      orderBy: { createdAt: "desc" },
    });
    return inquiries.map(mapInquiry);
  } catch (error) {
    console.error("Failed to fetch inquiries:", error);
    return [];
  }
}

export async function getInquiryById(id: string): Promise<Inquiry | null> {
  try {
    const inquiry = await db.inquiry.findUnique({
      where: { id },
      include: { apps: { include: { app: { select: { id: true, name: true, slug: true } } } } },
    });
    return inquiry ? mapInquiry(inquiry) : null;
  } catch (error) {
    console.error("Failed to fetch inquiry:", error);
    return null;
  }
}
