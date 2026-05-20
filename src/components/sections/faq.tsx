"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "How far in advance should I secure my reservation?",
      answer: "To secure a session with our Master Stylists or Skincare Alchemists, we recommend booking 1 to 2 weeks in advance. Weekend sessions are highly requested and fill up rapidly.",
    },
    {
      question: "What is the Lumière Studio cancellation policy?",
      answer: "We understand schedules shift. Appointments can be cancelled or rescheduled free of charge up to 24 hours before your session. Cancellations within 24 hours will incur a 50% reservation fee.",
    },
    {
      question: "Are your formulation materials organic and cruelty-free?",
      answer: "Unconditionally. We curate our treatment list using only cruelty-free, bio-dynamic, and certified organic botanicals. We maintain absolute respect for physical biology and environmental ethics.",
    },
    {
      question: "Do you offer customized multi-service experiences?",
      answer: "Yes. Our Creative Consultants construct custom physical itineraries (e.g., wedding couture preparation, bridal packages, full-day cellular restoration). Please contact the Polanco District reception directly.",
    },
    {
      question: "Can I choose my specific stylist for my appointments?",
      answer: "Absolutely. During our multi-step online booking flow, you can choose which elite artisan will orchestrate your canvas. If you have no preference, select the first available professional.",
    },
  ];

  return (
    <section
      className="py-24 md:py-32 w-full bg-alabaster border-t border-[#C8B195]/20 relative z-10"
      id="faq"
    >
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#C8B195] font-semibold mb-4 block">
            Information Registry
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal font-light">
            Frequently Asked Queries.
          </h2>
          <p className="mt-4 text-xs text-charcoal/50 max-w-md mx-auto leading-relaxed">
            Essential guidelines and structural procedures to ensure your sanctuary experience is fully optimized.
          </p>
        </div>

        {/* Accordions Container */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div
                key={index}
                className="border-b border-[#C8B195]/20 pb-4 transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left py-4 flex items-center justify-between group focus:outline-none"
                  data-cursor="pointer"
                >
                  <span className="font-serif text-lg md:text-xl text-charcoal group-hover:text-[#C8B195] transition-colors font-light">
                    {faq.question}
                  </span>
                  <span className="text-[#C8B195] ml-4 flex-shrink-0">
                    {isOpen ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-2 pb-4 text-xs md:text-sm text-charcoal/65 font-light leading-relaxed font-sans pr-6">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
