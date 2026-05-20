import { NextResponse } from "next/server";
import { saveMessage, getMessages } from "@/lib/booking-store";

// GET /api/contact - Retrieve all contact messages (for admin dashboard)
export async function GET() {
  try {
    const messages = await getMessages();
    // Sort messages: newest first
    const sorted = [...messages].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return NextResponse.json(sorted);
  } catch (error) {
    console.error("API Contact GET error:", error);
    return NextResponse.json(
      { error: "Error fetching messages" },
      { status: 500 }
    );
  }
}

// POST /api/contact - Send a new contact message
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    // Validate fields
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Missing required contact details" },
        { status: 400 }
      );
    }

    const saved = await saveMessage({
      name,
      email,
      phone,
      message,
    });

    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    console.error("API Contact POST error:", error);
    return NextResponse.json(
      { error: "Error submitting contact message" },
      { status: 500 }
    );
  }
}
