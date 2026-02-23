"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import {
  ArrowLeft,
  Plane,
  Clock,
  Star,
  Users,
  Calendar,
  ChevronRight,
  Wifi,
  Tv,
  UtensilsCrossed,
  Luggage,
  Shield,
  Check,
  MapPin,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const flightData: Record<string, {
  id: string; from: string; fromCity: string; to: string; toCity: string;
  airline: string; logo: string; image: string; price: number; duration: string;
  stops: string; rating: number; reviews: number; departure: string; arrival: string;
  aircraft: string; seatPitch: string; seatWidth: string;
}> = {
  "nyc-london": {
    id: "nyc-london", from: "New York (JFK)", fromCity: "New York", to: "London (LHR)", toCity: "London",
    airline: "British Airways", logo: "BA", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&q=85",
    price: 489, duration: "7h 15m", stops: "Non-stop", rating: 4.8, reviews: 1240,
    departure: "08:30 AM", arrival: "08:45 PM", aircraft: "Boeing 777-300ER", seatPitch: "31\"", seatWidth: "17.5\"",
  },
  "la-tokyo": {
    id: "la-tokyo", from: "Los Angeles (LAX)", fromCity: "Los Angeles", to: "Tokyo (NRT)", toCity: "Tokyo",
    airline: "ANA Airlines", logo: "NH", image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&q=85",
    price: 699, duration: "11h 30m", stops: "Non-stop", rating: 4.9, reviews: 892,
    departure: "11:00 AM", arrival: "03:30 PM+1", aircraft: "Boeing 787 Dreamliner", seatPitch: "34\"", seatWidth: "18.5\"",
  },
  "miami-cancun": {
    id: "miami-cancun", from: "Miami (MIA)", fromCity: "Miami", to: "Cancún (CUN)", toCity: "Cancún",
    airline: "American Airlines", logo: "AA", image: "https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=1200&q=85",
    price: 199, duration: "2h 45m", stops: "Non-stop", rating: 4.5, reviews: 2103,
    departure: "06:15 AM", arrival: "08:00 AM", aircraft: "Airbus A321", seatPitch: "30\"", seatWidth: "17\"",
  },
  "chicago-paris": {
    id: "chicago-paris", from: "Chicago (ORD)", fromCity: "Chicago", to: "Paris (CDG)", toCity: "Paris",
    airline: "Air France", logo: "AF", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=85",
    price: 549, duration: "8h 40m", stops: "Non-stop", rating: 4.7, reviews: 756,
    departure: "05:45 PM", arrival: "08:25 AM+1", aircraft: "Airbus A350-900", seatPitch: "32\"", seatWidth: "18\"",
  },
  "sf-dubai": {
    id: "sf-dubai", from: "San Francisco (SFO)", fromCity: "San Francisco", to: "Dubai (DXB)", toCity: "Dubai",
    airline: "Emirates", logo: "EK", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=85",
    price: 799, duration: "15h 55m", stops: "Non-stop", rating: 4.9, reviews: 1567,
    departure: "02:30 PM", arrival: "01:25 PM+1", aircraft: "Airbus A380-800", seatPitch: "34\"", seatWidth: "18\"",
  },
  "nyc-istanbul": {
    id: "nyc-istanbul", from: "New York (JFK)", fromCity: "New York", to: "Istanbul (IST)", toCity: "Istanbul",
    airline: "Turkish Airlines", logo: "TK", image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200&q=85",
    price: 629, duration: "10h 20m", stops: "Non-stop", rating: 4.8, reviews: 934,
    departure: "10:15 PM", arrival: "05:35 PM+1", aircraft: "Boeing 787-9", seatPitch: "32\"", seatWidth: "17.5\"",
  },
};

const classOptions = [
  { id: "economy", label: "Economy", priceMultiplier: 1 },
  { id: "premium", label: "Premium Economy", priceMultiplier: 1.8 },
  { id: "business", label: "Business", priceMultiplier: 3.5 },
  { id: "first", label: "First Class", priceMultiplier: 6 },
];

