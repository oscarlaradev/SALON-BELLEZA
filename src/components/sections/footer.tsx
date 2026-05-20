"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-charcoal text-alabaster border-t border-[#C8B195]/15 relative z-10 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#C8B195]/10">
          
          {/* Logo & Manifesto Column */}
          <div className="md:col-span-5 flex flex-col space-y-6">
            <h3 className="font-serif text-2xl tracking-[0.25em] text-alabaster">
              LUMIÈRE <span className="font-light text-[#C8B195]">STUDIO</span>
            </h3>
            <p className="text-xs text-alabaster/55 font-light leading-relaxed max-w-sm">
              We operate an architectural sanctuary dedicated to personal transformation and organic physical balance. Every detail of our sanctuary is engineered for supreme comfort and technical precision.
            </p>
            <p className="text-[10px] tracking-widest text-[#C8B195] uppercase font-semibold">
              Established 2026 &bull; Polanco District
            </p>
          </div>

          {/* Directory Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#C8B195] font-bold">
              Directory
            </h4>
            <ul className="space-y-2 text-xs text-alabaster/60 font-light font-sans">
              <li>
                <a
                  href="#services"
                  onClick={(e) => { e.preventDefault(); handleScrollToSection("services"); }}
                  className="hover:text-alabaster transition-colors duration-300"
                  data-cursor="pointer"
                >
                  Treatment Menu
                </a>
              </li>
              <li>
                <a
                  href="#before-after"
                  onClick={(e) => { e.preventDefault(); handleScrollToSection("before-after"); }}
                  className="hover:text-alabaster transition-colors duration-300"
                  data-cursor="pointer"
                >
                  Visual Transformations
                </a>
              </li>
              <li>
                <a
                  href="#staff"
                  onClick={(e) => { e.preventDefault(); handleScrollToSection("staff"); }}
                  className="hover:text-alabaster transition-colors duration-300"
                  data-cursor="pointer"
                >
                  Master Artisans
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => { e.preventDefault(); handleScrollToSection("faq"); }}
                  className="hover:text-alabaster transition-colors duration-300"
                  data-cursor="pointer"
                >
                  Information Registry
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Directory Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] tracking-[0.2em] uppercase text-[#C8B195] font-bold">
              Press & Inquiries
            </h4>
            <ul className="space-y-2 text-xs text-alabaster/60 font-light font-sans">
              <li>
                General Concierge: <span className="text-alabaster font-mono">+52 55 1234 5678</span>
              </li>
              <li>
                Concierge Desk: <span className="text-alabaster font-mono">concierge@lumiere.studio</span>
              </li>
              <li>
                L'Art Journal: <span className="text-[#C8B195] hover:text-alabaster cursor-pointer underline underline-offset-4">Read Editorial Blog</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright & Admin portal entrance */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] tracking-widest uppercase text-alabaster/40 font-light">
          <p>
            &copy; {currentYear} LUMIÈRE STUDIO. All Rights Reserved. Crafted with Sovereign Excellence.
          </p>

          <div className="mt-4 sm:mt-0 flex items-center space-x-6">
            <Link
              href="/admin"
              className="hover:text-[#C8B195] transition-colors duration-300 text-[9px] tracking-[0.3em] font-semibold border-b border-[#C8B195]/20 pb-0.5"
              data-cursor="pointer"
            >
              Administrative Workspace
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
