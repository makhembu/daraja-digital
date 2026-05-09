import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { InquirySchema } from "@/features/apps/schema";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = InquirySchema.parse(body);

    if (validated.website) {
      return NextResponse.json(
        { error: "Invalid submission" },
        { status: 400 }
      );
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
    });

    return NextResponse.json({ data: inquiry }, { status: 201 });
  } catch (error) {
    console.error("Failed to create inquiry:", error);
    return NextResponse.json(
      { error: "Failed to submit inquiry" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const inquiries = await db.inquiry.findMany({
      include: {
        apps: {
          include: {
            app: { select: { id: true, name: true, slug: true } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ data: inquiries });
  } catch (error) {
    console.error("Failed to fetch inquiries:", error);
    return NextResponse.json(
      { error: "Failed to fetch inquiries" },
      { status: 500 }
    );
  }
}
