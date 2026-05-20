"use client";

import Image from "next/image";
import { ArrowRight, Award } from "lucide-react";

export default function Staff() {
  const staff = [
    {
      id: "st-1",
      name: "Alexander Vance",
      role: "Master Hair Artistry",
      experience: "12 Years in Couture",
      specialty: "Precision Sculpting & Editorial Styling",
      philosophy: "Hair is structural architecture. I build frames that accentuate biological symmetry.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "st-2",
      name: "Sophia Sterling",
      role: "Skincare Alchemist",
      experience: "9 Years in Cellular Facials",
      specialty: "Advanced Microcurrents & Facial Lift",
      philosophy: "Skincare is not corrective; it is an act of chemical reverence to natural anatomy.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "st-3",
      name: "Marcus Thorne",
      role: "Nail Couture Designer",
      experience: "7 Years in Nail Sculpting",
      specialty: "Botanical Pedicures & Acrylic Extension",
      philosophy: "Hands represent human connection. I sculpt detail pieces that tell custom stories.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: "st-4",
      name: "Elena Rostova",
      role: "Color Couture Specialist",
      experience: "10 Years in Color Theory",
      specialty: "Platinum Transformations & Balayage",
      philosophy: "Color is light wave dynamics. I formulate root blends that transition like organic sunlight.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
    },
  ];

  const handleScrollToBooking = () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="py-24 md:py-32 w-full bg-alabaster border-t border-[#C8B195]/20 relative z-10"
      id="staff"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header section */}
        <div className="max-w-xl mb-16 md:mb-24">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#C8B195] font-semibold mb-4 block">
            Elite Creators
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-charcoal font-light leading-tight">
            Curated Artisans, <br />
            <span className="italic text-[#C8B195] font-normal">Sovereign Craft.</span>
          </h2>
          <p className="mt-6 text-sm text-charcoal/60 font-light leading-relaxed">
            Our global team of master stylists and chemical alchemists undergo rigorous seasonal training in Paris and Milan to deploy cutting-edge micro-techniques.
          </p>
        </div>

        {/* Staff Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {staff.map((stylist) => (
            <div
              key={stylist.id}
              className="group flex flex-col justify-between border border-[#C8B195]/20 bg-[#FAF9F6] p-4 transition-all duration-500 hover:border-charcoal hover:shadow-lg rounded-xs"
            >
              <div>
                {/* Image Container with depth transition */}
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-nude/10 rounded-xs mb-6">
                  <div className="absolute inset-0 z-10 bg-charcoal/5 pointer-events-none group-hover:bg-charcoal/0 transition-colors duration-500" />
                  <Image
                    src={stylist.image}
                    alt={stylist.name}
                    fill
                    sizes="(max-w-768px) 100vw, 20vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:rotate-1"
                    loading="lazy"
                  />
                  {/* Floating specialty badge */}
                  <div className="absolute top-3 left-3 z-20 bg-charcoal/90 backdrop-blur-xs border border-nude/30 px-3 py-1 text-[8px] tracking-widest text-[#FAF9F6] uppercase">
                    {stylist.role}
                  </div>
                </div>

                {/* Info Text */}
                <h3 className="font-serif text-xl font-medium text-charcoal">{stylist.name}</h3>
                <div className="flex items-center space-x-2 mt-2 text-[10px] text-charcoal/50">
                  <Award size={10} className="text-[#C8B195]" />
                  <span>{stylist.experience}</span>
                </div>
                
                <p className="mt-4 text-xs text-charcoal/60 font-light leading-relaxed font-sans border-t border-nude/30 pt-3">
                  "{stylist.philosophy}"
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={handleScrollToBooking}
                className="mt-6 w-full py-2.5 border border-[#C8B195]/30 hover:border-charcoal bg-transparent text-charcoal hover:bg-charcoal hover:text-alabaster text-[9px] tracking-widest uppercase font-semibold transition-all duration-500 flex items-center justify-center group/btn"
                data-cursor="pointer"
              >
                Book with {stylist.name.split(" ")[0]}{" "}
                <ArrowRight size={10} className="ml-2 opacity-60 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
