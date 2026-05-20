"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onBookClick: () => void;
}

export default function Navbar({ onBookClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  // Handle scroll listener to adjust navbar height/backdrop
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Before & After", href: "#before-after" },
    { name: "Stylists", href: "#staff" },
    { name: "FAQ", href: "#faq" },
    { name: "Location", href: "#location" },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      // Small timeout to let drawer animation finish
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b",
          isScrolled
            ? "py-4 bg-[#FAF9F6]/85 backdrop-blur-md border-[#C8B195]/20 shadow-sm"
            : "py-6 bg-transparent border-transparent"
        )}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="font-serif text-lg md:text-xl tracking-[0.25em] text-charcoal font-medium"
            data-cursor="pointer"
          >
            LUMIÈRE <span className="font-light text-[#C8B195]">STUDIO</span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="relative text-xs tracking-[0.18em] uppercase text-charcoal/70 hover:text-charcoal transition-colors py-1 group font-sans font-medium"
                data-cursor="pointer"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-charcoal transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Booking CTA Button (Desktop) */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={onBookClick}
              className="relative overflow-hidden group border border-[#C8B195] px-6 py-2.5 text-[10px] tracking-[0.2em] uppercase font-sans font-semibold text-charcoal hover:text-alabaster bg-transparent transition-colors duration-500 hover:border-charcoal hover-glow"
              data-cursor="pointer"
            >
              <span className="absolute inset-0 bg-charcoal translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-[-1]" />
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-charcoal p-1 focus:outline-none"
            aria-label="Toggle Menu"
            data-cursor="pointer"
          >
            {isOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>

        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C8B195] origin-left"
          style={{ scaleX: scrollYProgress }}
        />
      </motion.header>

      {/* Fullscreen Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#FAF9F6] lg:hidden flex flex-col justify-center px-8 md:px-16"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Background texture line */}
            <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-[#C8B195]/10 hidden sm:block" />

            <div className="flex flex-col space-y-6">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#C8B195] font-serif mb-2">
                Sanctuary Directory
              </span>

              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index + 0.2, duration: 0.5 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="font-serif text-3xl md:text-4xl text-charcoal hover:text-[#C8B195] tracking-wide transition-colors flex items-center group"
                  >
                    {link.name}
                    <ArrowRight
                      size={20}
                      className="ml-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300 text-[#C8B195]"
                    />
                  </a>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-12 pt-8 border-t border-[#C8B195]/20 flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div>
                <p className="text-[10px] tracking-[0.1em] text-charcoal/50 uppercase font-sans">
                  Reserve Online
                </p>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onBookClick();
                  }}
                  className="mt-2 text-xs tracking-[0.2em] font-semibold text-charcoal uppercase hover:text-[#C8B195] transition-colors flex items-center"
                >
                  Book Session <ArrowRight size={14} className="ml-2" />
                </button>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-[10px] tracking-[0.1em] text-charcoal/50 uppercase font-sans">
                  Studio Location
                </p>
                <p className="text-xs text-charcoal mt-1 tracking-wide">
                  Av. Campos Elíseos 120, Polanco, CDMX
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
