import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const [totalApps, liveApps, totalInquiries, newInquiries] =
      await Promise.all([
        db.app.count(),
        db.app.count({ where: { status: "live" } }),
        db.inquiry.count(),
        db.inquiry.count({ where: { status: "new" } }),
      ]);

    return NextResponse.json({
      data: { totalApps, liveApps, totalInquiries, newInquiries },
    });
  } catch (error) {
    console.error("Failed to fetch stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
