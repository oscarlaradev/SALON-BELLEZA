"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Clock, DollarSign } from "lucide-react";
import Image from "next/image";

export interface ServiceItem {
  id: string;
  name: string;
  price: number;
  duration: string;
  category: string;
}

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState("hair");
  const [expandedCategory, setExpandedCategory] = useState<string | null>("hair");

  const categories = [
    {
      id: "hair",
      name: "Hair Artistry",
      subtitle: "Bespoke cuts, couture color, and high-fashion styling",
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1200&auto=format&fit=crop",
      items: [
        { id: "s-1", name: "Bespoke Cut & Signature Finish", price: 120, duration: "60 Min", category: "Hair Artistry" },
        { id: "s-2", name: "Couture Balayage & Editorial Blowdry", price: 280, duration: "180 Min", category: "Hair Artistry" },
        { id: "s-3", name: "Advanced Keratin Infusion Therapy", price: 320, duration: "120 Min", category: "Hair Artistry" },
        { id: "s-4", name: "Luxe Restorative Styling Session", price: 95, duration: "45 Min", category: "Hair Artistry" },
      ],
    },
    {
      id: "skin",
      name: "Skin Therapy",
      subtitle: "Aesthetic cellular rejuvenation and scientific facials",
      image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop",
      items: [
        { id: "s-5", name: "Lumière Hydrafacial Signature", price: 190, duration: "75 Min", category: "Skin Therapy" },
        { id: "s-6", name: "Advanced Microcurrent Cellular Lift", price: 240, duration: "90 Min", category: "Skin Therapy" },
        { id: "s-7", name: "Collagen Induction Treatment", price: 290, duration: "90 Min", category: "Skin Therapy" },
        { id: "s-8", name: "Botanical Detox & Glow Facial", price: 150, duration: "60 Min", category: "Skin Therapy" },
      ],
    },
    {
      id: "nails",
      name: "Nail Sanctuary",
      subtitle: "Sculpted nail art and organic hand therapies",
      image: "https://images.unsplash.com/photo-1604654894610-df490651e56c?q=80&w=1200&auto=format&fit=crop",
      items: [
        { id: "s-9", name: "Luxe Gel Manicure & Botanical Scrub", price: 85, duration: "60 Min", category: "Nail Sanctuary" },
        { id: "s-10", name: "Sculpted Acrylic Extension Artistry", price: 140, duration: "90 Min", category: "Nail Sanctuary" },
        { id: "s-11", name: "Therapeutic Pedicure & Hot Stone Massage", price: 95, duration: "75 Min", category: "Nail Sanctuary" },
      ],
    },
    {
      id: "color",
      name: "Color Couture",
      subtitle: "Master transformations and gloss services",
      image: "https://images.unsplash.com/photo-1620331713543-73158525049a?q=80&w=1200&auto=format&fit=crop",
      items: [
        { id: "s-12", name: "High-Gloss Cellular Glaze Treatment", price: 110, duration: "45 Min", category: "Color Couture" },
        { id: "s-13", name: "Full Platinum Bleach & Tone Transformation", price: 350, duration: "240 Min", category: "Color Couture" },
        { id: "s-14", name: "Signature Root Blend & Tint Refinement", price: 150, duration: "90 Min", category: "Color Couture" },
      ],
    },
  ];

  const activeImage = categories.find((c) => c.id === activeCategory)?.image || categories[0].image;

  return (
    <section
      className="py-24 md:py-32 w-full bg-alabaster border-t border-[#C8B195]/20 relative z-10"
      id="services"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 md:mb-24">
          <div className="max-w-xl">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#C8B195] font-semibold mb-4 block">
              Menu de Services
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-charcoal font-light leading-tight">
              Bespoke Treatments, <br />
              <span className="italic text-[#C8B195] font-normal">Refined Excellence.</span>
            </h2>
          </div>
          <p className="mt-6 lg:mt-0 text-sm text-charcoal/60 max-w-sm font-light leading-relaxed">
            Every service is custom-blended and formatted to your biological needs, using only organic materials and scientifically-proven formulas.
          </p>
        </div>

        {/* Core Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Service Category Menu & Details */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            {categories.map((category) => {
              const isSelected = expandedCategory === category.id;
              
              return (
                <div
                  key={category.id}
                  className="border-b border-[#C8B195]/25 pb-4 transition-all duration-300"
                  onMouseEnter={() => setActiveCategory(category.id)}
                >
                  <button
                    onClick={() => setExpandedCategory(isSelected ? null : category.id)}
                    className="w-full text-left py-4 flex items-center justify-between group focus:outline-none"
                    data-cursor="pointer"
                  >
                    <div>
                      <h3 className="font-serif text-2xl md:text-3xl text-charcoal group-hover:text-[#C8B195] transition-colors font-light">
                        {category.name}
                      </h3>
                      <p className="text-xs text-charcoal/50 font-light mt-1 font-sans">
                        {category.subtitle}
                      </p>
                    </div>
                    <span className="text-charcoal/30 group-hover:text-charcoal transition-transform duration-300 group-hover:translate-x-2">
                      <ArrowRight size={20} strokeWidth={1.5} />
                    </span>
                  </button>

                  {/* Treatments under Category (Accordion Smooth Reveal) */}
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pb-2 space-y-3 pl-1">
                          {category.items.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center justify-between py-3 px-4 bg-blush/20 hover:bg-[#E8DCD5]/30 rounded-xs transition-colors group/item"
                            >
                              <div className="flex-1 pr-4">
                                <p className="text-xs md:text-sm font-sans font-medium text-charcoal">
                                  {item.name}
                                </p>
                                <div className="flex items-center space-x-4 mt-1.5 text-[10px] text-charcoal/50">
                                  <span className="flex items-center">
                                    <Clock size={10} className="mr-1 text-[#C8B195]" /> {item.duration}
                                  </span>
                                  <span className="flex items-center">
                                    <DollarSign size={10} className="mr-0.5 text-[#C8B195]" /> {item.price} USD
                                  </span>
                                </div>
                              </div>
                              <button
                                onClick={() => onSelectService(item)}
                                className="px-4 py-2 border border-[#C8B195] hover:border-charcoal bg-transparent hover:bg-charcoal text-charcoal hover:text-alabaster text-[9px] tracking-widest uppercase font-semibold transition-all duration-300"
                                data-cursor="pointer"
                              >
                                Book Now
                              </button>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Side: Fluid Premium Image Transition & Depth Shifts */}
          <div className="lg:col-span-5 relative aspect-[3/4] w-full overflow-hidden shadow-2xl border border-nude/20 rounded-xs flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, scale: 1.05, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 w-full h-full"
              >
                <Image
                  src={activeImage}
                  alt={`${activeCategory} treatment category visual`}
                  fill
                  sizes="(max-w-768px) 100vw, 40vw"
                  className="object-cover"
                  loading="lazy"
                />
                
                {/* Visual Glassmorphic Texture Overlay */}
                <div className="absolute inset-0 bg-charcoal/10 pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 glassmorphism px-6 py-5 shadow-lg border border-nude/40">
                  <span className="text-[8px] tracking-[0.3em] uppercase text-[#C8B195] font-bold block mb-1">
                    Signature Experience
                  </span>
                  <h4 className="font-serif text-lg font-light text-charcoal uppercase tracking-widest">
                    {categories.find((c) => c.id === activeCategory)?.name}
                  </h4>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
