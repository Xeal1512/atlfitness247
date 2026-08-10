"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { locations } from "@/data/locations";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [mobileLocationsOpen, setMobileLocationsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Features", href: "/#features" },
    { name: "Disciplines", href: "/#disciplines" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/90 backdrop-blur-md shadow-lg py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group outline-none focus-visible:ring-2 focus-visible:ring-atl-accent rounded-lg">
            <div className="w-10 h-10 bg-atl-accent text-charcoal font-bold flex items-center justify-center rounded-sm shadow-[0_0_10px_rgba(0,229,255,0.4)] group-hover:scale-110 transition-transform">
              ATL
            </div>
            <span className="text-foreground text-2xl font-bold uppercase tracking-wider">
              Fitness <span className="text-atl-accent">24/7</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-slate hover:text-foreground font-medium uppercase tracking-wide text-sm transition-colors outline-none focus-visible:text-atl-accent"
              >
                {link.name}
              </Link>
            ))}
            
            {/* Locations Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setLocationsOpen(true)}
              onMouseLeave={() => setLocationsOpen(false)}
            >
              <button 
                className="flex items-center gap-1 text-slate hover:text-foreground font-medium uppercase tracking-wide text-sm transition-colors outline-none focus-visible:text-atl-accent"
                onClick={() => setLocationsOpen(!locationsOpen)}
              >
                Locations
                <svg className={`w-4 h-4 transition-transform duration-200 ${locationsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <AnimatePresence>
                {locationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[400px]"
                  >
                    <div className="bg-charcoal border border-charcoal rounded-sm shadow-xl p-4 grid grid-cols-2 gap-2 relative before:absolute before:-top-2 before:left-1/2 before:-translate-x-1/2 before:w-4 before:h-4 before:bg-charcoal before:border-l before:border-t before:border-charcoal before:rotate-45">
                      {locations.map((loc) => (
                        <Link
                          key={loc.slug}
                          href={`/locations/${loc.slug}`}
                          className="text-slate hover:text-atl-accent hover:bg-background text-sm font-medium py-2 px-3 rounded-sm transition-colors outline-none focus-visible:bg-background focus-visible:text-atl-accent truncate block"
                          onClick={() => setLocationsOpen(false)}
                        >
                          {loc.name}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/#pricing"
              className="text-slate hover:text-foreground font-medium uppercase tracking-wide text-sm transition-colors outline-none focus-visible:text-atl-accent"
            >
              Memberships
            </Link>
            
            <Link
              href="/#contact"
              className="bg-atl-accent hover:bg-atl-accent-hover text-charcoal font-bold py-2 px-6 rounded-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-white shadow-[0_0_15px_rgba(0,229,255,0.3)]"
            >
              JOIN NOW
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground p-2 outline-none focus-visible:ring-2 focus-visible:ring-atl-accent"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open menu"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-lg border-t border-charcoal overflow-hidden max-h-[80vh] overflow-y-auto"
          >
            <div className="flex flex-col px-4 py-6 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate hover:text-foreground font-medium uppercase tracking-wide text-lg py-3 border-b border-charcoal outline-none focus-visible:text-atl-accent"
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Mobile Locations */}
              <div className="border-b border-charcoal py-2">
                <button
                  onClick={() => setMobileLocationsOpen(!mobileLocationsOpen)}
                  className="flex justify-between items-center w-full text-slate hover:text-foreground font-medium uppercase tracking-wide text-lg py-1 outline-none focus-visible:text-atl-accent"
                >
                  Locations
                  <svg className={`w-5 h-5 transition-transform duration-200 ${mobileLocationsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <AnimatePresence>
                  {mobileLocationsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-2 py-3 pl-4 border-l-2 border-charcoal ml-2 mt-2">
                        {locations.map((loc) => (
                          <Link
                            key={loc.slug}
                            href={`/locations/${loc.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-slate hover:text-atl-accent text-base py-1 outline-none focus-visible:text-atl-accent"
                          >
                            {loc.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate hover:text-foreground font-medium uppercase tracking-wide text-lg py-3 border-b border-charcoal outline-none focus-visible:text-atl-accent"
              >
                Memberships
              </Link>
              
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-6 bg-atl-accent text-charcoal text-center font-bold py-4 px-6 rounded-sm shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-white uppercase"
              >
                JOIN NOW
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
