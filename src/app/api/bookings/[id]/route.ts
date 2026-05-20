import { NextResponse } from "next/server";
import { updateBookingStatus } from "@/lib/booking-store";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { status } = await request.json();

    if (!status || !["pending", "confirmed", "cancelled"].includes(status)) {
      return NextResponse.json(
        { error: "Invalid status value. Must be 'pending', 'confirmed', or 'cancelled'." },
        { status: 400 }
      );
    }

    const updated = await updateBookingStatus(id, status as "pending" | "confirmed" | "cancelled");

    if (!updated) {
      return NextResponse.json(
        { error: "Booking not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("API Booking PATCH error:", error);
    return NextResponse.json(
      { error: "Error updating booking status" },
      { status: 500 }
    );
  }
}
