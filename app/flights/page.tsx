"use client";

import { useState, useRef } from "react";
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
  ChevronDown,
  SlidersHorizontal,
  Search,
  Wifi,
  Tv,
  UtensilsCrossed,
  Luggage,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const flights = [
  {
    id: "nyc-london",
    from: "New York (JFK)",
    fromCity: "New York",
    to: "London (LHR)",
    toCity: "London",
    airline: "British Airways",
    logo: "BA",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
    price: 489,
    duration: "7h 15m",
    stops: "Non-stop",
    rating: 4.8,
    reviews: 1240,
    departure: "08:30 AM",
    arrival: "08:45 PM",
    class: "Economy",
    amenities: ["wifi", "entertainment", "meals", "luggage"],
  },
  {
    id: "la-tokyo",
    from: "Los Angeles (LAX)",
    fromCity: "Los Angeles",
    to: "Tokyo (NRT)",
    toCity: "Tokyo",
    airline: "ANA Airlines",
    logo: "NH",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    price: 699,
    duration: "11h 30m",
    stops: "Non-stop",
    rating: 4.9,
    reviews: 892,
    departure: "11:00 AM",
    arrival: "03:30 PM+1",
    class: "Economy",
    amenities: ["wifi", "entertainment", "meals", "luggage"],
  },
  {
    id: "miami-cancun",
    from: "Miami (MIA)",
    fromCity: "Miami",
    to: "Cancún (CUN)",
    toCity: "Cancún",
    airline: "American Airlines",
    logo: "AA",
    image: "https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=800&q=80",
    price: 199,
    duration: "2h 45m",
    stops: "Non-stop",
    rating: 4.5,
    reviews: 2103,
    departure: "06:15 AM",
    arrival: "08:00 AM",
    class: "Economy",
    amenities: ["entertainment", "luggage"],
  },
  {
    id: "chicago-paris",
    from: "Chicago (ORD)",
    fromCity: "Chicago",
    to: "Paris (CDG)",
    toCity: "Paris",
    airline: "Air France",
    logo: "AF",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    price: 549,
    duration: "8h 40m",
    stops: "Non-stop",
    rating: 4.7,
    reviews: 756,
    departure: "05:45 PM",
    arrival: "08:25 AM+1",
    class: "Economy",
    amenities: ["wifi", "entertainment", "meals", "luggage"],
  },
  {
    id: "sf-dubai",
    from: "San Francisco (SFO)",
    fromCity: "San Francisco",
    to: "Dubai (DXB)",
    toCity: "Dubai",
    airline: "Emirates",
    logo: "EK",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    price: 799,
    duration: "15h 55m",
    stops: "Non-stop",
    rating: 4.9,
    reviews: 1567,
    departure: "02:30 PM",
    arrival: "01:25 PM+1",
    class: "Economy",
    amenities: ["wifi", "entertainment", "meals", "luggage"],
  },
  {
    id: "nyc-istanbul",
    from: "New York (JFK)",
    fromCity: "New York",
    to: "Istanbul (IST)",
    toCity: "Istanbul",
    airline: "Turkish Airlines",
    logo: "TK",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80",
    price: 629,
    duration: "10h 20m",
    stops: "Non-stop",
    rating: 4.8,
    reviews: 934,
    departure: "10:15 PM",
    arrival: "05:35 PM+1",
    class: "Economy",
    amenities: ["wifi", "entertainment", "meals", "luggage"],
  },
  {
    id: "la-honolulu",
    from: "Los Angeles (LAX)",
    fromCity: "Los Angeles",
    to: "Honolulu (HNL)",
    toCity: "Honolulu",
    airline: "Hawaiian Airlines",
    logo: "HA",
    image: "https://images.unsplash.com/photo-1507876466758-bc54f384809c?w=800&q=80",
    price: 299,
    duration: "5h 45m",
    stops: "Non-stop",
    rating: 4.6,
    reviews: 678,
    departure: "08:00 AM",
    arrival: "11:45 AM",
    class: "Economy",
    amenities: ["entertainment", "meals", "luggage"],
  },
  {
    id: "boston-rome",
    from: "Boston (BOS)",
    fromCity: "Boston",
    to: "Rome (FCO)",
    toCity: "Rome",
    airline: "Alitalia",
    logo: "AZ",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80",
    price: 579,
    duration: "8h 55m",
    stops: "Non-stop",
    rating: 4.5,
    reviews: 445,
    departure: "09:30 PM",
    arrival: "11:25 AM+1",
    class: "Economy",
    amenities: ["wifi", "entertainment", "meals", "luggage"],
  },
];

