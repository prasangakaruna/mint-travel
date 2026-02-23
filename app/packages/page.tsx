"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Star,
  Clock,
  MapPin,
  Search,
  SlidersHorizontal,
  ChevronDown,
  X,
  Palmtree,
  Building2,
  Plane,
  Sparkles,
  Users,
  Heart,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = [
  { id: "all", label: "All Packages", icon: Sparkles },
  { id: "beach", label: "Beach & Island", icon: Palmtree },
  { id: "usa", label: "USA Tours", icon: Building2 },
  { id: "turkey", label: "Turkey Tours", icon: Plane },
];

const allPackages = [
  // Beach Packages
  {
    id: "maldives-luxury",
    title: "Maldives Paradise Escape",
    location: "Maldives",
    category: "beach",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    price: 2899,
    originalPrice: 3499,
    days: 7,
    nights: 6,
    guests: 2,
    rating: 4.9,
    reviews: 342,
    highlights: ["Overwater Villa", "Snorkeling", "Spa"],
    badge: "Best Seller",
    badgeColor: "bg-amber-500",
    description: "Escape to crystal-clear waters and pristine white sand beaches with luxury overwater villas.",
  },
  {
    id: "bali-tropical",
    title: "Bali Tropical Retreat",
    location: "Bali, Indonesia",
    category: "beach",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    price: 1599,
    originalPrice: 1999,
    days: 8,
    nights: 7,
    guests: 2,
    rating: 4.8,
    reviews: 528,
    highlights: ["Rice Terraces", "Temple Tours", "Beach Club"],
    badge: "Popular",
    badgeColor: "bg-accent",
    description: "Immerse yourself in Balinese culture, lush green rice terraces, and stunning island beaches.",
  },
  {
    id: "cancun-allinclusive",
    title: "Cancún All-Inclusive Beach",
    location: "Cancún, Mexico",
    category: "beach",
    image: "https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=800&q=80",
    price: 1299,
    originalPrice: 1799,
    days: 6,
    nights: 5,
    guests: 2,
    rating: 4.7,
    reviews: 419,
    highlights: ["All-Inclusive", "Cenotes", "Ruins Tour"],
    badge: "Hot Deal",
    badgeColor: "bg-red-500",
    description: "All-inclusive Caribbean paradise with Mayan ruins exploration and cenote adventures.",
  },
  {
    id: "santorini-romance",
    title: "Santorini Romantic Getaway",
    location: "Santorini, Greece",
    category: "beach",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
    price: 2199,
    originalPrice: 2699,
    days: 5,
    nights: 4,
    guests: 2,
    rating: 4.9,
    reviews: 267,
    highlights: ["Sunset Cruise", "Wine Tasting", "Caldera View"],
    badge: null,
    badgeColor: "",
    description: "Romantic escape among white-washed buildings with breathtaking sunset views over the caldera.",
  },
  {
    id: "phuket-island",
    title: "Phuket Island Discovery",
    location: "Phuket, Thailand",
    category: "beach",
    image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=800&q=80",
    price: 1199,
    originalPrice: 1499,
    days: 7,
    nights: 6,
    guests: 2,
    rating: 4.6,
    reviews: 389,
    highlights: ["Island Hopping", "Thai Cooking", "Night Markets"],
    badge: null,
    badgeColor: "",
    description: "Explore tropical islands, vibrant markets, and some of the world's most stunning beaches.",
  },
  {
    id: "zanzibar-tropical",
    title: "Zanzibar Beach Paradise",
    location: "Zanzibar, Tanzania",
    category: "beach",
    image: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=800&q=80",
    price: 1899,
    originalPrice: 2299,
    days: 6,
    nights: 5,
    guests: 2,
    rating: 4.7,
    reviews: 178,
    highlights: ["Spice Tour", "Stone Town", "Dhow Cruise"],
    badge: "New",
    badgeColor: "bg-blue-500",
    description: "Discover the spice island's pristine beaches, historic Stone Town, and vibrant coral reefs.",
  },
  // USA Packages
  {
    id: "new-york-city",
    title: "New York City Explorer",
    location: "New York, USA",
    category: "usa",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    price: 1899,
    originalPrice: 2299,
    days: 6,
    nights: 5,
    guests: 2,
    rating: 4.8,
    reviews: 612,
    highlights: ["Broadway Show", "Statue of Liberty", "Central Park"],
    badge: "Top Rated",
    badgeColor: "bg-accent",
    description: "Experience the city that never sleeps — from Times Square to the Brooklyn Bridge.",
  },
  {
    id: "hawaii-adventure",
    title: "Hawaii Island Hopping",
    location: "Hawaii, USA",
    category: "usa",
    image: "https://images.unsplash.com/photo-1507876466758-bc54f384809c?w=800&q=80",
    price: 3299,
    originalPrice: 3899,
    days: 10,
    nights: 9,
    guests: 2,
    rating: 4.9,
    reviews: 384,
    highlights: ["Volcano Tour", "Snorkeling", "Luau Dinner"],
    badge: "Best Seller",
    badgeColor: "bg-amber-500",
    description: "Island-hop across Hawaii's most stunning landscapes, from active volcanoes to pristine shores.",
  },
  {
    id: "grand-canyon-west",
    title: "Grand Canyon & West Coast",
    location: "Arizona & California, USA",
    category: "usa",
    image: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=800&q=80",
    price: 2499,
    originalPrice: 2999,
    days: 8,
    nights: 7,
    guests: 4,
    rating: 4.7,
    reviews: 291,
    highlights: ["Grand Canyon", "Las Vegas", "Hollywood"],
    badge: null,
    badgeColor: "",
    description: "An epic road trip through America's most iconic landscapes, from desert canyons to the Pacific coast.",
  },
  {
    id: "miami-keys",
    title: "Miami & Florida Keys",
    location: "Florida, USA",
    category: "usa",
    image: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=800&q=80",
    price: 1699,
    originalPrice: 2099,
    days: 7,
    nights: 6,
    guests: 2,
    rating: 4.6,
    reviews: 203,
    highlights: ["South Beach", "Key West", "Everglades"],
    badge: "New",
    badgeColor: "bg-blue-500",
    description: "Sun-soaked beaches, Art Deco glamour, and an unforgettable drive to Key West.",
  },
  {
    id: "california-dreaming",
    title: "California Dreaming",
    location: "California, USA",
    category: "usa",
    image: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800&q=80",
    price: 2799,
    originalPrice: 3399,
    days: 9,
    nights: 8,
    guests: 2,
    rating: 4.8,
    reviews: 356,
    highlights: ["San Francisco", "Pacific Highway", "Napa Valley"],
    badge: "Premium",
    badgeColor: "bg-purple-500",
    description: "Drive the iconic Pacific Coast Highway, explore vineyards, and experience the Golden State.",
  },
  {
    id: "yellowstone-national",
    title: "Yellowstone & National Parks",
    location: "Wyoming & Montana, USA",
    category: "usa",
    image: "https://images.unsplash.com/photo-1533419867638-e5cc03599fee?w=800&q=80",
    price: 2199,
    originalPrice: 2599,
    days: 8,
    nights: 7,
    guests: 4,
    rating: 4.7,
    reviews: 244,
    highlights: ["Old Faithful", "Wildlife Safari", "Hot Springs"],
    badge: null,
    badgeColor: "",
    description: "Explore the geothermal wonders, wildlife, and stunning vistas of America's first national park.",
  },
  // Turkey Packages
  {
    id: "istanbul-cappadocia",
    title: "Istanbul & Cappadocia Magic",
    location: "Istanbul & Cappadocia, Turkey",
    category: "turkey",
    image: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?w=800&q=80",
    price: 1499,
    originalPrice: 1899,
    days: 8,
    nights: 7,
    guests: 2,
    rating: 4.9,
    reviews: 487,
    highlights: ["Hot Air Balloon", "Blue Mosque", "Grand Bazaar"],
    badge: "Best Seller",
    badgeColor: "bg-amber-500",
    description: "Experience the magic of hot air balloons over fairy chimneys and the historic heart of Istanbul.",
  },
  {
    id: "antalya-turquoise",
    title: "Antalya Turquoise Coast",
    location: "Antalya, Turkey",
    category: "turkey",
    image: "https://images.unsplash.com/photo-1619112441682-e28c085e45f9?w=800&q=80",
    price: 1199,
    originalPrice: 1499,
    days: 7,
    nights: 6,
    guests: 2,
    rating: 4.7,
    reviews: 326,
    highlights: ["Beach Resort", "Old Town", "Waterfall Tour"],
    badge: "Hot Deal",
    badgeColor: "bg-red-500",
    description: "Relax on Turkey's stunning turquoise coast with ancient ruins and dramatic waterfalls nearby.",
  },
  {
    id: "pamukkale-ephesus",
    title: "Pamukkale & Ephesus Discovery",
    location: "Denizli & Izmir, Turkey",
    category: "turkey",
    image: "https://images.unsplash.com/photo-1600531578416-3e998e149469?w=800&q=80",
    price: 999,
    originalPrice: 1299,
    days: 5,
    nights: 4,
    guests: 4,
    rating: 4.8,
    reviews: 198,
    highlights: ["Thermal Pools", "Ancient Ruins", "Local Cuisine"],
    badge: null,
    badgeColor: "",
    description: "Walk the ancient Roman streets of Ephesus and bathe in Pamukkale's surreal thermal terraces.",
  },
  {
    id: "turkey-full-tour",
    title: "Ultimate Turkey Grand Tour",
    location: "Multi-city, Turkey",
    category: "turkey",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80",
    price: 2399,
    originalPrice: 2999,
    days: 12,
    nights: 11,
    guests: 2,
    rating: 4.9,
    reviews: 156,
    highlights: ["Istanbul", "Cappadocia", "Antalya", "Ephesus"],
    badge: "Premium",
    badgeColor: "bg-purple-500",
    description: "The ultimate Turkey experience — exploring the entire country from east to west, ancient to modern.",
  },
  {
    id: "bodrum-aegean",
    title: "Bodrum Aegean Bliss",
    location: "Bodrum, Turkey",
    category: "turkey",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=800&q=80",
    price: 1099,
    originalPrice: 1399,
    days: 6,
    nights: 5,
    guests: 2,
    rating: 4.6,
    reviews: 142,
    highlights: ["Yacht Cruise", "Bodrum Castle", "Beach Clubs"],
    badge: null,
    badgeColor: "",
    description: "Explore the jewel of the Aegean — yacht cruises, ancient castles, and vibrant beach club life.",
  },
  {
    id: "trabzon-northeast",
    title: "Trabzon & Black Sea Coast",
    location: "Trabzon, Turkey",
    category: "turkey",
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&q=80",
    price: 899,
    originalPrice: 1199,
    days: 5,
    nights: 4,
    guests: 2,
    rating: 4.5,
    reviews: 97,
    highlights: ["Sumela Monastery", "Tea Plantations", "Highland Lakes"],
    badge: "New",
    badgeColor: "bg-blue-500",
    description: "Discover Turkey's hidden gem — misty mountains, clifftop monasteries, and lush tea plantations.",
  },
];

