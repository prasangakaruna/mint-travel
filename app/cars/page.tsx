"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Car,
  MapPin,
  Calendar,
  Search,
  Star,
  Users,
  Fuel,
  Settings2,
  ChevronDown,
  Heart,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const carCategories = [
  { id: "all", label: "All Cars" },
  { id: "sedan", label: "Sedan" },
  { id: "suv", label: "SUV" },
  { id: "luxury", label: "Luxury" },
  { id: "convertible", label: "Convertible" },
  { id: "van", label: "Van" },
  { id: "electric", label: "Electric" },
];

const allCars = [
  {
    id: "toyota-camry",
    name: "Toyota Camry",
    category: "sedan",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80",
    price: 45,
    rating: 4.8,
    reviews: 234,
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["GPS", "Bluetooth", "USB", "Cruise Control"],
    badge: "Popular",
    location: "Multiple Locations",
  },
  {
    id: "honda-civic",
    name: "Honda Civic",
    category: "sedan",
    image: "https://images.unsplash.com/photo-1606611013016-969c19ba27d5?w=800&q=80",
    price: 39,
    rating: 4.6,
    reviews: 312,
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["GPS", "Bluetooth", "Backup Camera"],
    badge: "Budget",
    location: "Airport & City",
  },
  {
    id: "jeep-wrangler",
    name: "Jeep Wrangler",
    category: "suv",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
    price: 89,
    rating: 4.9,
    reviews: 189,
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["4WD", "GPS", "Apple CarPlay", "Off-Road"],
    badge: "Adventure",
    location: "Select Locations",
  },
  {
    id: "toyota-rav4",
    name: "Toyota RAV4",
    category: "suv",
    image: "https://images.unsplash.com/photo-1568844293986-8d0400f3a26c?w=800&q=80",
    price: 65,
    rating: 4.7,
    reviews: 456,
    seats: 5,
    transmission: "Automatic",
    fuel: "Hybrid",
    features: ["AWD", "GPS", "Bluetooth", "Safety Suite"],
    badge: "Eco",
    location: "All Locations",
  },
  {
    id: "bmw-3series",
    name: "BMW 3 Series",
    category: "luxury",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
    price: 120,
    rating: 4.9,
    reviews: 156,
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["Leather", "Sunroof", "Premium Sound", "Heated Seats"],
    badge: "Premium",
    location: "Airport & Downtown",
  },
  {
    id: "mercedes-eclass",
    name: "Mercedes E-Class",
    category: "luxury",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
    price: 140,
    rating: 4.9,
    reviews: 98,
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["Leather", "Ambient Lighting", "MBUX", "360 Camera"],
    badge: "Luxury",
    location: "Premium Locations",
  },
  {
    id: "ford-mustang",
    name: "Ford Mustang",
    category: "convertible",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
    price: 99,
    rating: 4.7,
    reviews: 312,
    seats: 4,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["Convertible", "V8 Engine", "Sport Mode", "Premium Sound"],
    badge: "Fun Drive",
    location: "Coastal & City",
  },
  {
    id: "chevrolet-corvette",
    name: "Chevrolet Corvette",
    category: "convertible",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
    price: 189,
    rating: 4.9,
    reviews: 87,
    seats: 2,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["Convertible", "V8", "Performance Pack", "Heads-Up Display"],
    badge: "Exotic",
    location: "Select Locations",
  },
  {
    id: "chrysler-pacifica",
    name: "Chrysler Pacifica",
    category: "van",
    image: "https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=800&q=80",
    price: 79,
    rating: 4.5,
    reviews: 198,
    seats: 7,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["3 Rows", "Entertainment System", "Power Doors", "GPS"],
    badge: "Family",
    location: "All Locations",
  },
  {
    id: "tesla-model3",
    name: "Tesla Model 3",
    category: "electric",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
    price: 85,
    rating: 4.8,
    reviews: 267,
    seats: 5,
    transmission: "Automatic",
    fuel: "Electric",
    features: ["Autopilot", "15\" Touchscreen", "Supercharging", "Glass Roof"],
    badge: "Green",
    location: "Major Cities",
  },
  {
    id: "tesla-modely",
    name: "Tesla Model Y",
    category: "electric",
    image: "https://images.unsplash.com/photo-1619317190312-c40e2e6ac4a0?w=800&q=80",
    price: 95,
    rating: 4.8,
    reviews: 189,
    seats: 5,
    transmission: "Automatic",
    fuel: "Electric",
    features: ["Autopilot", "AWD", "Supercharging", "Towing"],
    badge: "Green",
    location: "Major Cities",
  },
  {
    id: "range-rover-sport",
    name: "Range Rover Sport",
    category: "luxury",
    image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&q=80",
    price: 175,
    rating: 4.9,
    reviews: 76,
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["4WD", "Leather", "Terrain Response", "Meridian Audio"],
    badge: "Luxury SUV",
    location: "Premium Locations",
  },
];

