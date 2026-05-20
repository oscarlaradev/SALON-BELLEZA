import fs from "fs";
import path from "path";

// Define Types
export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  price: number;
  staffId: string;
  staffName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  notes?: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

// Database paths (created dynamically in workspace)
const DATA_DIR = path.join(process.cwd(), "data");
const BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

// Helper to ensure data directory and files exist
function ensureDataStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(BOOKINGS_FILE)) {
    fs.writeFileSync(BOOKINGS_FILE, JSON.stringify([], null, 2), "utf8");
  }

  if (!fs.existsSync(MESSAGES_FILE)) {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2), "utf8");
  }
}

// 1. Get All Bookings
export async function getBookings(): Promise<Booking[]> {
  ensureDataStore();
  try {
    const data = await fs.promises.readFile(BOOKINGS_FILE, "utf8");
    return JSON.parse(data) as Booking[];
  } catch (error) {
    console.error("Error reading bookings file:", error);
    return [];
  }
}

// 2. Save Booking
export async function saveBooking(booking: Omit<Booking, "id" | "status" | "createdAt">): Promise<Booking> {
  ensureDataStore();
  const bookings = await getBookings();

  // Create full booking object
  const newBooking: Booking = {
    ...booking,
    id: `bk-${Math.random().toString(36).substring(2, 11)}`,
    status: "confirmed", // auto-confirm for high-end luxury feel
    createdAt: new Date().toISOString(),
  };

  bookings.push(newBooking);
  await fs.promises.writeFile(BOOKINGS_FILE, JSON.stringify(bookings, null, 2), "utf8");
  return newBooking;
}

// 3. Check for Overlapping Booking (Stylist is busy at that date & time)
export async function isTimeSlotTaken(staffId: string, date: string, time: string): Promise<boolean> {
  const bookings = await getBookings();
  return bookings.some(
    (b) =>
      b.staffId === staffId &&
      b.date === date &&
      b.time === time &&
      b.status !== "cancelled"
  );
}

// 4. Update Booking Status
export async function updateBookingStatus(id: string, status: "pending" | "confirmed" | "cancelled"): Promise<Booking | null> {
  ensureDataStore();
  const bookings = await getBookings();
  const index = bookings.findIndex((b) => b.id === id);

  if (index === -1) return null;

  bookings[index].status = status;
  await fs.promises.writeFile(BOOKINGS_FILE, JSON.stringify(bookings, null, 2), "utf8");
  return bookings[index];
}

// 5. Get All Messages
export async function getMessages(): Promise<ContactMessage[]> {
  ensureDataStore();
  try {
    const data = await fs.promises.readFile(MESSAGES_FILE, "utf8");
    return JSON.parse(data) as ContactMessage[];
  } catch (error) {
    console.error("Error reading messages file:", error);
    return [];
  }
}

// 6. Save Contact Message
export async function saveMessage(message: Omit<ContactMessage, "id" | "createdAt">): Promise<ContactMessage> {
  ensureDataStore();
  const messages = await getMessages();

  const newMessage: ContactMessage = {
    ...message,
    id: `msg-${Math.random().toString(36).substring(2, 11)}`,
    createdAt: new Date().toISOString(),
  };

  messages.push(newMessage);
  await fs.promises.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf8");
  return newMessage;
}

// 7. Get Dashboard Analytics
export async function getDashboardStats() {
  const bookings = await getBookings();
  const activeBookings = bookings.filter((b) => b.status !== "cancelled");
  
  // Total projected revenue
  const totalRevenue = activeBookings.reduce((sum, b) => sum + b.price, 0);
  
  // Popular services mapping
  const serviceCounts: Record<string, { name: string; count: number; revenue: number }> = {};
  activeBookings.forEach((b) => {
    if (!serviceCounts[b.serviceId]) {
      serviceCounts[b.serviceId] = { name: b.serviceName, count: 0, revenue: 0 };
    }
    serviceCounts[b.serviceId].count += 1;
    serviceCounts[b.serviceId].revenue += b.price;
  });

  const popularServices = Object.values(serviceCounts).sort((a, b) => b.count - a.count);

  // Stylist workload mapping
  const staffCounts: Record<string, { name: string; count: number }> = {};
  activeBookings.forEach((b) => {
    if (!staffCounts[b.staffId]) {
      staffCounts[b.staffId] = { name: b.staffName, count: 0 };
    }
    staffCounts[b.staffId].count += 1;
  });
  const staffWorkload = Object.values(staffCounts).sort((a, b) => b.count - a.count);

  // Split bookings into upcoming vs past
  const now = new Date();
  const upcomingBookings = bookings.filter((b) => {
    const bookingDate = new Date(`${b.date}T${b.time}`);
    return bookingDate >= now && b.status !== "cancelled";
  });

  return {
    totalBookings: bookings.length,
    activeBookingsCount: activeBookings.length,
    upcomingBookingsCount: upcomingBookings.length,
    cancelledBookingsCount: bookings.filter((b) => b.status === "cancelled").length,
    totalRevenue,
    popularServices,
    staffWorkload,
  };
}
