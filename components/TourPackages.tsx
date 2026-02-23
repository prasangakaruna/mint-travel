"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Star,
  Clock,
  Users,
  MapPin,
  Plane,
  Palmtree,
  Building2,
  Sparkles,
} from "lucide-react";

const categories = [
  { id: "all", label: "All Packages", icon: Sparkles },
  { id: "beach", label: "Beach & Island", icon: Palmtree },
  { id: "usa", label: "USA Tours", icon: Building2 },
  { id: "turkey", label: "Turkey Tours", icon: Plane },
];

const packages = [
  // Beach Packages
  {
    id: "maldives-luxury",
    title: "Maldives Paradise Escape",
    location: "Maldives",
    category: "beach",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    price: "$2,899",
    originalPrice: "$3,499",
    days: 7,
    nights: 6,
    guests: 2,
    rating: 4.9,
    reviews: 342,
    highlights: ["Overwater Villa", "Snorkeling", "Spa"],
    badge: "Best Seller",
    badgeColor: "bg-amber-500",
  },
  {
    id: "bali-tropical",
    title: "Bali Tropical Retreat",
    location: "Bali, Indonesia",
    category: "beach",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    price: "$1,599",
    originalPrice: "$1,999",
    days: 8,
    nights: 7,
    guests: 2,
    rating: 4.8,
    reviews: 528,
    highlights: ["Rice Terraces", "Temple Tours", "Beach Club"],
    badge: "Popular",
    badgeColor: "bg-accent",
  },
  {
    id: "cancun-allinclusive",
    title: "Cancún All-Inclusive Beach",
    location: "Cancún, Mexico",
    category: "beach",
    image: "https://images.unsplash.com/photo-1510097467424-192d713fd8b2?w=800&q=80",
    price: "$1,299",
    originalPrice: "$1,799",
    days: 6,
    nights: 5,
    guests: 2,
    rating: 4.7,
    reviews: 419,
    highlights: ["All-Inclusive", "Cenotes", "Ruins Tour"],
    badge: "Hot Deal",
    badgeColor: "bg-red-500",
  },
  {
    id: "santorini-romance",
    title: "Santorini Romantic Getaway",
    location: "Santorini, Greece",
    category: "beach",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
    price: "$2,199",
    originalPrice: "$2,699",
    days: 5,
    nights: 4,
    guests: 2,
    rating: 4.9,
    reviews: 267,
    highlights: ["Sunset Cruise", "Wine Tasting", "Caldera View"],
    badge: null,
    badgeColor: "",
  },
  // USA Packages
  {
    id: "new-york-city",
    title: "New York City Explorer",
    location: "New York, USA",
    category: "usa",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80",
    price: "$1,899",
    originalPrice: "$2,299",
    days: 6,
    nights: 5,
    guests: 2,
    rating: 4.8,
    reviews: 612,
    highlights: ["Broadway Show", "Statue of Liberty", "Central Park"],
    badge: "Top Rated",
    badgeColor: "bg-accent",
  },
  {
    id: "hawaii-adventure",
    title: "Hawaii Island Hopping",
    location: "Hawaii, USA",
    category: "usa",
    image: "https://images.unsplash.com/photo-1507876466758-bc54f384809c?w=800&q=80",
    price: "$3,299",
    originalPrice: "$3,899",
    days: 10,
    nights: 9,
    guests: 2,
    rating: 4.9,
    reviews: 384,
    highlights: ["Volcano Tour", "Snorkeling", "Luau Dinner"],
    badge: "Best Seller",
    badgeColor: "bg-amber-500",
  },
  {
    id: "grand-canyon-west",
    title: "Grand Canyon & West Coast",
    location: "Arizona & California, USA",
    category: "usa",
    image: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=800&q=80",
    price: "$2,499",
    originalPrice: "$2,999",
    days: 8,
    nights: 7,
    guests: 4,
    rating: 4.7,
    reviews: 291,
    highlights: ["Grand Canyon", "Las Vegas", "Hollywood"],
    badge: null,
    badgeColor: "",
  },
  {
    id: "miami-keys",
    title: "Miami & Florida Keys",
    location: "Florida, USA",
    category: "usa",
    image: "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=800&q=80",
    price: "$1,699",
    originalPrice: "$2,099",
    days: 7,
    nights: 6,
    guests: 2,
    rating: 4.6,
    reviews: 203,
    highlights: ["South Beach", "Key West", "Everglades"],
    badge: "New",
    badgeColor: "bg-blue-500",
  },
  // Turkey Packages
  {
    id: "istanbul-cappadocia",
    title: "Istanbul & Cappadocia Magic",
    location: "Istanbul & Cappadocia, Turkey",
    category: "turkey",
    image: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?w=800&q=80",
    price: "$1,499",
    originalPrice: "$1,899",
    days: 8,
    nights: 7,
    guests: 2,
    rating: 4.9,
    reviews: 487,
    highlights: ["Hot Air Balloon", "Blue Mosque", "Grand Bazaar"],
    badge: "Best Seller",
    badgeColor: "bg-amber-500",
  },
  {
    id: "antalya-turquoise",
    title: "Antalya Turquoise Coast",
    location: "Antalya, Turkey",
    category: "turkey",
    image: "https://images.unsplash.com/photo-1619112441682-e28c085e45f9?w=800&q=80",
    price: "$1,199",
    originalPrice: "$1,499",
    days: 7,
    nights: 6,
    guests: 2,
    rating: 4.7,
    reviews: 326,
    highlights: ["Beach Resort", "Old Town", "Waterfall Tour"],
    badge: "Hot Deal",
    badgeColor: "bg-red-500",
  },
  {
    id: "pamukkale-ephesus",
    title: "Pamukkale & Ephesus Discovery",
    location: "Denizli & Izmir, Turkey",
    category: "turkey",
    image: "https://images.unsplash.com/photo-1600531578416-3e998e149469?w=800&q=80",
    price: "$999",
    originalPrice: "$1,299",
    days: 5,
    nights: 4,
    guests: 4,
    rating: 4.8,
    reviews: 198,
    highlights: ["Thermal Pools", "Ancient Ruins", "Local Cuisine"],
    badge: null,
    badgeColor: "",
  },
  {
    id: "turkey-full-tour",
    title: "Ultimate Turkey Grand Tour",
    location: "Multi-city, Turkey",
    category: "turkey",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80",
    price: "$2,399",
    originalPrice: "$2,999",
    days: 12,
    nights: 11,
    guests: 2,
    rating: 4.9,
    reviews: 156,
    highlights: ["Istanbul", "Cappadocia", "Antalya", "Ephesus"],
    badge: "Premium",
    badgeColor: "bg-purple-500",
  },
];

