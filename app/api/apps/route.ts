import { NextResponse } from "next/server";
import { getAllApps } from "@/features/apps/queries";

export async function GET() {
  try {
    const apps = await getAllApps();
    return NextResponse.json({ data: apps });
  } catch (error) {
    console.error("Failed to fetch apps:", error);
    return NextResponse.json(
      { error: "Failed to fetch apps" },
      { status: 500 }
    );
  }
}