const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export default function CarsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("recommended");
  const [searchLocation, setSearchLocation] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const heroRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true });

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]);
  };

  let filtered = allCars
    .filter((c) => activeCategory === "all" || c.category === activeCategory)
    .filter((c) => searchLocation === "" || c.location.toLowerCase().includes(searchLocation.toLowerCase()) || c.name.toLowerCase().includes(searchLocation.toLowerCase()));

  filtered = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "price-low": return a.price - b.price;
      case "price-high": return b.price - a.price;
      case "rating": return b.rating - a.rating;
      default: return 0;
    }
  });

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] min-h-[380px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80"
          alt="Car Rental"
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
            <Car className="w-7 h-7 text-white" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-bold"
          >
            Rent a <span className="italic text-gradient">Car</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 max-w-xl mt-4 text-base md:text-lg"
          >
            From compact sedans to luxury SUVs — find the perfect car for your trip.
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
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                type="text"
                placeholder="Pick-up location or car name"
                className="w-full border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input type="date" className="w-full border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input type="date" className="w-full border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent" />
            </div>
            <button className="bg-accent hover:bg-accent-dark text-white rounded-xl py-3 font-semibold text-sm transition-all flex items-center justify-center gap-2">
              <Search className="w-4 h-4" />
              Search Cars
            </button>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-10 md:py-14 bg-muted">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {carCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    activeCategory === cat.id
                      ? "bg-accent text-white shadow-md shadow-accent/20"
                      : "bg-muted text-foreground hover:bg-accent/10"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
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

          <p className="text-sm text-muted-foreground mb-6">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> vehicles
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
            {filtered.map((car, i) => (
              <CarCardFull
                key={car.id}
                car={car}
                index={i}
                isFavorite={favorites.includes(car.id)}
                onToggleFavorite={() => toggleFavorite(car.id)}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                <Car className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-2">No cars found</h3>
              <p className="text-muted-foreground text-sm">Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

function CarCardFull({
  car,
  index,
  isFavorite,
  onToggleFavorite,
}: {
  car: (typeof allCars)[number];
  index: number;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
    >
      <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-border/50 transition-all duration-500 h-full flex flex-col">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Link href={`/cars/${car.id}`}>
            <Image
              src={car.image}
              alt={car.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, 25vw"
            />
          </Link>
          <div className="absolute top-3 left-3 bg-accent text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full tracking-wide">
            {car.badge}
          </div>
          <button
            onClick={onToggleFavorite}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? "text-red-500 fill-red-500" : "text-gray-500"}`} />
          </button>
        </div>

        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1">
            <MapPin className="w-3 h-3 text-accent" />
            {car.location}
          </div>
          <Link href={`/cars/${car.id}`}>
            <h3 className="font-serif text-lg text-foreground font-semibold mb-1 group-hover:text-accent transition-colors leading-tight">
              {car.name}
            </h3>
          </Link>

          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
            <span className="flex items-center gap-1"><Users className="w-3 h-3 text-accent" /> {car.seats}</span>
            <span className="flex items-center gap-1"><Settings2 className="w-3 h-3 text-accent" /> {car.transmission}</span>
            <span className="flex items-center gap-1"><Fuel className="w-3 h-3 text-accent" /> {car.fuel}</span>
          </div>

          <div className="flex flex-wrap gap-1 mb-3">
            {car.features.slice(0, 3).map((f) => (
              <span key={f} className="text-[10px] font-medium px-2 py-0.5 bg-muted text-muted-foreground rounded-full">{f}</span>
            ))}
          </div>

          <div className="flex items-end justify-between border-t border-border/50 pt-3 mt-auto">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-foreground">{car.rating}</span>
              <span className="text-xs text-muted-foreground">({car.reviews})</span>
            </div>
            <p className="text-xl font-black text-foreground">
              ${car.price}<span className="text-xs font-normal text-muted-foreground"> /day</span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