export default function TourPackages() {
  const [activeCategory, setActiveCategory] = useState("all");
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const filtered =
    activeCategory === "all"
      ? packages.slice(0, 8)
      : packages.filter((p) => p.category === activeCategory);

  return (
    <section id="packages" className="py-20 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={sectionRef} className="text-center mb-12 md:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-accent font-semibold text-sm tracking-[0.3em] uppercase mb-4"
          >
            Tour Packages
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground"
          >
            Explore Our <span className="italic text-accent">Packages</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto mt-5 text-base md:text-lg leading-relaxed"
          >
            From pristine beaches to iconic city skylines, discover curated tour
            packages designed for unforgettable experiences.
          </motion.p>
        </div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-accent text-white shadow-lg shadow-accent/25"
                    : "bg-muted text-foreground hover:bg-accent/10 hover:text-accent"
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.label}
              </button>
            );
          })}
        </motion.div>

        {/* Package Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {filtered.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/packages"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-accent/30"
          >
            View All Packages
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function PackageCard({
  pkg,
  index,
}: {
  pkg: (typeof packages)[number];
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
        href={`/packages/${pkg.id}`}
        className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-border/50 transition-all duration-500"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={pkg.image}
            alt={pkg.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {/* Badge */}
          {pkg.badge && (
            <div
              className={`absolute top-3 left-3 ${pkg.badgeColor} text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full tracking-wide`}
            >
              {pkg.badge}
            </div>
          )}

          {/* Duration overlay */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full">
            <Clock className="w-3 h-3" />
            {pkg.days}D / {pkg.nights}N
          </div>

          {/* Arrow */}
          <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0">
            <ArrowRight className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Location */}
          <div className="flex items-center gap-1 text-muted-foreground text-xs mb-1.5">
            <MapPin className="w-3 h-3 text-accent" />
            {pkg.location}
          </div>

          {/* Title */}
          <h3 className="font-serif text-base md:text-lg text-foreground font-semibold mb-2 group-hover:text-accent transition-colors duration-300 leading-tight">
            {pkg.title}
          </h3>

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
          <div className="flex items-end justify-between border-t border-border/50 pt-3">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-foreground">{pkg.rating}</span>
              <span className="text-xs text-muted-foreground">({pkg.reviews})</span>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground line-through">{pkg.originalPrice}</p>
              <p className="text-lg font-black text-foreground">
                {pkg.price}
                <span className="text-xs font-normal text-muted-foreground"> /person</span>
              </p>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export { packages, categories };
