"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Add global event listeners when dragging to prevent cursor release issues
  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section
      className="py-24 md:py-32 w-full bg-charcoal text-alabaster border-t border-[#C8B195]/10 relative z-10"
      id="before-after"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header section */}
        <div className="max-w-xl mb-16 md:mb-24">
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#C8B195] font-semibold mb-4 block">
            Visual Transformation
          </span>
          <h2 className="font-serif text-4xl md:text-6xl text-alabaster font-light leading-tight">
            The Art of Metamorphosis.
          </h2>
          <p className="mt-6 text-sm text-alabaster/60 font-light leading-relaxed">
            Drag the refined copper handle to witness the transformative results of our signature Balayage and Botanical Gloss Couture treatments.
          </p>
        </div>

        {/* Slider Box */}
        <div
          ref={containerRef}
          className="relative w-full aspect-[16/10] md:aspect-[21/9] overflow-hidden select-none shadow-2xl border border-nude/10 cursor-ew-resize rounded-xs"
          onMouseDown={(e) => {
            e.preventDefault();
            setIsDragging(true);
            handleMove(e.clientX);
          }}
          onTouchStart={(e) => {
            setIsDragging(true);
            handleMove(e.touches[0].clientX);
          }}
          data-cursor="drag"
        >
          {/* 1. BEFORE IMAGE (Full Background) */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=2000&auto=format&fit=crop"
              alt="Lumière transformation before"
              fill
              sizes="100vw"
              className="object-cover grayscale brightness-75"
              priority={false}
            />
            {/* Tag overlay */}
            <div className="absolute bottom-6 left-6 z-10 glassmorphism-dark px-4 py-2 text-[10px] tracking-widest text-[#FAF9F6] uppercase">
              Before Treatment
            </div>
          </div>

          {/* 2. AFTER IMAGE (Clipped Overlay) */}
          <div
            className="absolute inset-y-0 left-0 h-full overflow-hidden"
            style={{ width: `${sliderPosition}%` }}
          >
            {/* The inner element must be strictly sized to match the container width so the image does not compress */}
            <div className="absolute inset-0 w-[100vw] h-full" style={{ width: containerRef.current?.getBoundingClientRect().width }}>
              <Image
                src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=2000&auto=format&fit=crop"
                alt="Lumière transformation after"
                fill
                sizes="100vw"
                className="object-cover"
                priority={false}
              />
            </div>
            {/* Tag overlay */}
            <div className="absolute bottom-6 right-6 z-10 glassmorphism px-4 py-2 text-[10px] tracking-widest text-[#111111] uppercase whitespace-nowrap">
              After Treatment
            </div>
          </div>

          {/* 3. SLIDER DRAG HANDLE BAR */}
          <div
            className="absolute inset-y-0 w-[2px] bg-[#C8B195] z-20 pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Central Round handle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-charcoal border border-[#C8B195] flex items-center justify-center shadow-lg transition-transform duration-300 scale-100 hover:scale-110">
              <div className="flex space-x-1">
                <span className="text-[10px] text-[#C8B195]">◀</span>
                <span className="text-[10px] text-[#C8B195]">▶</span>
              </div>
            </div>
          </div>
        </div>

        {/* Small detail note */}
        <div className="mt-8 flex justify-between items-center text-[10px] tracking-[0.18em] text-alabaster/40 font-light font-sans uppercase">
          <span>Treatment: Couture Balayage + Treatment</span>
          <span>Stylist: Alexander Vance</span>
        </div>
      </div>
    </section>
  );
}
