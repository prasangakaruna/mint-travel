"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  MapPin,
  Calendar,
  Users,
  Building2,
  SlidersHorizontal,
  Map,
  ChevronDown,
  Heart,
  Star,
  Search,
  CheckCircle,
  Zap,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Clock,
} from "lucide-react";

const hotels = [
  {
    id: "royal-mint-hotel",
    name: "The Royal Mint Hotel & Spa",
    location: "Kensington, London",
    distance: "0.8 miles from center",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
    stars: 5,
    rating: 9.4,
    ratingLabel: "Excellent",
    reviews: 1240,
    price: 249,
    totalPrice: 498,
    tags: ["Free Cancellation", "Breakfast Included"],
    badge: "Great value for Kensington",
    badgeType: "value",
    roomType: "Standard King Room",
    verified: true,
    saved: false,
  },
  {
    id: "soho-square-residence",
    name: "The Soho Square Residence",
    location: "Soho, London",
    distance: "0.2 miles from center",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
    stars: 4,
    rating: 8.9,
    ratingLabel: "Very Good",
    reviews: 856,
    price: 189,
    totalPrice: 378,
    tags: ["High Speed WiFi", "Eco-Friendly"],
    badge: "Limited Time Deal",
    badgeType: "deal",
    roomType: "Deluxe Studio",
    verified: true,
    saved: false,
  },
  {
    id: "mayfair-artisan",
    name: "The Mayfair Artisan",
    location: "Mayfair, London",
    distance: "1.1 miles from center",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80",
    stars: 4,
    rating: 9.2,
    ratingLabel: "Excellent",
    reviews: 432,
    price: 315,
    totalPrice: 630,
    tags: ["Rooftop Bar", "Fitness Center"],
    badge: "Only 2 rooms left!",
    badgeType: "urgency",
    roomType: "Artisan Suite",
    verified: false,
    saved: false,
  },
];

const starOptions = [
  { label: "5 Stars", value: 5 },
  { label: "4 Stars", value: 4 },
];

const guestRatingOptions = ["Any", "9.0+ Excellent", "8.0+ Very Good", "7.0+ Good"];
const amenityOptions = [
  { label: "Free WiFi", count: 124 },
  { label: "Pool", count: 42 },
  { label: "Gym", count: 86 },
  { label: "Breakfast Included", count: 98 },
];
const neighborhoodOptions = ["Soho", "Covent Garden", "Kensington"];

