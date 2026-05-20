import { NextResponse } from "next/server";
import { getDashboardStats } from "@/lib/booking-store";

export async function GET() {
  try {
    const stats = await getDashboardStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error("API Admin Dashboard error:", error);
    return NextResponse.json(
      { error: "Error retrieving dashboard analytics" },
      { status: 500 }
    );
  }
}
