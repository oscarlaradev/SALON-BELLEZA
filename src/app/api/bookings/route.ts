import { NextResponse } from "next/server";
import { getBookings, saveBooking, isTimeSlotTaken } from "@/lib/booking-store";

// GET /api/bookings - Get all bookings (e.g. for admin panel)
export async function GET() {
  try {
    const bookings = await getBookings();
    // Sort bookings: newest created first
    const sorted = [...bookings].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return NextResponse.json(sorted);
  } catch (error) {
    console.error("API Bookings GET error:", error);
    return NextResponse.json(
      { error: "Error fetching bookings" },
      { status: 500 }
    );
  }
}

// POST /api/bookings - Create a new booking
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      serviceId,
      serviceName,
      price,
      staffId,
      staffName,
      date,
      time,
      clientName,
      clientEmail,
      clientPhone,
      notes,
    } = body;

    // Simple validation
    if (
      !serviceId ||
      !serviceName ||
      price === undefined ||
      !staffId ||
      !staffName ||
      !date ||
      !time ||
      !clientName ||
      !clientEmail ||
      !clientPhone
    ) {
      return NextResponse.json(
        { error: "Missing required booking details" },
        { status: 400 }
      );
    }

    // Check if slot is already occupied for this stylist
    const isTaken = await isTimeSlotTaken(staffId, date, time);
    if (isTaken) {
      return NextResponse.json(
        { error: `The stylist ${staffName} is already booked at ${time} on ${date}.` },
        { status: 409 }
      );
    }

    // Save booking
    const saved = await saveBooking({
      serviceId,
      serviceName,
      price: Number(price),
      staffId,
      staffName,
      date,
      time,
      clientName,
      clientEmail,
      clientPhone,
      notes: notes || "",
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    console.error("API Bookings POST error:", error);
    return NextResponse.json(
      { error: "Error creating booking" },
      { status: 500 }
    );
  }
}
