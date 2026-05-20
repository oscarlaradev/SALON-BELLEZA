"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Calendar,
  MessageSquare,
  DollarSign,
  TrendingUp,
  UserCheck,
  Power,
  RefreshCw,
  Loader2,
  Trash2,
  Check,
  XCircle,
} from "lucide-react";
import Link from "next/link";

interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  price: number;
  staffId: string;
  staffName: string;
  date: string;
  time: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  notes?: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

interface Analytics {
  totalBookings: number;
  activeBookingsCount: number;
  upcomingBookingsCount: number;
  cancelledBookingsCount: number;
  totalRevenue: number;
  popularServices: Array<{ name: string; count: number; revenue: number }>;
  staffWorkload: Array<{ name: string; count: number }>;
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);

  const [activeTab, setActiveTab] = useState<"bookings" | "messages" | "analytics">("bookings");
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  const router = useRouter();

  // Authentication check on mount
  useEffect(() => {
    const auth = sessionStorage.getItem("lumiere_admin_authenticated");
    if (auth !== "true") {
      router.push("/admin");
    } else {
      setIsAuthenticated(true);
      fetchDashboardData();
    }
  }, []);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      // 1. Fetch bookings
      const bkRes = await fetch("/api/bookings");
      const bkData = await bkRes.json();
      setBookings(bkData);

      // 2. Fetch messages
      const msgRes = await fetch("/api/contact");
      const msgData = await msgRes.json();
      setMessages(msgData);

      // 3. Fetch analytics
      const analRes = await fetch("/api/admin/dashboard");
      const analData = await analRes.json();
      setAnalytics(analData);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStatus = async (id: string, status: "confirmed" | "cancelled") => {
    setActionLoadingId(id);
    try {
      const response = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) throw new Error("Failed to update status");

      // Reload bookings and analytics locally
      await fetchDashboardData();
    } catch (error) {
      alert("Error updating appointment status. Please try again.");
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("lumiere_admin_authenticated");
    router.push("/admin");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-charcoal flex items-center justify-center text-[#C8B195] font-mono text-xs">
        <Loader2 size={16} className="animate-spin mr-2" /> Authenticating terminal secure channel...
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-nude-light text-charcoal flex flex-col">
      {/* 1. TOP HEADER NAVIGATION */}
      <header className="bg-charcoal text-alabaster border-b border-[#C8B195]/20 py-4 px-6 md:px-12 flex justify-between items-center relative z-20">
        <div className="flex items-center space-x-4">
          <Link
            href="/"
            className="font-serif text-lg tracking-[0.2em] uppercase text-alabaster hover:text-[#C8B195] transition-colors"
          >
            LUMIÈRE <span className="font-light text-[#C8B195]">STUDIO</span>
          </Link>
          <span className="h-4 w-[1px] bg-[#C8B195]/30" />
          <span className="text-[9px] tracking-widest text-[#C8B195] uppercase font-bold font-mono">
            Admin Panel
          </span>
        </div>

        <div className="flex items-center space-x-6">
          <button
            onClick={fetchDashboardData}
            disabled={isLoading}
            className="text-alabaster/60 hover:text-alabaster transition-colors focus:outline-none flex items-center text-[10px] tracking-wider uppercase font-semibold"
          >
            <RefreshCw size={12} className={`mr-2 ${isLoading ? "animate-spin" : ""}`} />
            Refresh
          </button>

          <button
            onClick={handleLogout}
            className="text-[#C8B195] hover:text-red-400 transition-colors focus:outline-none flex items-center text-[10px] tracking-wider uppercase font-semibold border border-[#C8B195]/30 hover:border-red-400/40 px-3 py-1.5 rounded-xs"
          >
            <Power size={12} className="mr-2" />
            Logout
          </button>
        </div>
      </header>

      {/* 2. DASHBOARD BODY */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-10 flex-1 flex flex-col space-y-8">
        
        {/* 2.1 OVERVIEW ANALYTICS ROW */}
        {analytics && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Revenue */}
            <div className="bg-alabaster p-6 border border-[#C8B195]/20 rounded-xs shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[9px] tracking-widest uppercase text-charcoal/50 font-bold font-sans">
                  Projected Revenue
                </p>
                <p className="font-serif text-3xl font-semibold mt-2 text-charcoal">
                  ${analytics.totalRevenue} USD
                </p>
              </div>
              <div className="w-12 h-12 bg-green-50 border border-green-150 rounded-full flex items-center justify-center text-green-700">
                <DollarSign size={20} />
              </div>
            </div>

            {/* Total Bookings */}
            <div className="bg-alabaster p-6 border border-[#C8B195]/20 rounded-xs shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[9px] tracking-widest uppercase text-charcoal/50 font-bold font-sans">
                  Total Bookings
                </p>
                <p className="font-serif text-3xl font-semibold mt-2 text-charcoal">
                  {analytics.totalBookings} Sessions
                </p>
              </div>
              <div className="w-12 h-12 bg-[#C8B195]/10 border border-[#C8B195]/30 rounded-full flex items-center justify-center text-[#C8B195]">
                <Calendar size={20} />
              </div>
            </div>

            {/* Active / Confirmed */}
            <div className="bg-alabaster p-6 border border-[#C8B195]/20 rounded-xs shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[9px] tracking-widest uppercase text-charcoal/50 font-bold font-sans">
                  Active Sessions
                </p>
                <p className="font-serif text-3xl font-semibold mt-2 text-charcoal">
                  {analytics.activeBookingsCount} Active
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-50 border border-blue-150 rounded-full flex items-center justify-center text-blue-700">
                <UserCheck size={20} />
              </div>
            </div>

            {/* Cancelled */}
            <div className="bg-alabaster p-6 border border-[#C8B195]/20 rounded-xs shadow-sm flex items-center justify-between">
              <div>
                <p className="text-[9px] tracking-widest uppercase text-charcoal/50 font-bold font-sans">
                  Cancelled Sessions
                </p>
                <p className="font-serif text-3xl font-semibold mt-2 text-charcoal">
                  {analytics.cancelledBookingsCount} Voided
                </p>
              </div>
              <div className="w-12 h-12 bg-red-50 border border-red-150 rounded-full flex items-center justify-center text-red-700">
                <XCircle size={20} />
              </div>
            </div>

          </div>
        )}

        {/* 2.2 TABS SELECTION */}
        <div className="flex border-b border-[#C8B195]/20 pb-0.5">
          <button
            onClick={() => setActiveTab("bookings")}
            className={`py-3 px-6 text-xs tracking-widest uppercase font-semibold border-b-2 transition-all ${
              activeTab === "bookings"
                ? "border-charcoal text-charcoal"
                : "border-transparent text-charcoal/40 hover:text-charcoal"
            }`}
          >
            Appointments Management
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            className={`py-3 px-6 text-xs tracking-widest uppercase font-semibold border-b-2 transition-all ${
              activeTab === "messages"
                ? "border-transparent text-charcoal/40 hover:text-charcoal" // wait, activeTab checks
                : ""
            }`}
            style={{
              borderBottomColor: activeTab === "messages" ? "#111111" : "transparent",
              color: activeTab === "messages" ? "#111111" : ""
            }}
          >
            Client Messages ({messages.length})
          </button>
          <button
            onClick={() => setActiveTab("analytics")}
            className={`py-3 px-6 text-xs tracking-widest uppercase font-semibold border-b-2 transition-all ${
              activeTab === "analytics"
                ? "border-transparent text-charcoal/40 hover:text-charcoal"
                : ""
            }`}
            style={{
              borderBottomColor: activeTab === "analytics" ? "#111111" : "transparent",
              color: activeTab === "analytics" ? "#111111" : ""
            }}
          >
            Couture Analytics
          </button>
        </div>

        {/* 2.3 WORKSPACE LOADER */}
        {isLoading && (
          <div className="w-full h-80 flex flex-col items-center justify-center text-charcoal/50 text-xs">
            <Loader2 size={24} className="animate-spin mb-3 text-[#C8B195]" />
            Updating concierge database logs...
          </div>
        )}

        {/* 2.4 MAIN TABS CONTAINER */}
        {!isLoading && (
          <div className="bg-alabaster border border-[#C8B195]/20 rounded-xs shadow-sm p-6 md:p-8 flex-1 min-h-[400px]">
            
            {/* TAB A: APPOINTMENTS MANAGEMENT */}
            {activeTab === "bookings" && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-light text-charcoal">Active Schedule Ledger</h3>
                  <p className="text-xs text-charcoal/50 mt-1">Review active clients, adjust scheduling conflicts, and manage booking receipts.</p>
                </div>

                {bookings.length === 0 ? (
                  <div className="py-20 text-center border border-dashed border-[#C8B195]/30 text-charcoal/40 text-xs">
                    No booking sessions registered in the ledger. Share your sanctuary public link!
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-[#C8B195]/30 text-[9px] uppercase tracking-wider text-charcoal/50 font-bold">
                          <th className="py-3 px-4">Receipt ID</th>
                          <th className="py-3 px-4">Client Details</th>
                          <th className="py-3 px-4">Treatment</th>
                          <th className="py-3 px-4">Specialist</th>
                          <th className="py-3 px-4">Schedule</th>
                          <th className="py-3 px-4">Price</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-nude/40">
                        {bookings.map((booking) => (
                          <tr key={booking.id} className="hover:bg-nude-light/20 transition-colors">
                            <td className="py-4 px-4 font-mono font-bold text-[#C8B195]">
                              {booking.id}
                            </td>
                            <td className="py-4 px-4">
                              <p className="font-semibold text-charcoal">{booking.clientName}</p>
                              <p className="text-[10px] text-charcoal/50 mt-0.5">{booking.clientEmail}</p>
                              <p className="text-[10px] text-charcoal/50 font-mono mt-0.5">{booking.clientPhone}</p>
                            </td>
                            <td className="py-4 px-4 font-medium">
                              {booking.serviceName}
                            </td>
                            <td className="py-4 px-4 text-charcoal/70">
                              {booking.staffName}
                            </td>
                            <td className="py-4 px-4">
                              <p className="font-semibold font-mono">{booking.date}</p>
                              <p className="text-[10px] text-charcoal/50 font-mono mt-0.5">{booking.time} CST</p>
                            </td>
                            <td className="py-4 px-4 font-mono font-medium">
                              ${booking.price} USD
                            </td>
                            <td className="py-4 px-4">
                              <span
                                className={`inline-block px-2.5 py-1 text-[8px] tracking-wider uppercase font-bold rounded-xs ${
                                  booking.status === "confirmed"
                                    ? "bg-green-50 text-green-700 border border-green-200"
                                    : booking.status === "cancelled"
                                    ? "bg-red-50 text-red-700 border border-red-200"
                                    : "bg-amber-50 text-amber-700 border border-amber-200"
                                }`}
                              >
                                {booking.status}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-right space-x-2 whitespace-nowrap">
                              {actionLoadingId === booking.id ? (
                                <Loader2 size={12} className="animate-spin inline-block text-[#C8B195]" />
                              ) : (
                                <>
                                  {booking.status !== "confirmed" && (
                                    <button
                                      onClick={() => handleUpdateStatus(booking.id, "confirmed")}
                                      className="p-1.5 border border-green-200 text-green-700 hover:bg-green-50 rounded-xs transition-colors focus:outline-none inline-flex items-center"
                                      title="Confirm Session"
                                    >
                                      <Check size={12} />
                                    </button>
                                  )}
                                  {booking.status !== "cancelled" && (
                                    <button
                                      onClick={() => handleUpdateStatus(booking.id, "cancelled")}
                                      className="p-1.5 border border-red-200 text-red-700 hover:bg-red-50 rounded-xs transition-colors focus:outline-none inline-flex items-center"
                                      title="Cancel Session"
                                    >
                                      <Trash2 size={12} />
                                    </button>
                                  )}
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* TAB B: CLIENT MESSAGES INBOX */}
            {activeTab === "messages" && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-light text-charcoal">Concierge Inquiry Desk</h3>
                  <p className="text-xs text-charcoal/50 mt-1">Review specialized package requests, bridal enquiries, and feedback messages.</p>
                </div>

                {messages.length === 0 ? (
                  <div className="py-20 text-center border border-dashed border-[#C8B195]/30 text-charcoal/40 text-xs">
                    No client messages found in the concierge inbox.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className="p-5 border border-[#C8B195]/20 bg-nude-light/20 hover:border-[#C8B195]/50 transition-all rounded-xs text-xs space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-nude/40 pb-2">
                          <div>
                            <span className="font-bold text-charcoal text-sm">{msg.name}</span>
                            <span className="text-[10px] text-charcoal/50 block sm:inline sm:ml-4">
                              {msg.email} &bull; <span className="font-mono">{msg.phone}</span>
                            </span>
                          </div>
                          <span className="text-[9px] font-mono text-charcoal/40 mt-1 sm:mt-0">
                            Received: {new Date(msg.createdAt).toLocaleString("en-US")}
                          </span>
                        </div>
                        <p className="text-charcoal/70 leading-relaxed font-sans font-light">
                          {msg.message}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB C: COUTURE ANALYTICS & METRICS */}
            {activeTab === "analytics" && analytics && (
              <div className="space-y-8">
                <div>
                  <h3 className="font-serif text-2xl font-light text-charcoal">Studio Performance Statistics</h3>
                  <p className="text-xs text-charcoal/50 mt-1">Dynamic metrics aggregated on real active schedule booking data.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  
                  {/* Service Popularity bar list */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-[10px] tracking-widest text-[#C8B195] uppercase font-bold border-b border-[#C8B195]/20 pb-2">
                      <TrendingUp size={12} />
                      <span>Treatment Service Popularity</span>
                    </div>

                    {analytics.popularServices.length === 0 ? (
                      <p className="text-xs text-charcoal/40 py-10 text-center">No service metrics registered yet.</p>
                    ) : (
                      <div className="space-y-3 pt-2">
                        {analytics.popularServices.map((srv) => (
                          <div key={srv.name} className="text-xs space-y-1.5">
                            <div className="flex justify-between font-medium">
                              <span>{srv.name}</span>
                              <span className="text-charcoal/50 font-semibold">{srv.count} Sessions (${srv.revenue} USD)</span>
                            </div>
                            <div className="w-full h-1.5 bg-nude rounded-full overflow-hidden">
                              <div
                                className="h-full bg-charcoal rounded-full"
                                style={{
                                  width: `${(srv.count / Math.max(...analytics.popularServices.map((s) => s.count))) * 100}%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Staff Workload list */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-[10px] tracking-widest text-[#C8B195] uppercase font-bold border-b border-[#C8B195]/20 pb-2">
                      <MessageSquare size={12} />
                      <span>Elite Staff Workload Analysis</span>
                    </div>

                    {analytics.staffWorkload.length === 0 ? (
                      <p className="text-xs text-charcoal/40 py-10 text-center">No stylist metrics registered yet.</p>
                    ) : (
                      <div className="space-y-3 pt-2">
                        {analytics.staffWorkload.map((stf) => (
                          <div key={stf.name} className="text-xs space-y-1.5">
                            <div className="flex justify-between font-medium">
                              <span>{stf.name}</span>
                              <span className="text-charcoal/50 font-semibold">{stf.count} Sessions Scheduled</span>
                            </div>
                            <div className="w-full h-1.5 bg-nude rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#C8B195] rounded-full"
                                style={{
                                  width: `${(stf.count / Math.max(...analytics.staffWorkload.map((s) => s.count))) * 100}%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
