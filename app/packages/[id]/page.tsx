"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import {
  ArrowLeft,
  Star,
  Clock,
  MapPin,
  Users,
  Calendar,
  Check,
  Heart,
  Share2,
  ChevronRight,
  Plane,
  Hotel,
  UtensilsCrossed,
  Camera,
  Shield,
  Headphones,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const allPackages: Record<
  string,
  {
    id: string;
    title: string;
    location: string;
    country: string;
    category: string;
    images: string[];
    price: number;
    originalPrice: number;
    days: number;
    nights: number;
    maxGuests: number;
    rating: number;
    reviews: number;
    highlights: string[];
    badge: string | null;
    badgeColor: string;
    description: string;
    longDescription: string;
    includes: string[];
    excludes: string[];
    itinerary: { day: number; title: string; description: string }[];
  }
> = {
  "maldives-luxury": {
    id: "maldives-luxury",
    title: "Maldives Paradise Escape",
    location: "Maldives",
    country: "Maldives",
    category: "beach",
    images: [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=85",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?w=800&q=80",
      "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=80",
    ],
    price: 2899,
    originalPrice: 3499,
    days: 7,
    nights: 6,
    maxGuests: 4,
    rating: 4.9,
    reviews: 342,
    highlights: ["Overwater Villa", "Snorkeling", "Spa", "Sunset Cruise"],
    badge: "Best Seller",
    badgeColor: "bg-amber-500",
    description: "Escape to crystal-clear waters and pristine white sand beaches with luxury overwater villas.",
    longDescription: "Experience the ultimate tropical paradise in the Maldives. Stay in a luxurious overwater villa suspended above crystal-clear turquoise waters, wake up to the sound of gentle waves, and explore vibrant coral reefs teeming with marine life. This carefully curated package includes snorkeling excursions, spa treatments, a romantic sunset cruise, and gourmet dining experiences that showcase the finest local and international cuisine. Every moment is designed to create unforgettable memories.",
    includes: ["Return flights", "Overwater villa accommodation", "Daily breakfast & dinner", "Airport speedboat transfers", "Snorkeling equipment & guide", "Sunset dolphin cruise", "Spa treatment for two", "24/7 concierge service"],
    excludes: ["Travel insurance", "Personal expenses", "Lunch", "Premium alcoholic beverages", "Scuba diving courses"],
    itinerary: [
      { day: 1, title: "Arrival in Paradise", description: "Arrive at Malé International Airport. Speedboat transfer to your overwater villa. Welcome cocktails and resort orientation. Rest and enjoy sunset views." },
      { day: 2, title: "Ocean Discovery", description: "Morning snorkeling at the house reef. Afternoon spa treatment. Evening: gourmet dinner at the underwater restaurant." },
      { day: 3, title: "Island Exploration", description: "Visit a local island and experience Maldivian culture. Traditional lunch. Afternoon kayaking and paddleboarding." },
      { day: 4, title: "Dolphin Cruise", description: "Free morning at leisure. Afternoon sunset dolphin cruise. Private beach dinner under the stars." },
      { day: 5, title: "Marine Adventure", description: "Deep-sea snorkeling excursion to outer reefs. Discover manta rays and sea turtles. Afternoon relaxation at the infinity pool." },
      { day: 6, title: "Leisure Day", description: "Full day at leisure. Optional water sports. Couple's spa treatment. Farewell dinner." },
      { day: 7, title: "Departure", description: "Sunrise yoga session. Final breakfast at the villa. Speedboat transfer to Malé airport." },
    ],
  },
  "istanbul-cappadocia": {
    id: "istanbul-cappadocia",
    title: "Istanbul & Cappadocia Magic",
    location: "Istanbul & Cappadocia, Turkey",
    country: "Turkey",
    category: "turkey",
    images: [
      "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?w=1200&q=85",
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80",
      "https://images.unsplash.com/photo-1570939274717-7eda259b50ed?w=800&q=80",
      "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=800&q=80",
    ],
    price: 1499,
    originalPrice: 1899,
    days: 8,
    nights: 7,
    maxGuests: 6,
    rating: 4.9,
    reviews: 487,
    highlights: ["Hot Air Balloon", "Blue Mosque", "Grand Bazaar", "Cave Hotel"],
    badge: "Best Seller",
    badgeColor: "bg-amber-500",
    description: "Experience the magic of hot air balloons over fairy chimneys and the historic heart of Istanbul.",
    longDescription: "Discover the enchanting blend of East meets West on this incredible journey through Turkey's most iconic destinations. Start in Istanbul, where ancient empires left their mark in stunning mosques, palaces, and bazaars. Then fly to Cappadocia to witness the surreal landscape of fairy chimneys from a hot air balloon at sunrise. Stay in authentic cave hotels carved into the rock, explore underground cities, and savor world-renowned Turkish cuisine throughout your journey.",
    includes: ["Domestic flights Istanbul-Cappadocia", "4-star boutique hotel in Istanbul", "Cave hotel in Cappadocia", "Daily breakfast", "Hot air balloon ride", "Guided tours", "Airport transfers", "Bosphorus cruise"],
    excludes: ["International flights", "Travel insurance", "Lunch & dinner", "Personal shopping", "Tips"],
    itinerary: [
      { day: 1, title: "Welcome to Istanbul", description: "Arrive at Istanbul Airport. Private transfer to your boutique hotel in Sultanahmet. Evening walk along the Bosphorus." },
      { day: 2, title: "Old Istanbul", description: "Full-day guided tour: Hagia Sophia, Blue Mosque, Topkapi Palace, and the Grand Bazaar." },
      { day: 3, title: "Bosphorus & Beyond", description: "Morning Bosphorus cruise. Visit Dolmabahce Palace. Explore Istiklal Street and Galata Tower." },
      { day: 4, title: "Fly to Cappadocia", description: "Morning flight to Cappadocia. Check into your cave hotel. Sunset viewpoint at Uchisar Castle." },
      { day: 5, title: "Balloon & Valleys", description: "Pre-dawn hot air balloon ride over fairy chimneys. Afternoon hiking in Rose Valley. Turkish pottery workshop." },
      { day: 6, title: "Underground Wonders", description: "Explore Derinkuyu underground city. Visit Goreme Open Air Museum. Traditional Turkish dinner with live music." },
      { day: 7, title: "Pasabag & Avanos", description: "Morning visit to Monks Valley (Pasabag). Avanos pottery town. Afternoon at leisure for shopping." },
      { day: 8, title: "Departure", description: "Breakfast at cave hotel. Transfer to Kayseri Airport for departure flight." },
    ],
  },
  "new-york-city": {
    id: "new-york-city",
    title: "New York City Explorer",
    location: "New York, USA",
    country: "USA",
    category: "usa",
    images: [
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200&q=85",
      "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&q=80",
      "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=800&q=80",
      "https://images.unsplash.com/photo-1522083165195-3424ed129620?w=800&q=80",
    ],
    price: 1899,
    originalPrice: 2299,
    days: 6,
    nights: 5,
    maxGuests: 4,
    rating: 4.8,
    reviews: 612,
    highlights: ["Broadway Show", "Statue of Liberty", "Central Park", "Empire State"],
    badge: "Top Rated",
    badgeColor: "bg-accent",
    description: "Experience the city that never sleeps — from Times Square to the Brooklyn Bridge.",
    longDescription: "Dive into the heart of the Big Apple with this immersive New York City experience. From the iconic Statue of Liberty to the dazzling lights of Broadway, every moment is packed with world-class culture, cuisine, and excitement. Explore Central Park, walk the Brooklyn Bridge, shop on Fifth Avenue, and savor food from around the globe in the city's diverse neighborhoods. This package is perfect for first-time visitors and returning fans alike.",
    includes: ["4-star Midtown Manhattan hotel", "Broadway show tickets", "Statue of Liberty & Ellis Island tour", "Central Park guided bike tour", "Empire State Building observation deck", "Hop-on hop-off bus pass", "Airport transfers", "NYC subway pass"],
    excludes: ["Flights", "Travel insurance", "Meals (unless specified)", "Personal shopping", "Tips"],
    itinerary: [
      { day: 1, title: "Arrive in NYC", description: "Transfer to your Midtown hotel. Evening Times Square exploration and welcome dinner." },
      { day: 2, title: "Iconic Landmarks", description: "Statue of Liberty & Ellis Island ferry. Afternoon at Brooklyn Bridge Park. DUMBO neighborhood walk." },
      { day: 3, title: "Culture & Arts", description: "Metropolitan Museum of Art. Central Park guided bike tour. Evening Broadway show." },
      { day: 4, title: "Manhattan Highlights", description: "Empire State Building at sunrise. Fifth Avenue shopping. Grand Central Terminal. Chelsea Market lunch. High Line walk." },
      { day: 5, title: "Neighborhoods", description: "SoHo and Greenwich Village exploration. Little Italy and Chinatown. Evening rooftop bar experience." },
      { day: 6, title: "Departure", description: "Optional morning jog in Central Park. Brunch before airport transfer." },
    ],
  },
  "hawaii-adventure": {
    id: "hawaii-adventure",
    title: "Hawaii Island Hopping",
    location: "Hawaii, USA",
    country: "USA",
    category: "usa",
    images: [
      "https://images.unsplash.com/photo-1507876466758-bc54f384809c?w=1200&q=85",
      "https://images.unsplash.com/photo-1542259009477-d625272157b7?w=800&q=80",
      "https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=800&q=80",
      "https://images.unsplash.com/photo-1505852679233-d9fd70aff56d?w=800&q=80",
    ],
    price: 3299,
    originalPrice: 3899,
    days: 10,
    nights: 9,
    maxGuests: 6,
    rating: 4.9,
    reviews: 384,
    highlights: ["Volcano Tour", "Snorkeling", "Luau Dinner", "Na Pali Coast"],
    badge: "Best Seller",
    badgeColor: "bg-amber-500",
    description: "Island-hop across Hawaii's most stunning landscapes, from active volcanoes to pristine shores.",
    longDescription: "Embark on the ultimate Hawaiian adventure, hopping between multiple islands to experience the incredible diversity of this Pacific paradise. From the dramatic volcanic landscapes of the Big Island to the lush Na Pali coast of Kauai, every day brings a new breathtaking vista. Enjoy traditional luau celebrations, snorkel in crystal-clear waters, hike through tropical rainforests, and immerse yourself in the warm Aloha spirit.",
    includes: ["Inter-island flights", "Beachfront resort accommodation", "Daily breakfast", "Luau dinner experience", "Volcano National Park tour", "Snorkeling excursion", "Na Pali Coast boat tour", "Airport transfers"],
    excludes: ["International flights", "Travel insurance", "Lunch & most dinners", "Optional activities", "Tips"],
    itinerary: [
      { day: 1, title: "Aloha Oahu", description: "Arrive in Honolulu. Waikiki Beach check-in. Evening sunset at Diamond Head." },
      { day: 2, title: "Pearl Harbor & North Shore", description: "Morning Pearl Harbor memorial. Afternoon North Shore beaches and shave ice." },
      { day: 3, title: "Fly to Maui", description: "Flight to Maui. Check-in at beachfront resort. Sunset snorkeling at Molokini Crater." },
      { day: 4, title: "Road to Hana", description: "Epic Road to Hana drive — waterfalls, bamboo forests, and black sand beaches." },
      { day: 5, title: "Maui Leisure", description: "Free day. Optional whale watching or zipline adventures. Traditional luau dinner." },
      { day: 6, title: "Big Island Arrival", description: "Fly to Big Island. Visit Akaka Falls. Coffee plantation tour in Kona." },
      { day: 7, title: "Volcano Adventure", description: "Full-day Hawaii Volcanoes National Park. Lava tubes. Evening lava glow viewing." },
      { day: 8, title: "Fly to Kauai", description: "Flight to Kauai. Na Pali Coast boat tour. Stunning cliff and waterfall views." },
      { day: 9, title: "Garden Isle", description: "Waimea Canyon ('Grand Canyon of the Pacific'). Fern Grotto. Farewell dinner." },
      { day: 10, title: "Departure", description: "Morning beach walk. Transfer to Lihue Airport for departure." },
    ],
  },
  "antalya-turquoise": {
    id: "antalya-turquoise",
    title: "Antalya Turquoise Coast",
    location: "Antalya, Turkey",
    country: "Turkey",
    category: "turkey",
    images: [
      "https://images.unsplash.com/photo-1619112441682-e28c085e45f9?w=1200&q=85",
      "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=800&q=80",
      "https://images.unsplash.com/photo-1527838832700-5059252407fa?w=800&q=80",
      "https://images.unsplash.com/photo-1600531578416-3e998e149469?w=800&q=80",
    ],
    price: 1199,
    originalPrice: 1499,
    days: 7,
    nights: 6,
    maxGuests: 4,
    rating: 4.7,
    reviews: 326,
    highlights: ["Beach Resort", "Old Town", "Waterfall Tour", "Boat Trip"],
    badge: "Hot Deal",
    badgeColor: "bg-red-500",
    description: "Relax on Turkey's stunning turquoise coast with ancient ruins and dramatic waterfalls nearby.",
    longDescription: "Discover the stunning Turkish Riviera, where turquoise waters meet ancient history. Antalya's coastline is one of the Mediterranean's best-kept secrets, offering pristine beaches, dramatic waterfalls, and a beautifully preserved Old Town. This package combines beach relaxation with cultural excursion, including visits to Roman-era ruins, a boat trip along the coast, and traditional Turkish hammam experience.",
    includes: ["5-star beach resort", "Daily breakfast & dinner", "Airport transfers", "Old Town walking tour", "Düden Waterfall excursion", "Boat trip along the coast", "Turkish hammam experience", "Welcome cocktail"],
    excludes: ["Flights", "Travel insurance", "Lunch", "Personal expenses", "Optional excursions"],
    itinerary: [
      { day: 1, title: "Arrival in Antalya", description: "Transfer to your beach resort. Welcome cocktails by the pool. Evening walk along the marina." },
      { day: 2, title: "Old Town & Waterfalls", description: "Morning Kaleiçi (Old Town) walking tour. Afternoon visit to Düden Waterfalls." },
      { day: 3, title: "Beach & Relax", description: "Full day at the resort's private beach. Optional water sports. Evening entertainment." },
      { day: 4, title: "Coastal Boat Trip", description: "Full-day boat trip along the turquoise coast. Swimming stops. Lunch on board." },
      { day: 5, title: "Ancient Wonders", description: "Excursion to Aspendos Roman Theatre and Perge ancient city. Afternoon hammam." },
      { day: 6, title: "Free Day", description: "Explore at your leisure. Optional Olympos & Cable Car excursion. Farewell dinner." },
      { day: 7, title: "Departure", description: "Final morning by the sea. Transfer to Antalya Airport." },
    ],
  },
};

