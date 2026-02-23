"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Plane,
  ArrowRight,
  ArrowLeftRight,
  MapPin,
  Calendar,
  Users,
  Clock,
  Star,
  TrendingDown,
} from "lucide-react";

const popularFlights = [
  {
    id: "nyc-london",
    from: "New York (JFK)",
    to: "London (LHR)",
    airline: "British Airways",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
    price: 489,
    duration: "7h 15m",
    stops: "Non-stop",
    rating: 4.8,
    departure: "08:30 AM",
    arrival: "08:45 PM",
  },
  {
    id: "la-tokyo",
    from: "Los Angeles (LAX)",
    to: "Tokyo (NRT)",
    airline: "ANA Airlines",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    price: 699,
    duration: "11h 30m",
    stops: "Non-stop",
    rating: 4.9,
    departure: "11:00 AM",
    arrival: "03:30 PM+1",
  },
  {
    id: "miami-cancun",
    from: "Miami (MIA)",
    to: "Cancún (CUN)",
    airline: "American Airlines",
    image: "https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=800&q=80",
    price: 199,
    duration: "2h 45m",
    stops: "Non-stop",
    rating: 4.5,
    departure: "06:15 AM",
    arrival: "08:00 AM",
  },
  {
    id: "chicago-paris",
    from: "Chicago (ORD)",
    to: "Paris (CDG)",
    airline: "Air France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    price: 549,
    duration: "8h 40m",
    stops: "Non-stop",
    rating: 4.7,
    departure: "05:45 PM",
    arrival: "08:25 AM+1",
  },
];

export default function FlightsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [tripType, setTripType] = useState<"roundtrip" | "oneway">("roundtrip");

  return (
    <section id="flights" className="py-20 md:py-32 bg-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={sectionRef} className="text-center mb-12 md:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-accent font-semibold text-sm tracking-[0.3em] uppercase mb-4"
          >
            Flight Booking
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground"
          >
            Find Your <span className="italic text-accent">Flight</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto mt-5 text-base md:text-lg leading-relaxed"
          >
            Search hundreds of airlines to find the best deals on flights to
            destinations worldwide.
          </motion.p>
        </div>

        {/* Quick Search */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg border border-border/50 p-5 md:p-7 mb-14"
        >
          {/* Trip Type Tabs */}
          <div className="flex items-center gap-4 mb-5">
            <button
              onClick={() => setTripType("roundtrip")}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                tripType === "roundtrip"
                  ? "bg-accent text-white"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              Round Trip
            </button>
            <button
              onClick={() => setTripType("oneway")}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                tripType === "oneway"
                  ? "bg-accent text-white"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              <ArrowRight className="w-3.5 h-3.5" />
              One Way
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input
                type="text"
                placeholder="From where?"
                className="w-full border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input
                type="text"
                placeholder="To where?"
                className="w-full border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input
                type="date"
                className="w-full border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
              />
            </div>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <select className="w-full border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent appearance-none">
                <option>1 Passenger</option>
                <option>2 Passengers</option>
                <option>3 Passengers</option>
                <option>4 Passengers</option>
              </select>
            </div>
            <Link
              href="/flights"
              className="bg-accent hover:bg-accent-dark text-white rounded-xl py-3 font-semibold text-sm transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent/30"
            >
              <Plane className="w-4 h-4" />
              Search Flights
            </Link>
          </div>
        </motion.div>

        {/* Popular Flights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {popularFlights.map((flight, i) => (
            <FlightCard key={flight.id} flight={flight} index={i} />
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/flights"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-accent/30"
          >
            View All Flights
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function FlightCard({
  flight,
  index,
}: {
  flight: (typeof popularFlights)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        href={`/flights/${flight.id}`}
        className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-border/50 transition-all duration-500"
      >
        {/* Image */}
        <div className="relative aspect-[3/2] overflow-hidden">
          <Image
            src={flight.image}
            alt={`${flight.from} to ${flight.to}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 bg-accent text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full tracking-wide flex items-center gap-1">
            <TrendingDown className="w-3 h-3" />
            Deal
          </div>
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            <Clock className="w-3 h-3" />
            {flight.duration}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Route */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold text-foreground">{flight.from.split(" (")[0]}</span>
            <Plane className="w-3 h-3 text-accent rotate-90" />
            <span className="text-xs font-bold text-foreground">{flight.to.split(" (")[0]}</span>
          </div>

          {/* Airline + Stops */}
          <p className="text-xs text-muted-foreground mb-1">{flight.airline}</p>
          <p className="text-[10px] font-medium text-accent">{flight.stops}</p>

          {/* Time */}
          <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
            <span>{flight.departure}</span>
            <div className="flex-1 mx-2 border-t border-dashed border-border relative">
              <Plane className="w-3 h-3 text-accent absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white" />
            </div>
            <span>{flight.arrival}</span>
          </div>

          {/* Rating + Price */}
          <div className="flex items-end justify-between border-t border-border/50 pt-3 mt-3">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-foreground">{flight.rating}</span>
            </div>
            <p className="text-xl font-black text-foreground">
              ${flight.price}
              <span className="text-xs font-normal text-muted-foreground"> /person</span>
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
