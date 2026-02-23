"use client";

import Link from "next/link";
import Logo from "./Logo";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

const destinations = [
  "Kenya",
  "Tanzania",
  "Botswana",
  "Namibia",
  "Uganda",
  "Rwanda",
  "Zimbabwe",
];

const quickLinks = [
  { label: "Destinations", href: "#destinations" },
  { label: "Departures", href: "#safaris" },
  { label: "Our Process", href: "#process" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block mb-5">
              <Logo variant="light" />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Exclusive, bespoke safari experiences across the most extraordinary
              locations in Africa. Remote, exclusive, and seamless.
            </p>
            {/* Social */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors duration-300"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors duration-300"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors duration-300"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-accent-light mb-5">
              Destinations
            </h4>
            <ul className="space-y-2.5">
              {destinations.map((dest) => (
                <li key={dest}>
                  <a
                    href="#destinations"
                    className="text-white/60 hover:text-accent-light text-sm transition-colors duration-300"
                  >
                    {dest}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-accent-light mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-accent-light text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-accent-light mb-5">
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+441273074734"
                className="flex items-center gap-2.5 text-white/60 hover:text-accent-light text-sm transition-colors duration-300"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                UK: +44 1273 074 734
              </a>
              <a
                href="tel:+15855056307"
                className="flex items-center gap-2.5 text-white/60 hover:text-accent-light text-sm transition-colors duration-300"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                USA: +1 585 505 6307
              </a>
              <a
                href="mailto:enquiries@minttravel.com"
                className="flex items-center gap-2.5 text-white/60 hover:text-accent-light text-sm transition-colors duration-300"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                enquiries@minttravel.com
              </a>
              <p className="flex items-start gap-2.5 text-white/60 text-sm">
                <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                Studio 8, Beaconsfield Studios, Brighton, UK, BN1 4QL
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © Copyright 2016 - {new Date().getFullYear()} MINTTRAVEL.COM
          </p>
          <div className="flex items-center gap-4 text-white/40 text-xs">
            <a
              href="#"
              className="hover:text-accent-light transition-colors duration-300"
            >
              Terms & Conditions
            </a>
            <a
              href="#"
              className="hover:text-accent-light transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-accent-light transition-colors duration-300"
            >
              Financial Protection
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
