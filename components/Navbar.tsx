"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";

const destinations = [
  "New York",
  "Los Angeles",
  "Miami",
  "Las Vegas",
  "San Francisco",
  "Hawaii",
];

const navLinks = [
  { label: "Packages", href: "/packages", hasDropdown: false },
  { label: "Hotels", href: "/hotels", hasDropdown: false },
  { label: "Flights", href: "/flights", hasDropdown: false },
  { label: "Cars", href: "/cars", hasDropdown: false },
  { label: "Destinations", href: "#destinations", hasDropdown: true },
  { label: "About Us", href: "#about", hasDropdown: false },
];

interface NavbarProps {
  /** When true the navbar renders in its solid (scrolled) state immediately */
  solid?: boolean;
}

export default function Navbar({ solid = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(solid);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    if (solid) {
      setScrolled(true);
      return;
    }
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [solid]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-2.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Logo variant={scrolled ? "dark" : "light"} />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() =>
                    link.hasDropdown && setDropdownOpen(true)
                  }
                  onMouseLeave={() =>
                    link.hasDropdown && setDropdownOpen(false)
                  }
                >
                  {link.href.startsWith("/") ? (
                    <Link
                      href={link.href}
                      className={`animated-underline flex items-center gap-1 text-[13px] font-medium tracking-widest uppercase transition-colors duration-300 ${
                        scrolled
                          ? "text-foreground hover:text-accent"
                          : "text-white/90 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className={`animated-underline flex items-center gap-1 text-[13px] font-medium tracking-widest uppercase transition-colors duration-300 ${
                        scrolled
                          ? "text-foreground hover:text-accent"
                          : "text-white/90 hover:text-white"
                      }`}
                    >
                      {link.label}
                      {link.hasDropdown && (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </a>
                  )}

                  {/* Dropdown */}
                  {link.hasDropdown && (
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                        >
                          {destinations.map((dest) => (
                            <a
                              key={dest}
                              href="#destinations"
                              className="block px-4 py-2.5 text-sm text-foreground hover:bg-accent/5 hover:text-accent transition-colors"
                            >
                              {dest}
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* CTA + Phone */}
            <div className="hidden lg:flex items-center gap-5">
              <a
                href="tel:+15855056307"
                className={`flex items-center gap-2 text-sm transition-colors duration-300 ${
                  scrolled
                    ? "text-muted-foreground hover:text-accent"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <Phone className="w-4 h-4" />
                +1 585 505 6307
              </a>
              <a
                href="#contact"
                className="bg-accent hover:bg-accent-dark text-white px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-accent/30"
              >
                Contact Us
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 transition-colors ${
                scrolled ? "text-foreground" : "text-white"
              }`}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 bg-primary text-white flex flex-col"
          >
            <div className="pt-24 px-8 flex-1 flex flex-col">
              <div className="space-y-1">
                {navLinks.map((link, i) =>
                  link.href.startsWith("/") ? (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-3 text-2xl font-serif border-b border-white/10 hover:text-accent-light transition-colors"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ) : (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="block py-3 text-2xl font-serif border-b border-white/10 hover:text-accent-light transition-colors"
                    >
                      {link.label}
                    </motion.a>
                  )
                )}
              </div>

              <div className="mt-8">
                <p className="text-xs uppercase tracking-widest text-white/50 mb-3">
                  Destinations
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {destinations.map((dest) => (
                    <a
                      key={dest}
                      href="#destinations"
                      onClick={() => setMobileOpen(false)}
                      className="text-white/70 hover:text-accent-light text-sm py-1 transition-colors"
                    >
                      {dest}
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-auto pb-8 space-y-4">
                <a
                  href="tel:+15855056307"
                  className="flex items-center gap-2 text-white/70"
                >
                  <Phone className="w-4 h-4" />
                  +1 585 505 6307
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="block bg-accent text-white text-center py-3 rounded-full font-semibold hover:bg-accent-dark transition-colors"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
