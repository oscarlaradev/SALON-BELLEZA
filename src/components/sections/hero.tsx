"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowDown } from "lucide-react";
import Image from "next/image";

interface HeroProps {
  onBookClick: () => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP Animation for clipping-mask text reveal
    const lines = textRef.current?.querySelectorAll(".reveal-line");
    const elements = containerRef.current?.querySelectorAll(".fade-up-element");

    if (lines && lines.length > 0) {
      // Ensure GSAP works smoothly on mount
      gsap.fromTo(
        lines,
        { y: "100%", clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
        {
          y: "0%",
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 1.6,
          ease: "power4.out",
          stagger: 0.15,
          delay: 0.3,
        }
      );
    }

    if (elements && elements.length > 0) {
      gsap.fromTo(
        elements,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          stagger: 0.2,
          delay: 1.0,
        }
      );
    }

    // Scroll-driven Parallax effect using native requestAnimationFrame for high performance
    let animationFrameId: number;
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const parallaxBg = containerRef.current?.querySelector(".parallax-bg") as HTMLElement;
      const parallaxFg = containerRef.current?.querySelector(".parallax-fg") as HTMLElement;
      
      if (parallaxBg) {
        parallaxBg.style.transform = `translateY(${scrolled * 0.15}px) scale(${1 + scrolled * 0.0002})`;
      }
      if (parallaxFg) {
        parallaxFg.style.transform = `translateY(-${scrolled * 0.05}px)`;
      }
    };

    const onScroll = () => {
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleScrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-alabaster pt-20"
      id="hero"
    >
      {/* Background Structural Lines */}
      <div className="absolute inset-0 z-0 flex justify-between pointer-events-none px-6 md:px-12 max-w-7xl mx-auto">
        <div className="w-[1px] h-full bg-[#C8B195]/5" />
        <div className="w-[1px] h-full bg-[#C8B195]/5 hidden md:block" />
        <div className="w-[1px] h-full bg-[#C8B195]/5 hidden md:block" />
        <div className="w-[1px] h-full bg-[#C8B195]/5" />
      </div>

      {/* Main Grid Layout */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12 md:py-20">
        
        {/* Left Column: Heading and Editorial Copy */}
        <div className="lg:col-span-7 flex flex-col justify-center select-none" ref={textRef}>
          <span className="text-[10px] tracking-[0.4em] uppercase text-[#C8B195] font-semibold mb-4 block fade-up-element">
            L'Art de la Beauté
          </span>
          
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight text-charcoal font-medium leading-[0.95]">
            <div className="overflow-hidden block py-1">
              <span className="reveal-line inline-block">REDEFINING</span>
            </div>
            <div className="overflow-hidden block py-1">
              <span className="reveal-line inline-block text-italic font-light text-[#C8B195]">MODERN</span>
            </div>
            <div className="overflow-hidden block py-1">
              <span className="reveal-line inline-block">LUXURY.</span>
            </div>
          </h1>
          
          <p className="mt-8 text-sm md:text-base text-charcoal/70 max-w-md leading-relaxed font-sans font-light fade-up-element">
            A sanctuary where high-fashion aesthetics meet minimalist architectural elegance. We cultivate bespoke hair, skincare, and therapeutic rituals tailored to your individual canvas.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-6 fade-up-element">
            <button
              onClick={onBookClick}
              className="px-8 py-3.5 bg-charcoal hover:bg-charcoal-light text-alabaster text-xs tracking-[0.2em] font-semibold uppercase hover-glow transition-all duration-300"
              data-cursor="pointer"
            >
              Reserve Experience
            </button>
            <button
              onClick={handleScrollToServices}
              className="px-8 py-3.5 border border-[#C8B195] hover:border-charcoal text-charcoal text-xs tracking-[0.2em] font-semibold uppercase transition-colors duration-300"
              data-cursor="pointer"
            >
              Explore Services
            </button>
          </div>
        </div>

        {/* Right Column: Premium Collage Images */}
        <div className="lg:col-span-5 relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] flex items-center justify-center">
          
          {/* Main Editorial Image */}
          <div className="relative w-4/5 h-[85%] overflow-hidden clip-image-reveal z-10 shadow-2xl border border-nude/20">
            <div className="parallax-bg relative w-full h-[120%] -top-[10%]">
              <Image
                src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=2000&auto=format&fit=crop"
                alt="Lumière Hair Styling Art"
                fill
                sizes="(max-w-768px) 100vw, 50vw"
                priority
                className="object-cover"
              />
              {/* Soft aesthetic gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
          
          {/* Floating Offset Image (Creates layered depth) */}
          <div className="absolute -left-[5%] bottom-[10%] w-[45%] aspect-[3/4] overflow-hidden shadow-2xl z-20 hidden sm:block border border-nude/30 parallax-fg">
            <div className="relative w-full h-[110%]">
              <Image
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1500&auto=format&fit=crop"
                alt="Lumière Salon Detail"
                fill
                sizes="20vw"
                className="object-cover"
                fetchPriority="low"
              />
            </div>
          </div>

          {/* Luxury Floating Tag */}
          <div className="absolute -right-[2%] top-[15%] z-20 glassmorphism px-5 py-4 flex flex-col items-center justify-center shadow-lg border border-[#C8B195]/30 parallax-fg select-none">
            <span className="font-serif text-2xl font-semibold tracking-wider text-charcoal">01</span>
            <span className="text-[7px] tracking-[0.3em] uppercase text-[#C8B195] font-semibold mt-1">
              Polanco District
            </span>
          </div>
        </div>
      </div>

      {/* Floating Bottom Navigation/Scroll Cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center animate-float select-none">
        <button
          onClick={handleScrollToServices}
          className="flex flex-col items-center text-charcoal/50 hover:text-charcoal transition-colors duration-300"
          aria-label="Scroll Down"
          data-cursor="pointer"
        >
          <span className="text-[8px] tracking-[0.38em] uppercase mb-2 font-semibold font-sans">
            Scroll To Enter
          </span>
          <ArrowDown size={14} strokeWidth={2} className="text-[#C8B195]" />
        </button>
      </div>
    </section>
  );
}