export default function FlightDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const flight = flightData[id];
  const [selectedClass, setSelectedClass] = useState("economy");
  const [passengers, setPassengers] = useState(1);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-50px" });

  const classMultiplier = classOptions.find((c) => c.id === selectedClass)?.priceMultiplier || 1;
  const basePrice = flight?.price || 499;
  const finalPrice = Math.round(basePrice * classMultiplier);
  const title = flight ? `${flight.fromCity} to ${flight.toCity}` : id.replace(/-/g, " → ");

  return (
    <main className="min-h-screen bg-white">
      <Navbar solid />

      {/* Breadcrumb */}
      <div className="pt-24 pb-4 bg-muted border-b border-border/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/flights" className="hover:text-accent transition-colors">Flights</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground font-medium truncate">{title}</span>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src={flight?.image || "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=1920&q=85"}
          alt={title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-6 left-0 right-0">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-serif text-3xl md:text-4xl text-white font-bold">{title}</h1>
            <p className="text-white/70 text-sm mt-1">{flight?.airline || "Airline"} · {flight?.stops || "Non-stop"}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section ref={contentRef} className="py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left */}
            <motion.div
              className="lg:col-span-2 space-y-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              {/* Flight Route Card */}
              <div className="bg-white rounded-2xl border border-border p-6">
                <h2 className="font-serif text-xl text-foreground mb-5">Flight Details</h2>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-black text-foreground">{flight?.departure || "08:30"}</p>
                    <p className="text-sm text-muted-foreground">{flight?.from || "Origin"}</p>
                  </div>
                  <div className="flex-1 flex flex-col items-center px-4">
                    <p className="text-xs text-muted-foreground mb-1.5">{flight?.duration || "7h"}</p>
                    <div className="w-full flex items-center">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      <div className="flex-1 border-t-2 border-dashed border-accent/40 relative">
                        <Plane className="w-4 h-4 text-accent absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white" />
                      </div>
                      <div className="w-2 h-2 rounded-full bg-accent" />
                    </div>
                    <p className="text-xs font-medium text-accent mt-1.5">{flight?.stops || "Non-stop"}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-black text-foreground">{flight?.arrival || "20:45"}</p>
                    <p className="text-sm text-muted-foreground">{flight?.to || "Destination"}</p>
                  </div>
                </div>

                {/* Aircraft Info */}
                <div className="grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground">Aircraft</p>
                    <p className="text-sm font-semibold text-foreground">{flight?.aircraft || "Boeing 777"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Seat Pitch</p>
                    <p className="text-sm font-semibold text-foreground">{flight?.seatPitch || "31\""}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Seat Width</p>
                    <p className="text-sm font-semibold text-foreground">{flight?.seatWidth || "17.5\""}</p>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="bg-white rounded-2xl border border-border p-6">
                <h2 className="font-serif text-xl text-foreground mb-5">In-flight Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: Wifi, label: "Free Wi-Fi", desc: "High-speed internet" },
                    { icon: Tv, label: "Entertainment", desc: "Seatback screens" },
                    { icon: UtensilsCrossed, label: "Meals", desc: "Complimentary meals" },
                    { icon: Luggage, label: "Baggage", desc: "1 carry-on + 1 checked" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-start gap-3 p-3 bg-muted rounded-xl">
                        <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-accent" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{item.label}</p>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Class Selection */}
              <div className="bg-white rounded-2xl border border-border p-6">
                <h2 className="font-serif text-xl text-foreground mb-5">Select Your Class</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {classOptions.map((cls) => (
                    <button
                      key={cls.id}
                      onClick={() => setSelectedClass(cls.id)}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${
                        selectedClass === cls.id
                          ? "border-accent bg-accent/5"
                          : "border-border hover:border-accent/40"
                      }`}
                    >
                      <p className="text-sm font-bold text-foreground">{cls.label}</p>
                      <p className="text-lg font-black text-accent mt-1">
                        ${Math.round(basePrice * cls.priceMultiplier)}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: Booking Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="sticky top-24 bg-white border border-border rounded-2xl shadow-lg p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <Plane className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{flight?.airline || "Airline"}</p>
                    <p className="text-xs text-muted-foreground">{classOptions.find(c => c.id === selectedClass)?.label}</p>
                  </div>
                </div>

                <div className="mb-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-foreground">${finalPrice}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">per person</p>
                </div>

                {/* Passengers */}
                <div className="mb-5">
                  <label className="block text-xs font-semibold text-foreground mb-1">Passengers</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <select
                      value={passengers}
                      onChange={(e) => setPassengers(+e.target.value)}
                      className="w-full border border-border rounded-xl pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>{n} {n === 1 ? "Passenger" : "Passengers"}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Summary */}
                <div className="border-t border-border pt-4 mb-5 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base fare × {passengers}</span>
                    <span className="font-semibold text-foreground">${finalPrice * passengers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes & fees</span>
                    <span className="font-semibold text-foreground">${Math.round(finalPrice * passengers * 0.15)}</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2">
                    <span className="font-bold text-foreground">Total</span>
                    <span className="font-black text-foreground text-lg">
                      ${finalPrice * passengers + Math.round(finalPrice * passengers * 0.15)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/flights/checkout"
                  className="block w-full bg-accent hover:bg-accent-dark text-white py-3.5 rounded-xl font-bold text-sm text-center transition-all hover:shadow-lg hover:shadow-accent/30 mb-3"
                >
                  Book Flight
                </Link>
                <button className="w-full border border-border text-foreground py-3 rounded-xl font-semibold text-sm hover:bg-muted transition-colors">
                  Save for Later
                </button>

                <div className="mt-5 pt-4 border-t border-border space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Shield className="w-4 h-4 text-accent" />
                    Free cancellation within 24 hours
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Check className="w-4 h-4 text-accent" />
                    Best price guarantee
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-12">
        <Link href="/flights" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to All Flights
        </Link>
      </div>

      <Footer />
    </main>
  );
}