const sortOptions = [
  { value: "recommended", label: "Recommended" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "duration", label: "Duration" },
];

export default function PackagesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const heroRef = useRef<HTMLDivElement>(null);
  const isHeroInView = useInView(heroRef, { once: true });

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  let filtered = allPackages
    .filter((p) => activeCategory === "all" || p.category === activeCategory)
    .filter(
      (p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

  // Sort
  filtered = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "duration":
        return a.days - b.days;
      default:
        return 0;
    }
  });

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=85"
          alt="Travel Packages"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 via-primary/40 to-primary/70" />

        <div
          ref={heroRef}
          className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-accent-light font-semibold text-sm tracking-[0.3em] uppercase mb-4"
          >
            Curated Experiences
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-bold"
          >
            Tour <span className="italic text-gradient">Packages</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 max-w-2xl mt-4 text-base md:text-lg"
          >
            Discover handpicked travel packages to the world&apos;s most
            breathtaking destinations.
          </motion.p>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 w-full max-w-xl"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations, packages..."
                className="w-full bg-white/95 backdrop-blur-sm rounded-full pl-12 pr-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 shadow-xl focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Bar: Categories + Sort */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                      activeCategory === cat.id
                        ? "bg-accent text-white shadow-md shadow-accent/20"
                        : "bg-muted text-foreground hover:bg-accent/10"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Sort & Filter */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-1.5 px-4 py-2 bg-muted rounded-lg text-sm font-medium text-foreground hover:bg-accent/10 transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-muted pl-3 pr-8 py-2 rounded-lg text-sm font-medium text-foreground focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 p-5 bg-muted rounded-2xl border border-border/50"
            >
              <div className="flex flex-col sm:flex-row gap-6">
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">
                    Price Range
                  </p>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) =>
                        setPriceRange([+e.target.value, priceRange[1]])
                      }
                      className="w-24 px-3 py-1.5 bg-white border border-border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                      placeholder="Min"
                    />
                    <span className="text-muted-foreground text-sm">to</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], +e.target.value])
                      }
                      className="w-24 px-3 py-1.5 bg-white border border-border rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-accent"
                      placeholder="Max"
                    />
                  </div>
                </div>
                <button
                  onClick={() => {
                    setPriceRange([0, 5000]);
                    setSearchQuery("");
                    setActiveCategory("all");
                    setSortBy("recommended");
                  }}
                  className="self-end text-sm font-medium text-accent hover:text-accent-dark transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            </motion.div>
          )}

          {/* Results Count */}
          <p className="text-sm text-muted-foreground mb-6">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
            packages
          </p>

          {/* Package Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
              {filtered.map((pkg, i) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  index={i}
                  isFavorite={favorites.includes(pkg.id)}
                  onToggleFavorite={() => toggleFavorite(pkg.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-2">
                No packages found
              </h3>
              <p className="text-muted-foreground text-sm">
                Try adjusting your filters or search query.
              </p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

function PackageCard({
  pkg,
  index,
  isFavorite,
  onToggleFavorite,
}: {
  pkg: (typeof allPackages)[number];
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
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Link href={`/packages/${pkg.id}`}>
            <Image
              src={pkg.image}
              alt={pkg.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </Link>

          {/* Badge */}
          {pkg.badge && (
            <div
              className={`absolute top-3 left-3 ${pkg.badgeColor} text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full tracking-wide`}
            >
              {pkg.badge}
            </div>
          )}

          {/* Favorite */}
          <button
            onClick={onToggleFavorite}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFavorite ? "text-red-500 fill-red-500" : "text-gray-500"
              }`}
            />
          </button>

          {/* Duration */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            <Clock className="w-3 h-3" />
            {pkg.days}D / {pkg.nights}N
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          {/* Location */}
          <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1.5">
            <MapPin className="w-3 h-3 text-accent" />
            {pkg.location}
          </div>

          {/* Title */}
          <Link href={`/packages/${pkg.id}`}>
            <h3 className="font-serif text-base md:text-lg text-foreground font-semibold mb-1.5 group-hover:text-accent transition-colors duration-300 leading-tight">
              {pkg.title}
            </h3>
          </Link>

          {/* Description */}
          <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
            {pkg.description}
          </p>

          {/* Highlights */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {pkg.highlights.slice(0, 3).map((h) => (
              <span
                key={h}
                className="text-[10px] font-medium px-2 py-0.5 bg-muted text-muted-foreground rounded-full"
              >
                {h}
              </span>
            ))}
          </div>

          {/* Rating & Price */}
          <div className="flex items-end justify-between border-t border-border/50 pt-3 mt-auto">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-foreground">
                {pkg.rating}
              </span>
              <span className="text-xs text-muted-foreground">
                ({pkg.reviews})
              </span>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground line-through">
                ${pkg.originalPrice.toLocaleString()}
              </p>
              <p className="text-lg font-black text-foreground">
                ${pkg.price.toLocaleString()}
                <span className="text-xs font-normal text-muted-foreground">
                  {" "}
                  /person
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
