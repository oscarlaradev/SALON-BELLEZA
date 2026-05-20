"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      quote: "LUMIÈRE is not a salon; it is an architectural temple of physical restoration. Alexander's precision cuts are akin to fine structural sculptures.",
      author: "Vivienne Westbrook",
      role: "Editorial Fashion Director",
      studio: "Polanco Sanctuary Client",
    },
    {
      quote: "The cellular Hydrafacial is science masquerading as luxury. Sophia's microcurrent treatments leave my skin in a state of absolute botanical clarity.",
      author: "Isabella Thorne",
      role: "Aesthetic Creative Consultant",
      studio: "Lomas District Client",
    },
    {
      quote: "A masterclass in modern minimalism. The studio layout provides a serene, quiet refuge from urban noise, and the nail couture details are highly customized.",
      author: "Julien Dumont",
      role: "Architectural Designer & Partner",
      studio: "Polanco Sanctuary Client",
    },
  ];

  // Auto scroll testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <section
      className="py-24 md:py-32 w-full bg-charcoal text-alabaster border-t border-[#C8B195]/10 relative z-10 overflow-hidden"
      id="testimonials"
    >
      {/* Background soft lighting orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#C8B195]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        
        <Quote size={32} strokeWidth={1} className="text-[#C8B195] mb-8" />
        
        <span className="text-[10px] tracking-[0.4em] uppercase text-[#C8B195] font-semibold mb-6">
          Real Testimonials
        </span>

        {/* Dynamic Reviews Text slider */}
        <div className="min-h-[160px] md:min-h-[120px] w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-alabaster font-light leading-relaxed italic px-4 md:px-12">
                "{reviews[activeIndex].quote}"
              </blockquote>

              <div className="pt-4">
                <cite className="not-italic font-sans text-xs font-semibold tracking-wider text-alabaster block">
                  {reviews[activeIndex].author}
                </cite>
                <span className="text-[10px] tracking-widest text-[#C8B195] uppercase font-light mt-1.5 block">
                  {reviews[activeIndex].role} &bull; {reviews[activeIndex].studio}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Custom Pagination indicators */}
        <div className="flex items-center space-x-3 mt-12">
          {reviews.map((_, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-8 h-[2px] transition-all duration-500 focus:outline-none ${
                  isActive ? "bg-[#C8B195] w-12" : "bg-alabaster/20"
                }`}
                aria-label={`Slide to review ${index + 1}`}
                data-cursor="pointer"
              />
            );
          })}
        </div>

      </div>
    </section>
  );
}
