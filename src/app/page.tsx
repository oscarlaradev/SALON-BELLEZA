"use client";

import { useState } from "react";
import Navbar from "@/components/sections/navbar";
import Hero from "@/components/sections/hero";
import Services, { ServiceItem } from "@/components/sections/services";
import BeforeAfter from "@/components/ui/before-after";
import Staff from "@/components/sections/staff";
import BookingFlow from "@/components/ui/booking-flow";
import Testimonials from "@/components/sections/testimonials";
import FAQ from "@/components/sections/faq";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  const [preselectedService, setPreselectedService] = useState<ServiceItem | null>(null);

  // Triggered when client clicks "Book Now" on a specific service treatment
  const handleSelectService = (service: ServiceItem) => {
    setPreselectedService(service);
    
    // Smooth scroll down to the booking wizard
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Triggered when clicking "Book Appointment" in Navbar or Hero
  const handleBookClick = () => {
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleClearPreselected = () => {
    setPreselectedService(null);
  };

  return (
    <>
      <Navbar onBookClick={handleBookClick} />
      
      <main className="flex-1 w-full flex flex-col">
        {/* Full-screen editorial landing hero */}
        <Hero onBookClick={handleBookClick} />

        {/* Detailed treatments catalog */}
        <Services onSelectService={handleSelectService} />

        {/* Premium comparison interactive slider */}
        <BeforeAfter />

        {/* Multi-step high-fidelity booking calendar wizard */}
        <BookingFlow
          preselectedService={preselectedService}
          onClearPreselected={handleClearPreselected}
        />

        {/* Stylists profiles showcase */}
        <Staff />

        {/* Magazine-style sliding testimonials */}
        <Testimonials />

        {/* Smooth disclosure accordion FAQ */}
        <FAQ />

        {/* Float contact form and grayscaled polanco map */}
        <Contact />
      </main>

      <Footer />
    </>
  );
}
