"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, Loader2, Check } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setIsLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "An error occurred during submission.");
      }

      setSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err: any) {
      setError(err.message || "Connection error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      className="py-24 md:py-32 w-full bg-nude-light border-t border-[#C8B195]/20 relative z-10"
      id="location"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Side: Contact Form */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#C8B195] font-semibold mb-4 block">
            Polanco District Sanctuary
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-light leading-tight">
            Connect With Concierge.
          </h2>
          <p className="mt-4 text-xs text-charcoal/60 max-w-md leading-relaxed font-sans font-light">
            Need customized package options, corporate sessions, or bridal consults? Send a request, and our aesthetic concierge will return to you in under 4 hours.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            {success && (
              <div className="p-4 bg-green-50 border border-green-200 text-green-700 text-xs tracking-wider rounded-xs flex items-center">
                <Check size={14} className="mr-2" /> Message sent successfully. Concierge will reach out shortly.
              </div>
            )}
            
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-xs tracking-wider rounded-xs">
                <span className="font-bold mr-2">Error:</span> {error}
              </div>
            )}

            <div className="relative">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder=" "
                id="contact-name"
                className="peer w-full bg-transparent border-b border-[#C8B195]/40 focus:border-charcoal py-3 px-1 text-sm outline-none font-light placeholder-shown:placeholder-transparent transition-colors"
              />
              <label
                htmlFor="contact-name"
                className="absolute left-1 top-3 text-xs text-charcoal/40 tracking-wider uppercase font-medium origin-left -translate-y-6 scale-75 transform transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-charcoal pointer-events-none"
              >
                Full Name
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder=" "
                  id="contact-email"
                  className="peer w-full bg-transparent border-b border-[#C8B195]/40 focus:border-charcoal py-3 px-1 text-sm outline-none font-light placeholder-shown:placeholder-transparent transition-colors"
                />
                <label
                  htmlFor="contact-email"
                  className="absolute left-1 top-3 text-xs text-charcoal/40 tracking-wider uppercase font-medium origin-left -translate-y-6 scale-75 transform transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-charcoal pointer-events-none"
                >
                  Email Address
                </label>
              </div>

              <div className="relative">
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder=" "
                  id="contact-phone"
                  className="peer w-full bg-transparent border-b border-[#C8B195]/40 focus:border-charcoal py-3 px-1 text-sm outline-none font-light placeholder-shown:placeholder-transparent transition-colors font-mono"
                />
                <label
                  htmlFor="contact-phone"
                  className="absolute left-1 top-3 text-xs text-charcoal/40 tracking-wider uppercase font-medium origin-left -translate-y-6 scale-75 transform transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-charcoal pointer-events-none"
                >
                  Phone Number
                </label>
              </div>
            </div>

            <div className="relative">
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder=" "
                id="contact-message"
                rows={4}
                className="peer w-full bg-transparent border-b border-[#C8B195]/40 focus:border-charcoal py-3 px-1 text-sm outline-none font-light placeholder-shown:placeholder-transparent transition-colors resize-none"
              />
              <label
                htmlFor="contact-message"
                className="absolute left-1 top-3 text-xs text-charcoal/40 tracking-wider uppercase font-medium origin-left -translate-y-6 scale-75 transform transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-charcoal pointer-events-none"
              >
                Your Message
              </label>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="px-8 py-3.5 bg-charcoal hover:bg-charcoal-light disabled:bg-charcoal/50 text-alabaster text-xs tracking-[0.2em] font-semibold uppercase hover-glow transition-all duration-300 flex items-center justify-center min-w-[180px]"
                data-cursor="pointer"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={12} className="animate-spin mr-2" /> Submitting...
                  </>
                ) : (
                  <>
                    Send Message <Send size={11} className="ml-2" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Side: Location Info & Stylized Map */}
        <div className="lg:col-span-6 space-y-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs text-charcoal/70">
            <div className="space-y-3">
              <div className="flex items-center text-charcoal font-medium">
                <MapPin size={14} className="text-[#C8B195] mr-2" />
                <span>SANCTUARY ADDRESS</span>
              </div>
              <p className="font-light leading-relaxed pl-6">
                Av. Campos Elíseos 120,<br />
                Polanco, Miguel Hidalgo,<br />
                11560 Ciudad de México, CDMX
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-charcoal font-medium">
                <Clock size={14} className="text-[#C8B195] mr-2" />
                <span>STUDIO SCHEDULE</span>
              </div>
              <p className="font-light leading-relaxed pl-6">
                Monday &ndash; Saturday<br />
                09:00 &ndash; 20:00 CST<br />
                <span className="text-[#C8B195] font-semibold uppercase mt-1 block">Sunday Closed</span>
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-charcoal font-medium">
                <Phone size={14} className="text-[#C8B195] mr-2" />
                <span>HOTLINE RECEPTION</span>
              </div>
              <p className="font-light leading-relaxed pl-6 font-mono">
                +52 55 1234 5678<br />
                +52 55 8765 4321
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center text-charcoal font-medium">
                <Mail size={14} className="text-[#C8B195] mr-2" />
                <span>EMAIL ENQUIRIES</span>
              </div>
              <p className="font-light leading-relaxed pl-6 font-mono">
                concierge@lumiere.studio<br />
                press@lumiere.studio
              </p>
            </div>
          </div>

          {/* Premium styled map wrapper */}
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#C8B195]/20 shadow-lg rounded-xs">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.6616428489816!2d-99.19194888465624!3d19.42701464590393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f8ab4f9d6c33%3A0xc3cf9b3f360b0ff1!2sAv.%20Campos%20El%C3%ADseos%2C%20Polanco%2C%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1sen!2smx!4v1684534123456!5m2!1sen!2smx"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lumière Studio Polanco Map"
              className="grayscale invert opacity-80 hover:opacity-100 transition-opacity duration-700 pointer-events-auto"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
