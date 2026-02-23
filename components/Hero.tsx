"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Plane,
  Car,
  Building2,
  ArrowRightLeft,
  Clock,
  Shield,
  Star,
  Headphones,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

type TabKey = "hotels" | "flights" | "cars";

const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: "hotels", label: "Hotels", icon: <Building2 className="w-[18px] h-[18px]" /> },
  { key: "flights", label: "Flights", icon: <Plane className="w-[18px] h-[18px]" /> },
  { key: "cars", label: "Car Rental", icon: <Car className="w-[18px] h-[18px]" /> },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState<TabKey>("hotels");

  return (
    <section className="relative h-[550px] max-h-[550px] overflow-visible">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80"
        alt="Travel destination"
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#00a897] via-transparent to-white" />

      {/* Content wrapper */}
      <div className="relative z-10 h-full mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col">
        {/* Top: Heading area */}
        <div className="flex-1 flex flex-col items-center justify-center pt-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-center"
          >
            {/* Trust badges inline */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-5">
              {[
                { icon: <Star className="w-3 h-3" />, text: "4.9 Rating" },
                { icon: <Shield className="w-3 h-3" />, text: "Best Price Guarantee" },
                { icon: <Headphones className="w-3 h-3" />, text: "24/7 Support" },
              ].map((item, i) => (
                <span key={i} className="inline-flex items-center gap-1 text-white text-[11px] font-medium">
                  <span className="text-white">{item.icon}</span>
                  {item.text}
                </span>
              ))}
            </div>

            <h1 className="font-serif text-[1.85rem] sm:text-4xl md:text-[2.75rem] text-white font-bold leading-[1.15]">
              Where Would You Like to Go?
            </h1>
            <p className="text-white text-sm mt-2.5 max-w-md mx-auto">
              Search hotels, flights, and car rentals — all in one place.
            </p>
          </motion.div>
        </div>

        {/* Bottom: Search Card — anchored at the bottom, half overlapping */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.55 }}
          className="w-full max-w-[920px] mx-auto mb-[-52px]"
        >
          <div className="bg-white rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.10)] border border-[#e8ecef] overflow-hidden">
            {/* Tabs */}
            <div className="flex bg-[#fafbfc] border-b border-[#eef0f2]">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative flex-1 flex items-center justify-center gap-2 py-3 text-[13px] font-semibold transition-all duration-200 ${
                    activeTab === tab.key
                      ? "text-accent bg-white"
                      : "text-[#9ca3af] hover:text-[#6b7280]"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                  {activeTab === tab.key && (
                    <motion.div
                      layoutId="hero-tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-accent rounded-t-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="p-4 md:p-5">
              <AnimatePresence mode="wait">
                {activeTab === "hotels" && <HotelSearch key="hotels" />}
                {activeTab === "flights" && <FlightSearch key="flights" />}
                {activeTab === "cars" && <CarSearch key="cars" />}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Hotel Search ─── */
function HotelSearch() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      transition={{ duration: 0.18 }}
      className="space-y-3.5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        <SearchField icon={<MapPin className="w-4 h-4" />} label="Destination" placeholder="Where are you going?" />
        <SearchField icon={<Calendar className="w-4 h-4" />} label="Check-in" placeholder="Add date" type="date" />
        <SearchField icon={<Calendar className="w-4 h-4" />} label="Check-out" placeholder="Add date" type="date" />
        <SearchField icon={<Users className="w-4 h-4" />} label="Guests & Rooms" placeholder="2 guests, 1 room" />
      </div>
      <SearchButton href="/hotels" label="Search Hotels" />
    </motion.div>
  );
}

/* ─── Flight Search ─── */
function FlightSearch() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      transition={{ duration: 0.18 }}
      className="space-y-3.5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1fr_auto_1fr_1fr_1fr] gap-3 items-end">
        <SearchField icon={<Plane className="w-4 h-4" />} label="From" placeholder="Departure city" />
        <div className="hidden md:flex items-center justify-center pb-0.5">
          <button className="w-8 h-8 rounded-full border-2 border-[#e8ecef] flex items-center justify-center text-accent hover:bg-accent/5 hover:border-accent/30 transition-all">
            <ArrowRightLeft className="w-3.5 h-3.5" />
          </button>
        </div>
        <SearchField icon={<MapPin className="w-4 h-4" />} label="To" placeholder="Arrival city" />
        <SearchField icon={<Calendar className="w-4 h-4" />} label="Departure" placeholder="Add date" type="date" />
        <SearchField icon={<Users className="w-4 h-4" />} label="Travelers" placeholder="1 adult" />
      </div>
      <SearchButton href="/flights" label="Search Flights" />
    </motion.div>
  );
}

/* ─── Car Search ─── */
function CarSearch() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -5 }}
      transition={{ duration: 0.18 }}
      className="space-y-3.5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        <SearchField icon={<MapPin className="w-4 h-4" />} label="Pick-up Location" placeholder="City or airport" />
        <SearchField icon={<Calendar className="w-4 h-4" />} label="Pick-up Date" placeholder="Add date" type="date" />
        <SearchField icon={<Calendar className="w-4 h-4" />} label="Drop-off Date" placeholder="Add date" type="date" />
        <SearchField icon={<Clock className="w-4 h-4" />} label="Pick-up Time" placeholder="10:00 AM" />
      </div>
      <SearchButton href="/cars" label="Search Cars" />
    </motion.div>
  );
}

/* ─── Search Button (full-width, prominent) ─── */
function SearchButton({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="w-full bg-accent hover:bg-accent-dark text-white h-12 rounded-xl font-bold text-[15px] transition-all duration-200 flex items-center justify-center gap-2.5 hover:shadow-xl hover:shadow-accent/25 active:scale-[0.99]"
    >
      <Search className="w-[18px] h-[18px]" />
      {label}
    </Link>
  );
}

/* ─── Reusable Field ─── */
function SearchField({
  icon,
  label,
  placeholder,
  type = "text",
}: {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div className="group min-w-0">
      <label className="text-[11px] font-medium text-[#6b7280] mb-1 block">
        {label}
      </label>
      <div className="flex items-center gap-2 bg-[#f9fafb] border border-[#e5e7eb] rounded-xl px-3 h-[44px] transition-all duration-150 group-focus-within:border-accent group-focus-within:bg-white group-focus-within:shadow-[0_0_0_3px_rgba(0,168,151,0.08)] hover:border-[#d1d5db]">
        <span className="text-[#9ca3af] group-focus-within:text-accent transition-colors shrink-0">
          {icon}
        </span>
        <input
          type={type}
          placeholder={placeholder}
          className="flex-1 text-sm text-[#1a1a2e] font-medium placeholder:text-[#c0c5cc] placeholder:font-normal focus:outline-none bg-transparent min-w-0"
        />
      </div>
    </div>
  );
}