export default function HotelSearchResults() {
  const heroRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true });
  const [savedHotels, setSavedHotels] = useState<string[]>([]);
  const [selectedStars, setSelectedStars] = useState<number[]>([4]);
  const [selectedRating, setSelectedRating] = useState("9.0+ Excellent");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(["Free WiFi"]);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState("Kensington");
  const [priceRange, setPriceRange] = useState([50, 500]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchLocation, setSearchLocation] = useState("");

  const toggleSave = (id: string) => {
    setSavedHotels((prev) =>
      prev.includes(id) ? prev.filter((h) => h !== id) : [...prev, id]
    );
  };

  const toggleStar = (star: number) => {
    setSelectedStars((prev) =>
      prev.includes(star) ? prev.filter((s) => s !== star) : [...prev, star]
    );
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((a) => a !== amenity)
        : [...prev, amenity]
    );
  };

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[45vh] min-h-[380px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85"
          alt="Hotels"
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
            <Building2 className="w-7 h-7 text-white" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-bold"
          >
            Find Your <span className="italic text-gradient">Hotel</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 max-w-xl mt-4 text-base md:text-lg"
          >
            Discover exceptional stays at the best prices. From boutique gems to luxury resorts.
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
                placeholder="City, hotel, or destination"
                className="w-full border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input type="date" className="w-full border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent" />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input type="date" className="w-full border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent" />
            </div>
            <button className="bg-accent hover:bg-accent-dark text-white rounded-xl py-3 font-bold text-sm flex items-center justify-center gap-2 transition-all hover:shadow-lg hover:shadow-accent/25">
              <Search className="w-4 h-4" />
              Search Hotels
            </button>
          </div>
        </div>
      </section>

      <div className="bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-72 shrink-0">
          <div className="sticky top-24 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-hotel-text" />
                <h2 className="text-lg font-bold text-hotel-text">Filters</h2>
              </div>
              <button className="text-sm font-semibold text-hotel hover:underline">Clear all</button>
            </div>

            {/* Price */}
            <div className="bg-white rounded-xl border border-hotel-border p-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-hotel-text mb-4">Price Per Night</h3>
              <div className="relative mb-3">
                <input
                  type="range"
                  min={50}
                  max={500}
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([+e.target.value, priceRange[1]])}
                  className="w-full accent-hotel"
                />
                <input
                  type="range"
                  min={50}
                  max={500}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                  className="w-full accent-hotel mt-1"
                />
              </div>
              <div className="flex justify-between text-sm text-hotel-muted">
                <span>${priceRange[0]}</span>
                <span>$500+</span>
              </div>
            </div>

            {/* Star Rating */}
            <div className="bg-white rounded-xl border border-hotel-border p-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-hotel-text mb-4">Star Rating</h3>
              <div className="space-y-3">
                {starOptions.map((opt) => (
                  <label key={opt.value} className="flex items-center gap-3 cursor-pointer">
                    <div
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        selectedStars.includes(opt.value)
                          ? "bg-hotel border-hotel"
                          : "border-hotel-border"
                      }`}
                      onClick={() => toggleStar(opt.value)}
                    >
                      {selectedStars.includes(opt.value) && (
                        <CheckCircle className="w-3.5 h-3.5 text-white" />
                      )}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="flex">
                        {Array.from({ length: opt.value }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-sm text-hotel-text">{opt.label}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Guest Rating */}
            <div className="bg-white rounded-xl border border-hotel-border p-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-hotel-text mb-4">Guest Rating</h3>
              <div className="grid grid-cols-2 gap-2">
                {guestRatingOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSelectedRating(opt)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                      selectedRating === opt
                        ? "bg-hotel text-white border-hotel"
                        : "bg-white text-hotel-text border-hotel-border hover:border-hotel"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-xl border border-hotel-border p-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-hotel-text mb-4">Amenities</h3>
              <div className="space-y-3">
                {amenityOptions.map((opt) => (
                  <label key={opt.label} className="flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                          selectedAmenities.includes(opt.label)
                            ? "bg-hotel border-hotel"
                            : "border-hotel-border"
                        }`}
                        onClick={() => toggleAmenity(opt.label)}
                      >
                        {selectedAmenities.includes(opt.label) && (
                          <CheckCircle className="w-3.5 h-3.5 text-white" />
                        )}
                      </div>
                      <span className="text-sm text-hotel-text">{opt.label}</span>
                    </div>
                    <span className="text-xs text-hotel-muted">({opt.count})</span>
                  </label>
                ))}
              </div>
              <button className="mt-3 text-sm font-semibold text-hotel flex items-center gap-1 hover:underline">
                Show all amenities <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Neighborhood */}
            <div className="bg-white rounded-xl border border-hotel-border p-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-hotel-text mb-4">Neighborhood</h3>
              <div className="space-y-3">
                {neighborhoodOptions.map((opt) => (
                  <label key={opt} className="flex items-center gap-3 cursor-pointer">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        selectedNeighborhood === opt
                          ? "border-hotel"
                          : "border-hotel-border"
                      }`}
                      onClick={() => setSelectedNeighborhood(opt)}
                    >
                      {selectedNeighborhood === opt && (
                        <div className="w-2.5 h-2.5 rounded-full bg-hotel" />
                      )}
                    </div>
                    <span className="text-sm text-hotel-text">{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {/* Results Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-black text-hotel-text">
                154 properties in London
              </h1>
              <p className="text-sm text-hotel-muted">Aug 12 – Aug 14 • 2 guests</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-hotel-border rounded-lg">
                <span className="text-sm font-semibold text-hotel-text">Recommended</span>
                <ChevronDown className="w-4 h-4 text-hotel-muted" />
              </div>
              <button className="flex items-center gap-2 bg-hotel text-white px-4 py-2.5 rounded-lg font-bold text-sm hover:bg-hotel-dark transition-all">
                <Map className="w-4 h-4" />
                View on Map
              </button>
            </div>
          </div>

          {/* Hotel Cards */}
          <div className="space-y-4">
            {hotels.map((hotel) => (
              <Link
                key={hotel.id}
                href={`/hotels/${hotel.id}`}
                className="flex flex-col md:flex-row bg-white rounded-xl border border-hotel-border overflow-hidden group hover:shadow-lg hover:shadow-hotel/5 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative w-full md:w-72 h-56 md:h-auto shrink-0 overflow-hidden">
                  <Image
                    src={hotel.image}
                    alt={hotel.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 288px"
                  />
                  {hotel.verified && (
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-hotel text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-full">
                      <ShieldCheck className="w-3 h-3" />
                      MINT VERIFIED
                    </div>
                  )}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleSave(hotel.id);
                    }}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Heart
                      className={`w-4.5 h-4.5 ${
                        savedHotels.includes(hotel.id)
                          ? "text-red-500 fill-red-500"
                          : "text-hotel-muted"
                      }`}
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 p-5 flex flex-col justify-between min-w-0">
                  <div>
                    {/* Stars */}
                    <div className="flex items-center gap-2 mb-1">
                      <div className="flex">
                        {Array.from({ length: hotel.stars }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    {/* Name & Location */}
                    <h3 className="text-lg font-bold text-hotel-text group-hover:text-hotel transition-colors mb-1">
                      {hotel.name}
                    </h3>
                    <div className="flex items-center gap-1 text-hotel-muted text-sm mb-3">
                      <MapPin className="w-3.5 h-3.5 text-hotel" />
                      {hotel.location} • {hotel.distance}
                    </div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {hotel.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-hotel-bg border border-hotel-border rounded-full text-xs font-medium text-hotel-text"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-end justify-between mt-2">
                    {/* Badge */}
                    <div>
                      {hotel.badgeType === "value" && (
                        <p className="text-sm font-bold text-hotel">{hotel.badge}</p>
                      )}
                      {hotel.badgeType === "deal" && (
                        <p className="text-sm font-bold text-hotel flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5" /> {hotel.badge}
                        </p>
                      )}
                      {hotel.badgeType === "urgency" && (
                        <p className="text-sm font-bold text-red-500 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {hotel.badge}
                        </p>
                      )}
                      <p className="text-xs text-hotel-muted mt-0.5">{hotel.roomType}</p>
                    </div>

                    {/* Price & CTA */}
                    <div className="text-right shrink-0 ml-4">
                      <div className="flex items-center gap-2 justify-end mb-1">
                        <div className="px-2.5 py-1 rounded-lg border-2 border-hotel text-hotel text-sm font-bold">
                          {hotel.rating} {hotel.ratingLabel}
                        </div>
                      </div>
                      <p className="text-xs text-hotel-muted mb-1">{hotel.reviews.toLocaleString()} reviews</p>
                      <p className="text-2xl font-black text-hotel-text">
                        ${hotel.price} <span className="text-sm font-medium text-hotel-muted">/ night</span>
                      </p>
                      <p className="text-xs text-hotel-muted">${hotel.totalPrice} total (incl. taxes)</p>
                      <button
                        onClick={(e) => e.preventDefault()}
                        className="mt-3 px-6 py-2.5 bg-hotel text-white font-bold text-sm rounded-lg hover:bg-hotel-dark transition-all"
                      >
                        Select Room
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-10">
            <button className="w-10 h-10 rounded-lg border border-hotel-border flex items-center justify-center text-hotel-muted hover:border-hotel transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`w-10 h-10 rounded-lg font-bold text-sm flex items-center justify-center transition-colors ${
                  currentPage === p
                    ? "bg-hotel text-white"
                    : "border border-hotel-border text-hotel-text hover:border-hotel"
                }`}
              >
                {p}
              </button>
            ))}
            <span className="text-hotel-muted px-1">...</span>
            <button
              onClick={() => setCurrentPage(15)}
              className={`w-10 h-10 rounded-lg font-bold text-sm flex items-center justify-center border border-hotel-border text-hotel-text hover:border-hotel transition-colors`}
            >
              15
            </button>
            <button className="w-10 h-10 rounded-lg border border-hotel-border flex items-center justify-center text-hotel-muted hover:border-hotel transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      </div>
      </div>

      <Footer />
    </main>
  );
}