const sortOptions = [
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "duration", label: "Shortest Duration" },
  { value: "rating", label: "Highest Rated" },
];

const amenityIcons: Record<string, React.ElementType> = {
  wifi: Wifi,
  entertainment: Tv,
  meals: UtensilsCrossed,
  luggage: Luggage,
};

export default function FlightsPage() {
  const [sortBy, setSortBy] = useState("price-low");
  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");
  const heroRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true });

  let filtered = flights.filter(
    (f) =>
      (searchFrom === "" || f.fromCity.toLowerCase().includes(searchFrom.toLowerCase())) &&
      (searchTo === "" || f.toCity.toLowerCase().includes(searchTo.toLowerCase()))
  );

  filtered = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "price-low": return a.price - b.price;
      case "price-high": return b.price - a.price;
      case "rating": return b.rating - a.rating;
      case "duration": return parseFloat(a.duration) - parseFloat(b.duration);
      default: return 0;
    }
  });

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] min-h-[380px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=1920&q=80"
          alt="Flights"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-primary/70" />
        <div ref={heroRef} className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center"
          >
            <Plane className="w-7 h-7 text-white" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-bold"
          >
            Search <span className="italic text-gradient">Flights</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 max-w-xl mt-4 text-base md:text-lg"
          >
            Compare prices across hundreds of airlines and book your perfect flight.
          </motion.p>
        </div>
      </section>

      {/* Search Bar */}
      <section className="relative -mt-8 z-10 mx-auto max-w-5xl px-4">
        <div className="bg-white rounded-2xl shadow-xl border border-border/50 p-5">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input
                value={searchFrom}
                onChange={(e) => setSearchFrom(e.target.value)}
                type="text"
                placeholder="From where?"
                className="w-full border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input
                value={searchTo}
                onChange={(e) => setSearchTo(e.target.value)}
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
            <button className="bg-accent hover:bg-accent-dark text-white rounded-xl py-3 font-semibold text-sm transition-all flex items-center justify-center gap-2">
              <Search className="w-4 h-4" />
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-10 md:py-14 bg-muted">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{filtered.length}</span> flights found
            </p>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-muted pl-3 pr-8 py-2 rounded-lg text-sm font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>

          <div className="space-y-4">
            {filtered.map((flight, i) => (
              <motion.div
                key={flight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <Link
                  href={`/flights/${flight.id}`}
                  className="group block bg-white rounded-2xl shadow-sm hover:shadow-lg border border-border/50 overflow-hidden transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Image */}
                    <div className="relative w-full md:w-48 h-40 md:h-auto shrink-0">
                      <Image
                        src={flight.image}
                        alt={flight.toCity}
                        fill
                        className="object-cover"
                        sizes="200px"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-0.5">{flight.airline}</p>
                          <div className="flex items-center gap-3">
                            <div className="text-center">
                              <p className="text-lg font-bold text-foreground">{flight.departure}</p>
                              <p className="text-xs text-muted-foreground">{flight.from}</p>
                            </div>
                            <div className="flex-1 flex flex-col items-center px-4">
                              <p className="text-[10px] text-muted-foreground mb-1">{flight.duration}</p>
                              <div className="w-full border-t border-dashed border-border relative">
                                <Plane className="w-3.5 h-3.5 text-accent absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white" />
                              </div>
                              <p className="text-[10px] font-medium text-accent mt-1">{flight.stops}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-lg font-bold text-foreground">{flight.arrival}</p>
                              <p className="text-xs text-muted-foreground">{flight.to}</p>
                            </div>
                          </div>
                        </div>
                        <div className="text-right ml-4">
                          <p className="text-2xl font-black text-foreground">${flight.price}</p>
                          <p className="text-xs text-muted-foreground">per person</p>
                        </div>
                      </div>

                      {/* Bottom */}
                      <div className="flex items-center justify-between border-t border-border/50 pt-3">
                        <div className="flex items-center gap-3">
                          {flight.amenities.map((a) => {
                            const Icon = amenityIcons[a];
                            return Icon ? (
                              <div key={a} className="w-7 h-7 rounded-full bg-muted flex items-center justify-center" title={a}>
                                <Icon className="w-3.5 h-3.5 text-accent" />
                              </div>
                            ) : null;
                          })}
                        </div>
                        <div className="flex items-center gap-2">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          <span className="text-sm font-bold text-foreground">{flight.rating}</span>
                          <span className="text-xs text-muted-foreground">({flight.reviews})</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