// Fallback for packages not in the detailed list
const fallbackPackage = {
  images: [
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=85",
    "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=800&q=80",
    "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80",
    "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
  ],
  longDescription: "This incredible tour package has been carefully curated to provide you with an unforgettable travel experience. From stunning landscapes to rich cultural encounters, every moment is designed to inspire and delight. Our expert guides will ensure you discover the very best each destination has to offer.",
  includes: ["Accommodation", "Daily breakfast", "Guided tours", "Airport transfers", "Welcome dinner", "Local transportation"],
  excludes: ["International flights", "Travel insurance", "Personal expenses", "Tips", "Lunch & most dinners"],
  itinerary: [
    { day: 1, title: "Arrival & Welcome", description: "Arrive at your destination. Transfer to your hotel. Welcome dinner and orientation." },
    { day: 2, title: "City Discovery", description: "Full-day guided tour of the major landmarks and attractions." },
    { day: 3, title: "Cultural Immersion", description: "Explore local culture, cuisine, and hidden gems." },
    { day: 4, title: "Adventure Day", description: "Exciting outdoor activities and natural wonders." },
    { day: 5, title: "Departure", description: "Final breakfast and transfer to the airport." },
  ],
};

export default function PackageDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-50px" });

  const pkg = allPackages[id];

  // Build display data from detailed or fallback
  const title = pkg?.title || id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const location = pkg?.location || "Worldwide";
  const price = pkg?.price || 1999;
  const originalPrice = pkg?.originalPrice || 2499;
  const days = pkg?.days || 5;
  const nights = pkg?.nights || 4;
  const maxGuests = pkg?.maxGuests || 4;
  const rating = pkg?.rating || 4.7;
  const reviews = pkg?.reviews || 150;
  const highlights = pkg?.highlights || ["Guided Tour", "Accommodation", "Meals"];
  const badge = pkg?.badge;
  const badgeColor = pkg?.badgeColor || "";
  const description = pkg?.description || "An amazing travel experience awaits.";
  const longDesc = pkg?.longDescription || fallbackPackage.longDescription;
  const images = pkg?.images || fallbackPackage.images;
  const includes = pkg?.includes || fallbackPackage.includes;
  const excludes = pkg?.excludes || fallbackPackage.excludes;
  const itinerary = pkg?.itinerary || fallbackPackage.itinerary;

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "itinerary", label: "Itinerary" },
    { id: "includes", label: "What's Included" },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar solid />

      {/* Breadcrumb */}
      <div className="pt-24 pb-4 bg-muted border-b border-border/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/packages" className="hover:text-accent transition-colors">
              Packages
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground font-medium truncate">{title}</span>
          </div>
        </div>
      </div>

      {/* Image Gallery */}
      <section className="bg-muted pb-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-6">
            {/* Main Image */}
            <div className="md:col-span-3 relative aspect-[16/9] md:aspect-[2/1] rounded-2xl overflow-hidden">
              <Image
                src={images[selectedImage]}
                alt={title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 75vw"
              />
              {badge && (
                <div
                  className={`absolute top-4 left-4 ${badgeColor} text-white text-xs font-bold uppercase px-3 py-1.5 rounded-full tracking-wide`}
                >
                  {badge}
                </div>
              )}
            </div>
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative flex-1 min-h-[70px] rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i
                      ? "border-accent shadow-md"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${title} ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="20vw"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section ref={contentRef} className="py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left: Details */}
            <motion.div
              className="lg:col-span-2"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              {/* Title & Meta */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    {location}
                  </div>
                  <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground font-bold">
                    {title}
                  </h1>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-accent/10 transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        isFavorite ? "text-red-500 fill-red-500" : "text-muted-foreground"
                      }`}
                    />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-accent/10 transition-colors">
                    <Share2 className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-4 mb-6 text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="font-bold text-foreground">{rating}</span>
                  <span>({reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="w-4 h-4 text-accent" />
                  {days} Days / {nights} Nights
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Users className="w-4 h-4 text-accent" />
                  Max {maxGuests} Guests
                </div>
              </div>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2 mb-8">
                {highlights.map((h) => (
                  <span
                    key={h}
                    className="text-xs font-semibold px-3 py-1.5 bg-accent/10 text-accent rounded-full"
                  >
                    {h}
                  </span>
                ))}
              </div>

              {/* Tabs */}
              <div className="flex gap-1 border-b border-border mb-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-5 py-3 text-sm font-semibold transition-colors relative ${
                      activeTab === tab.id
                        ? "text-accent"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              {activeTab === "overview" && (
                <div>
                  <p className="text-foreground leading-relaxed mb-6">{longDesc}</p>
                  <h3 className="font-serif text-2xl text-foreground mb-4">
                    Package Highlights
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { icon: Plane, label: "Flights Included" },
                      { icon: Hotel, label: "Premium Hotels" },
                      { icon: UtensilsCrossed, label: "Meals Included" },
                      { icon: Camera, label: "Guided Tours" },
                      { icon: Shield, label: "Travel Protection" },
                      { icon: Headphones, label: "24/7 Support" },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="flex items-center gap-3 p-3 bg-muted rounded-xl"
                        >
                          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5 text-accent" />
                          </div>
                          <span className="text-sm font-medium text-foreground">
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === "itinerary" && (
                <div className="space-y-4">
                  {itinerary.map((day, i) => (
                    <motion.div
                      key={day.day}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex gap-4"
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-accent text-white text-sm font-bold flex items-center justify-center shrink-0">
                          {day.day}
                        </div>
                        {i < itinerary.length - 1 && (
                          <div className="w-0.5 flex-1 bg-border mt-2" />
                        )}
                      </div>
                      <div className="pb-6">
                        <h4 className="font-semibold text-foreground mb-1">
                          {day.title}
                        </h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {day.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === "includes" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Check className="w-5 h-5 text-green-500" />
                      What&apos;s Included
                    </h3>
                    <ul className="space-y-2.5">
                      {includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-foreground"
                        >
                          <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <X className="w-5 h-5 text-red-500" />
                      Not Included
                    </h3>
                    <ul className="space-y-2.5">
                      {excludes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <X className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Right: Booking Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="sticky top-24 bg-white border border-border rounded-2xl shadow-lg p-6">
                {/* Price */}
                <div className="mb-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-foreground">
                      ${price.toLocaleString()}
                    </span>
                    <span className="text-base text-muted-foreground line-through">
                      ${originalPrice.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">per person</p>
                  <div className="mt-2 inline-flex items-center gap-1 bg-red-50 text-red-600 text-xs font-bold px-2.5 py-1 rounded-full">
                    Save ${(originalPrice - price).toLocaleString()}
                  </div>
                </div>

                {/* Form */}
                <div className="space-y-3 mb-5">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Travel Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="date"
                        className="w-full border border-border rounded-xl pl-10 pr-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Guests
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <select className="w-full border border-border rounded-xl pl-10 pr-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent appearance-none">
                        {Array.from({ length: maxGuests }, (_, i) => i + 1).map(
                          (n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Guest" : "Guests"}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <div className="border-t border-border pt-4 mb-5 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Package price</span>
                    <span className="font-semibold text-foreground">
                      ${price.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes & fees</span>
                    <span className="font-semibold text-foreground">
                      ${Math.round(price * 0.12).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2">
                    <span className="font-bold text-foreground">Total</span>
                    <span className="font-black text-foreground text-lg">
                      ${(price + Math.round(price * 0.12)).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <button className="w-full bg-accent hover:bg-accent-dark text-white py-3.5 rounded-xl font-bold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-accent/30 mb-3">
                  Book Now
                </button>
                <button className="w-full border border-border text-foreground py-3 rounded-xl font-semibold text-sm hover:bg-muted transition-colors">
                  Enquire About This Tour
                </button>

                {/* Trust */}
                <div className="mt-5 pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    <Shield className="w-4 h-4 text-accent" />
                    Free cancellation up to 30 days
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Headphones className="w-4 h-4 text-accent" />
                    24/7 customer support
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Back Link */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12">
        <Link
          href="/packages"
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Packages
        </Link>
      </div>

      <Footer />
    </main>
  );
}

// Missing X import for "Not Included" section
function X({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 6 6 18" />
      <path d="M6 6 18 18" />
    </svg>
  );
}
