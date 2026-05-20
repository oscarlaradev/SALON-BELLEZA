"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, User, Calendar, Check, ArrowLeft, ArrowRight, Sparkles, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";
import Image from "next/image";

interface ServiceItem {
  id: string;
  name: string;
  price: number;
  duration: string;
  category: string;
}

interface BookingFlowProps {
  preselectedService: ServiceItem | null;
  onClearPreselected: () => void;
}

interface Stylist {
  id: string;
  name: string;
  role: string;
  image: string;
}

export default function BookingFlow({ preselectedService, onClearPreselected }: BookingFlowProps) {
  // Booking Steps: 1: Service, 2: Staff, 3: Schedule, 4: Client Info, 5: Success
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<Stylist | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [notes, setNotes] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [receipt, setReceipt] = useState<any>(null);

  // Available Stylists
  const stylists: Stylist[] = [
    { id: "st-1", name: "Alexander Vance", role: "Master Hair Artistry & Stylist", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop" },
    { id: "st-2", name: "Sophia Sterling", role: "Skincare Alchemist & Facialist", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop" },
    { id: "st-3", name: "Marcus Thorne", role: "Elite Nail Couture Designer", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop" },
    { id: "st-4", name: "Elena Rostova", role: "Color Couture Transformation Artist", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop" },
  ];

  // Services available for selection
  const allServices: ServiceItem[] = [
    // Hair
    { id: "s-1", name: "Bespoke Cut & Signature Finish", price: 120, duration: "60 Min", category: "Hair Artistry" },
    { id: "s-2", name: "Couture Balayage & Editorial Blowdry", price: 280, duration: "180 Min", category: "Hair Artistry" },
    { id: "s-3", name: "Advanced Keratin Infusion Therapy", price: 320, duration: "120 Min", category: "Hair Artistry" },
    { id: "s-4", name: "Luxe Restorative Styling Session", price: 95, duration: "45 Min", category: "Hair Artistry" },
    // Skin
    { id: "s-5", name: "Lumière Hydrafacial Signature", price: 190, duration: "75 Min", category: "Skin Therapy" },
    { id: "s-6", name: "Advanced Microcurrent Cellular Lift", price: 240, duration: "90 Min", category: "Skin Therapy" },
    { id: "s-7", name: "Collagen Induction Treatment", price: 290, duration: "90 Min", category: "Skin Therapy" },
    { id: "s-8", name: "Botanical Detox & Glow Facial", price: 150, duration: "60 Min", category: "Skin Therapy" },
    // Nails
    { id: "s-9", name: "Luxe Gel Manicure & Botanical Scrub", price: 85, duration: "60 Min", category: "Nail Sanctuary" },
    { id: "s-10", name: "Sculpted Acrylic Extension Artistry", price: 140, duration: "90 Min", category: "Nail Sanctuary" },
    { id: "s-11", name: "Therapeutic Pedicure & Hot Stone Massage", price: 95, duration: "75 Min", category: "Nail Sanctuary" },
    // Color
    { id: "s-12", name: "High-Gloss Cellular Glaze Treatment", price: 110, duration: "45 Min", category: "Color Couture" },
    { id: "s-13", name: "Full Platinum Bleach & Tone Transformation", price: 350, duration: "240 Min", category: "Color Couture" },
    { id: "s-14", name: "Signature Root Blend & Tint Refinement", price: 150, duration: "90 Min", category: "Color Couture" },
  ];

  // Capture preselected service if user chooses from services section
  useEffect(() => {
    if (preselectedService) {
      setSelectedService(preselectedService);
      setStep(2); // Jump straight to stylist selection
    }
  }, [preselectedService]);

  // Generate next 7 days for booking dates
  const getNext7Days = () => {
    const dates = [];
    const locale = "en-US";
    for (let i = 1; i <= 8; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      
      // Skip Sundays (Studio is closed on Sundays for premium recovery)
      if (d.getDay() === 0) continue;
      
      const dayName = d.toLocaleDateString(locale, { weekday: "short" });
      const dayNum = d.getDate();
      const monthName = d.toLocaleDateString(locale, { month: "short" });
      const dateString = d.toISOString().split("T")[0]; // YYYY-MM-DD
      
      dates.push({
        dayName,
        dayNum,
        monthName,
        dateString,
      });
    }
    return dates.slice(0, 7);
  };

  const datesList = getNext7Days();

  // Premium Business hours slots
  const timeSlots = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00"];

  const handleNext = () => {
    setErrorMessage("");
    if (step === 1 && !selectedService) {
      setErrorMessage("Please select a bespoke treatment to continue.");
      return;
    }
    if (step === 2 && !selectedStaff) {
      setErrorMessage("Please select an elite stylist to continue.");
      return;
    }
    if (step === 3 && (!selectedDate || !selectedTime)) {
      setErrorMessage("Please select both a date and time slot.");
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setErrorMessage("");
    if (step === 2 && preselectedService) {
      onClearPreselected();
      setSelectedService(null);
      setStep(1);
    } else {
      setStep(step - 1);
    }
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!clientName || !clientEmail || !clientPhone) {
      setErrorMessage("All customer details are mandatory.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: selectedService?.id,
          serviceName: selectedService?.name,
          price: selectedService?.price,
          staffId: selectedStaff?.id,
          staffName: selectedStaff?.name,
          date: selectedDate,
          time: selectedTime,
          clientName,
          clientEmail,
          clientPhone,
          notes,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "An error occurred while creating booking.");
      }

      // Success
      setReceipt(data);
      setStep(5);
      
      // Fire celebration confetti!
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#C8B195", "#EAE6DF", "#FAF9F6", "#111111"],
      });
      
    } catch (error: any) {
      setErrorMessage(error.message || "Connection error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const resetFlow = () => {
    onClearPreselected();
    setSelectedService(null);
    setSelectedStaff(null);
    setSelectedDate("");
    setSelectedTime("");
    setClientName("");
    setClientEmail("");
    setClientPhone("");
    setNotes("");
    setReceipt(null);
    setStep(1);
  };

  // Stagger variants for step cards
  const slideVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.4 } },
  };

  return (
    <section
      className="py-24 md:py-32 w-full bg-nude-light border-t border-[#C8B195]/20 relative z-10"
      id="booking"
    >
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#C8B195] font-semibold mb-3 block">
            Bespoke Reservation
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-light">
            Secure Your Sanctuary.
          </h2>
          <div className="mt-4 flex items-center justify-center space-x-2 text-xs text-charcoal/50">
            <span className={step >= 1 ? "text-charcoal font-medium" : ""}>Service</span>
            <span>&bull;</span>
            <span className={step >= 2 ? "text-charcoal font-medium" : ""}>Stylist</span>
            <span>&bull;</span>
            <span className={step >= 3 ? "text-charcoal font-medium" : ""}>Schedule</span>
            <span>&bull;</span>
            <span className={step >= 4 ? "text-charcoal font-medium" : ""}>Confirmation</span>
          </div>
        </div>

        {/* Wizard Main Card */}
        <div className="bg-alabaster border border-[#C8B195]/25 rounded-xs p-6 md:p-10 shadow-xl relative overflow-hidden min-h-[500px]">
          
          {/* Top Progress bar */}
          {step < 5 && (
            <div className="absolute top-0 left-0 w-full h-[2px] bg-nude">
              <motion.div
                className="h-full bg-[#C8B195]"
                initial={{ width: "25%" }}
                animate={{ width: `${(step / 4) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          )}

          {errorMessage && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs tracking-wider rounded-xs flex items-center">
              <span className="font-bold mr-2">Error:</span> {errorMessage}
            </div>
          )}

          <AnimatePresence mode="wait">
            
            {/* STEP 1: SELECT TREATMENT SERVICE */}
            {step === 1 && (
              <motion.div
                key="step-1"
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col space-y-6"
              >
                <div>
                  <h3 className="font-serif text-2xl font-light text-charcoal flex items-center">
                    <Sparkles className="mr-2.5 text-[#C8B195] w-5 h-5" /> Select Treatment Category
                  </h3>
                  <p className="text-xs text-charcoal/50 mt-1">Choose a bespoke experience curated for you.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[350px] overflow-y-auto pr-1">
                  {allServices.map((srv) => {
                    const isSelected = selectedService?.id === srv.id;
                    return (
                      <div
                        key={srv.id}
                        onClick={() => setSelectedService(srv)}
                        className={`p-4 border rounded-xs cursor-pointer flex flex-col justify-between transition-all duration-300 ${
                          isSelected
                            ? "border-charcoal bg-nude/25"
                            : "border-[#C8B195]/25 bg-transparent hover:border-[#C8B195]"
                        }`}
                        data-cursor="pointer"
                      >
                        <div className="flex justify-between items-start">
                          <span className="text-[9px] tracking-wider text-[#C8B195] uppercase font-bold">
                            {srv.category}
                          </span>
                          {isSelected && (
                            <span className="w-4 h-4 bg-charcoal text-alabaster rounded-full flex items-center justify-center text-[8px]">
                              ✓
                            </span>
                          )}
                        </div>
                        <h4 className="font-medium text-charcoal text-sm mt-2">{srv.name}</h4>
                        <div className="flex justify-between items-center mt-4 pt-2 border-t border-nude/40 text-xs">
                          <span className="text-charcoal/50 flex items-center">
                            <Clock size={11} className="mr-1 text-[#C8B195]" /> {srv.duration}
                          </span>
                          <span className="font-semibold text-charcoal">{srv.price} USD</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-end pt-4 border-t border-nude/40">
                  <button
                    onClick={handleNext}
                    className="px-6 py-3 bg-charcoal hover:bg-charcoal-light text-alabaster text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 flex items-center"
                    data-cursor="pointer"
                  >
                    Select Stylist <ArrowRight size={12} className="ml-2" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: SELECT ELITE STYLIST */}
            {step === 2 && (
              <motion.div
                key="step-2"
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col space-y-6"
              >
                <div>
                  <h3 className="font-serif text-2xl font-light text-charcoal flex items-center">
                    <User className="mr-2.5 text-[#C8B195] w-5 h-5" /> Select Luxury Professional
                  </h3>
                  <p className="text-xs text-charcoal/50 mt-1">Our certified specialists customize treatments to match your specific canvas.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {stylists.map((stf) => {
                    const isSelected = selectedStaff?.id === stf.id;
                    return (
                      <div
                        key={stf.id}
                        onClick={() => setSelectedStaff(stf)}
                        className={`p-4 border rounded-xs cursor-pointer flex items-center space-x-4 transition-all duration-300 ${
                          isSelected
                            ? "border-charcoal bg-nude/25"
                            : "border-[#C8B195]/25 bg-transparent hover:border-[#C8B195]"
                        }`}
                        data-cursor="pointer"
                      >
                        <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0 border border-nude">
                          <Image
                            src={stf.image}
                            alt={stf.name}
                            fill
                            sizes="60px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-charcoal text-xs">{stf.name}</h4>
                          <p className="text-[10px] text-charcoal/50 mt-1">{stf.role}</p>
                          <p className="text-[9px] text-[#C8B195] font-bold mt-1">★ 5.0 Star Professional</p>
                        </div>
                        {isSelected && (
                          <div className="w-5 h-5 bg-charcoal text-alabaster rounded-full flex items-center justify-center text-[8px]">
                            ✓
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-between pt-6 border-t border-nude/40">
                  <button
                    onClick={handleBack}
                    className="px-6 py-3 border border-[#C8B195] text-charcoal text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 flex items-center"
                    data-cursor="pointer"
                  >
                    <ArrowLeft size={12} className="mr-2" /> Back
                  </button>
                  <button
                    onClick={handleNext}
                    className="px-6 py-3 bg-charcoal hover:bg-charcoal-light text-alabaster text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 flex items-center"
                    data-cursor="pointer"
                  >
                    Choose Time <ArrowRight size={12} className="ml-2" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: SCHEDULE DATE AND TIME */}
            {step === 3 && (
              <motion.div
                key="step-3"
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col space-y-6"
              >
                <div>
                  <h3 className="font-serif text-2xl font-light text-charcoal flex items-center">
                    <Calendar className="mr-2.5 text-[#C8B195] w-5 h-5" /> Select Date & Time
                  </h3>
                  <p className="text-xs text-charcoal/50 mt-1">Calendar represents current active availability limits (polanco timezone).</p>
                </div>

                {/* Dates horizontal layout */}
                <div>
                  <p className="text-[10px] tracking-widest text-[#C8B195] uppercase font-bold mb-3">Available Dates</p>
                  <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-none">
                    {datesList.map((dt) => {
                      const isSelected = selectedDate === dt.dateString;
                      return (
                        <div
                          key={dt.dateString}
                          onClick={() => setSelectedDate(dt.dateString)}
                          className={`p-3 text-center border rounded-xs cursor-pointer flex-shrink-0 min-w-[76px] transition-all duration-300 ${
                            isSelected
                              ? "border-charcoal bg-charcoal text-alabaster"
                              : "border-[#C8B195]/25 bg-transparent hover:border-[#C8B195] text-charcoal"
                          }`}
                          data-cursor="pointer"
                        >
                          <p className="text-[9px] uppercase tracking-wider text-inherit/60">{dt.dayName}</p>
                          <p className="text-lg font-serif font-semibold mt-1">{dt.dayNum}</p>
                          <p className="text-[8px] uppercase tracking-wider text-[#C8B195] mt-1">{dt.monthName}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots grid */}
                <div>
                  <p className="text-[10px] tracking-widest text-[#C8B195] uppercase font-bold mb-3">Time Slots</p>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map((time) => {
                      const isSelected = selectedTime === time;
                      return (
                        <div
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`p-3 text-center border rounded-xs cursor-pointer text-xs transition-all duration-300 font-mono ${
                            isSelected
                              ? "border-charcoal bg-charcoal text-alabaster"
                              : "border-[#C8B195]/25 bg-transparent hover:border-[#C8B195] text-charcoal"
                          }`}
                          data-cursor="pointer"
                        >
                          {time}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-between pt-6 border-t border-nude/40">
                  <button
                    onClick={handleBack}
                    className="px-6 py-3 border border-[#C8B195] text-charcoal text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 flex items-center"
                    data-cursor="pointer"
                  >
                    <ArrowLeft size={12} className="mr-2" /> Back
                  </button>
                  <button
                    onClick={handleNext}
                    className="px-6 py-3 bg-charcoal hover:bg-charcoal-light text-alabaster text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 flex items-center"
                    data-cursor="pointer"
                  >
                    Confirm Details <ArrowRight size={12} className="ml-2" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: CLIENT CONTACT INFO & CONFIRMATION */}
            {step === 4 && (
              <motion.div
                key="step-4"
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col space-y-6"
              >
                <div>
                  <h3 className="font-serif text-2xl font-light text-charcoal flex items-center">
                    <Check className="mr-2.5 text-[#C8B195] w-5 h-5" /> Client Identification & Review
                  </h3>
                  <p className="text-xs text-charcoal/50 mt-1">Review appointment summary and input credentials to secure the reservation.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Summary Box */}
                  <div className="md:col-span-5 bg-nude-light p-4 rounded-xs border border-[#C8B195]/20 text-xs space-y-3">
                    <p className="text-[9px] tracking-widest uppercase text-[#C8B195] font-bold">Summary</p>
                    <div>
                      <p className="text-charcoal/50">Treatment:</p>
                      <p className="font-semibold text-charcoal">{selectedService?.name}</p>
                    </div>
                    <div>
                      <p className="text-charcoal/50">Specialist:</p>
                      <p className="font-semibold text-charcoal">{selectedStaff?.name}</p>
                    </div>
                    <div>
                      <p className="text-charcoal/50">Time & Date:</p>
                      <p className="font-semibold text-charcoal font-mono">
                        {selectedDate} @ {selectedTime}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#C8B195]/20 flex justify-between font-serif text-sm">
                      <span className="font-medium text-charcoal">Total Amount:</span>
                      <span className="font-bold text-[#C8B195]">{selectedService?.price} USD</span>
                    </div>
                  </div>

                  {/* Fields form */}
                  <form onSubmit={handleSubmitBooking} className="md:col-span-7 space-y-4">
                    <div>
                      <label className="block text-[9px] uppercase tracking-wider text-charcoal/60 font-semibold mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Victoria Beckham"
                        className="w-full bg-transparent border-b border-[#C8B195]/40 focus:border-charcoal py-2 px-1 text-sm outline-none font-light placeholder:text-charcoal/30 transition-colors"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[9px] uppercase tracking-wider text-charcoal/60 font-semibold mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="victoria@luxe.com"
                          className="w-full bg-transparent border-b border-[#C8B195]/40 focus:border-charcoal py-2 px-1 text-sm outline-none font-light placeholder:text-charcoal/30 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[9px] uppercase tracking-wider text-charcoal/60 font-semibold mb-1">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+52 55 1234 5678"
                          className="w-full bg-transparent border-b border-[#C8B195]/40 focus:border-charcoal py-2 px-1 text-sm outline-none font-light placeholder:text-charcoal/30 transition-colors font-mono"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[9px] uppercase tracking-wider text-charcoal/60 font-semibold mb-1">Special Notes (Optional)</label>
                      <input
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="E.g., Allergies, customized style references..."
                        className="w-full bg-transparent border-b border-[#C8B195]/40 focus:border-charcoal py-2 px-1 text-sm outline-none font-light placeholder:text-charcoal/30 transition-colors"
                      />
                    </div>
                  </form>
                </div>

                <div className="flex justify-between pt-6 border-t border-nude/40">
                  <button
                    onClick={handleBack}
                    disabled={isLoading}
                    className="px-6 py-3 border border-[#C8B195] text-charcoal text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 flex items-center disabled:opacity-55"
                    data-cursor="pointer"
                  >
                    <ArrowLeft size={12} className="mr-2" /> Back
                  </button>
                  <button
                    onClick={handleSubmitBooking}
                    disabled={isLoading}
                    className="px-8 py-3 bg-charcoal hover:bg-charcoal-light disabled:bg-charcoal/50 text-alabaster text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 flex items-center justify-center hover-glow min-w-[170px]"
                    data-cursor="pointer"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 size={12} className="animate-spin mr-2" /> Verifying...
                      </>
                    ) : (
                      <>
                        Book Session <Check size={12} className="ml-2" />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 5: BOOKING SUCCESS RECEIPT */}
            {step === 5 && receipt && (
              <motion.div
                key="step-5"
                variants={slideVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col items-center text-center space-y-6 py-4"
              >
                <div className="w-16 h-16 bg-nude/30 border border-[#C8B195] rounded-full flex items-center justify-center text-[#C8B195] mb-2 animate-bounce">
                  <Check size={28} />
                </div>
                
                <div>
                  <h3 className="font-serif text-3xl text-charcoal font-medium">Bespoke Session Secured</h3>
                  <p className="text-xs text-charcoal/50 mt-1.5">A confirmation summary has been registered under receipt code:</p>
                  <span className="inline-block mt-3 px-4 py-1.5 bg-charcoal text-alabaster font-mono text-xs font-bold tracking-widest uppercase">
                    {receipt.id}
                  </span>
                </div>

                {/* Printable receipt card */}
                <div className="w-full max-w-sm bg-nude-light border border-[#C8B195]/30 p-6 rounded-xs text-left text-xs space-y-4 shadow-sm relative">
                  {/* Decorative cut-out borders */}
                  <div className="absolute -left-2 top-0 bottom-0 flex flex-col justify-around py-2">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="w-4 h-4 bg-alabaster rounded-full -ml-2 border-r border-[#C8B195]/20" />
                    ))}
                  </div>
                  <div className="absolute -right-2 top-0 bottom-0 flex flex-col justify-around py-2">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="w-4 h-4 bg-alabaster rounded-full -mr-2 border-l border-[#C8B195]/20" />
                    ))}
                  </div>

                  <div className="text-center pb-3 border-b border-dashed border-[#C8B195]/40">
                    <p className="font-serif text-sm tracking-wider font-semibold text-charcoal">LUMIÈRE STUDIO</p>
                    <p className="text-[9px] text-charcoal/50 uppercase mt-0.5">Polanco District Sanctuary</p>
                  </div>

                  <div className="space-y-2 px-2">
                    <div className="flex justify-between">
                      <span className="text-charcoal/50">Client:</span>
                      <span className="font-medium text-charcoal">{receipt.clientName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal/50">Treatment:</span>
                      <span className="font-medium text-charcoal">{receipt.serviceName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal/50">Specialist:</span>
                      <span className="font-medium text-charcoal">{receipt.staffName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal/50">Schedule:</span>
                      <span className="font-medium text-charcoal font-mono">{receipt.date} @ {receipt.time}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#C8B195]/20 font-serif text-sm">
                      <span className="font-medium text-charcoal">Price:</span>
                      <span className="font-bold text-[#C8B195]">{receipt.price} USD</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
                  <button
                    onClick={resetFlow}
                    className="px-6 py-3 border border-charcoal hover:bg-charcoal hover:text-alabaster text-charcoal text-[10px] tracking-widest uppercase font-semibold transition-all duration-300"
                    data-cursor="pointer"
                  >
                    Book Another Session
                  </button>
                  <a
                    href="#hero"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-6 py-3 bg-charcoal hover:bg-charcoal-light text-alabaster text-[10px] tracking-widest uppercase font-semibold transition-all duration-300 flex items-center"
                    data-cursor="pointer"
                  >
                    Back to Gallery
                  </a>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>
    </section>
  );
}
