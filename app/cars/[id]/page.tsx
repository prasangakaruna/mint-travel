"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { use } from "react";
import {
  ArrowLeft,
  Car,
  Star,
  Users,
  Fuel,
  Settings2,
  MapPin,
  Calendar,
  ChevronRight,
  Shield,
  Check,
  Gauge,
  Snowflake,
  Radio,
  Navigation,
  Eye,
  Lock,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const carData: Record<string, {
  id: string; name: string; category: string; image: string; images: string[];
  price: number; rating: number; reviews: number; seats: number;
  transmission: string; fuel: string; features: string[];
  description: string; location: string; doors: number; luggage: number;
}> = {
  "toyota-camry": {
    id: "toyota-camry", name: "Toyota Camry", category: "Sedan",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&q=85",
      "https://images.unsplash.com/photo-1606611013016-969c19ba27d5?w=800&q=80",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
    ],
    price: 45, rating: 4.8, reviews: 234, seats: 5, transmission: "Automatic", fuel: "Gasoline",
    features: ["GPS Navigation", "Bluetooth", "USB Ports", "Cruise Control", "Backup Camera", "Apple CarPlay", "Android Auto", "Keyless Entry"],
    description: "The Toyota Camry is one of the most reliable and comfortable sedans available. Perfect for both city driving and longer road trips, it offers excellent fuel economy, a spacious interior, and all the modern amenities you need for a smooth ride.",
    location: "Multiple Locations", doors: 4, luggage: 3,
  },
  "jeep-wrangler": {
    id: "jeep-wrangler", name: "Jeep Wrangler", category: "SUV",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&q=85",
      "https://images.unsplash.com/photo-1568844293986-8d0400f3a26c?w=800&q=80",
      "https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=800&q=80",
    ],
    price: 89, rating: 4.9, reviews: 189, seats: 5, transmission: "Automatic", fuel: "Gasoline",
    features: ["4WD", "GPS", "Apple CarPlay", "Off-Road Capability", "Removable Top", "Heated Seats", "Rock Rails", "All-Terrain Tires"],
    description: "The iconic Jeep Wrangler is built for adventure. Whether you're tackling mountain trails or cruising coastal highways, this rugged SUV delivers an unmatched open-air driving experience with serious off-road capability.",
    location: "Select Locations", doors: 4, luggage: 2,
  },
  "bmw-3series": {
    id: "bmw-3series", name: "BMW 3 Series", category: "Luxury",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=85",
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
      "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&q=80",
    ],
    price: 120, rating: 4.9, reviews: 156, seats: 5, transmission: "Automatic", fuel: "Gasoline",
    features: ["Leather Interior", "Sunroof", "Premium Harman Kardon Sound", "Heated Seats", "Navigation Pro", "Parking Assist", "Sport Mode", "Wireless Charging"],
    description: "Experience the ultimate driving machine. The BMW 3 Series combines athletic performance with luxurious comfort. Its turbocharged engine, precision handling, and premium interior make every journey extraordinary.",
    location: "Airport & Downtown", doors: 4, luggage: 3,
  },
  "ford-mustang": {
    id: "ford-mustang", name: "Ford Mustang", category: "Convertible",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=85",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80",
    ],
    price: 99, rating: 4.7, reviews: 312, seats: 4, transmission: "Automatic", fuel: "Gasoline",
    features: ["Convertible Top", "V8 Engine", "Sport Mode", "Premium Sound", "Launch Control", "Performance Exhaust", "Track Apps", "Sync 4"],
    description: "Feel the thrill of the open road in a Ford Mustang convertible. With its legendary V8 power, head-turning design, and wind-in-your-hair driving experience, this is the perfect car for an unforgettable road trip.",
    location: "Coastal & City", doors: 2, luggage: 2,
  },
  "tesla-model3": {
    id: "tesla-model3", name: "Tesla Model 3", category: "Electric",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&q=85",
    images: [
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&q=85",
      "https://images.unsplash.com/photo-1619317190312-c40e2e6ac4a0?w=800&q=80",
      "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&q=80",
    ],
    price: 85, rating: 4.8, reviews: 267, seats: 5, transmission: "Automatic", fuel: "Electric",
    features: ["Autopilot", "15\" Touchscreen", "Supercharging Access", "Glass Roof", "Sentry Mode", "Premium Audio", "Wireless Phone Charging", "360° Cameras"],
    description: "Drive the future with the Tesla Model 3. This all-electric sedan offers incredible range, instant acceleration, and cutting-edge autonomous driving features. Zero emissions, zero compromise on performance or comfort.",
    location: "Major Cities", doors: 4, luggage: 3,
  },
};

const rentalExtras = [
  { id: "insurance", label: "Full Insurance", price: 15, desc: "Zero-deductible coverage" },
  { id: "gps", label: "GPS Navigation", price: 8, desc: "Built-in GPS device" },
  { id: "child-seat", label: "Child Seat", price: 10, desc: "Age-appropriate seat" },
  { id: "extra-driver", label: "Additional Driver", price: 12, desc: "Per day per driver" },
];

export default function CarDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const car = carData[id];
  const [selectedImage, setSelectedImage] = useState(0);
  const [days, setDays] = useState(3);
  const [extras, setExtras] = useState<string[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { once: true, margin: "-50px" });

  const toggleExtra = (extraId: string) => {
    setExtras((prev) => prev.includes(extraId) ? prev.filter((e) => e !== extraId) : [...prev, extraId]);
  };

  const basePrice = car?.price || 75;
  const extrasTotal = extras.reduce((sum, eId) => {
    const extra = rentalExtras.find((e) => e.id === eId);
    return sum + (extra?.price || 0);
  }, 0);
  const totalPerDay = basePrice + extrasTotal;
  const totalPrice = totalPerDay * days;

  const name = car?.name || id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  const images = car?.images || [
    "https://images.unsplash.com/photo-1449965408869-ebd13bc9e5d8?w=1200&q=85",
    "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar solid />

      {/* Breadcrumb */}
      <div className="pt-24 pb-4 bg-muted border-b border-border/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/cars" className="hover:text-accent transition-colors">Cars</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground font-medium truncate">{name}</span>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <section className="bg-muted pb-6">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="md:col-span-3 relative aspect-[16/9] rounded-2xl overflow-hidden">
              <Image src={images[selectedImage]} alt={name} fill className="object-cover" priority sizes="75vw" />
              <div className="absolute top-4 left-4 bg-accent text-white text-xs font-bold uppercase px-3 py-1.5 rounded-full">
                {car?.category || "Vehicle"}
              </div>
            </div>
            <div className="flex md:flex-col gap-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative flex-1 min-h-[70px] rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i ? "border-accent shadow-md" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt={`${name} ${i + 1}`} fill className="object-cover" sizes="20vw" />
                </button>
              ))}
            </div>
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
              <div>
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <MapPin className="w-4 h-4 text-accent" />
                  {car?.location || "Available at multiple locations"}
                </div>
                <h1 className="font-serif text-3xl md:text-4xl text-foreground font-bold mb-2">{name}</h1>
                <div className="flex items-center gap-3 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="font-bold text-foreground">{car?.rating || 4.7}</span>
                    <span className="text-muted-foreground">({car?.reviews || 100} reviews)</span>
                  </div>
                </div>
                <p className="text-foreground leading-relaxed">{car?.description || "A great vehicle for your journey."}</p>
              </div>

              {/* Specs */}
              <div className="bg-muted rounded-2xl p-6">
                <h2 className="font-serif text-xl text-foreground mb-4">Vehicle Specifications</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: Users, label: "Seats", value: `${car?.seats || 5} passengers` },
                    { icon: Settings2, label: "Transmission", value: car?.transmission || "Automatic" },
                    { icon: Fuel, label: "Fuel Type", value: car?.fuel || "Gasoline" },
                    { icon: Gauge, label: "Doors", value: `${car?.doors || 4} doors` },
                  ].map((spec) => {
                    const Icon = spec.icon;
                    return (
                      <div key={spec.label} className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-accent" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">{spec.label}</p>
                          <p className="text-sm font-semibold text-foreground">{spec.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Features */}
              <div>
                <h2 className="font-serif text-xl text-foreground mb-4">Features & Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {(car?.features || ["GPS", "Bluetooth", "AC", "USB"]).map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-accent shrink-0" />
                      <span className="text-foreground">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Extras */}
              <div>
                <h2 className="font-serif text-xl text-foreground mb-4">Add Extras</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {rentalExtras.map((extra) => (
                    <button
                      key={extra.id}
                      onClick={() => toggleExtra(extra.id)}
                      className={`flex items-center justify-between p-4 rounded-xl border-2 text-left transition-all ${
                        extras.includes(extra.id)
                          ? "border-accent bg-accent/5"
                          : "border-border hover:border-accent/40"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-foreground">{extra.label}</p>
                        <p className="text-xs text-muted-foreground">{extra.desc}</p>
                      </div>
                      <p className="text-sm font-bold text-accent">+${extra.price}/day</p>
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
                    <Car className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{name}</p>
                    <p className="text-xs text-muted-foreground">{car?.category || "Vehicle"}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <span className="text-3xl font-black text-foreground">${basePrice}</span>
                  <span className="text-sm text-muted-foreground"> /day</span>
                </div>

                {/* Days */}
                <div className="mb-4">
                  <label className="block text-xs font-semibold text-foreground mb-1">Rental Duration</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <select
                      value={days}
                      onChange={(e) => setDays(+e.target.value)}
                      className="w-full border border-border rounded-xl pl-10 pr-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-accent appearance-none"
                    >
                      {[1, 2, 3, 5, 7, 10, 14, 21, 30].map((d) => (
                        <option key={d} value={d}>{d} {d === 1 ? "Day" : "Days"}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Summary */}
                <div className="border-t border-border pt-4 mb-5 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Base rate × {days} days</span>
                    <span className="font-semibold text-foreground">${basePrice * days}</span>
                  </div>
                  {extras.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Extras × {days} days</span>
                      <span className="font-semibold text-foreground">${extrasTotal * days}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taxes & fees</span>
                    <span className="font-semibold text-foreground">${Math.round(totalPrice * 0.12)}</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2">
                    <span className="font-bold text-foreground">Total</span>
                    <span className="font-black text-foreground text-lg">${totalPrice + Math.round(totalPrice * 0.12)}</span>
                  </div>
                </div>

                <Link
                  href="/cars/checkout"
                  className="block w-full bg-accent hover:bg-accent-dark text-white py-3.5 rounded-xl font-bold text-sm text-center transition-all hover:shadow-lg hover:shadow-accent/30 mb-3"
                >
                  Reserve Now
                </Link>
                <button className="w-full border border-border text-foreground py-3 rounded-xl font-semibold text-sm hover:bg-muted transition-colors">
                  Get a Quote
                </button>

                <div className="mt-5 pt-4 border-t border-border space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Shield className="w-4 h-4 text-accent" />
                    Free cancellation up to 48 hours
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Check className="w-4 h-4 text-accent" />
                    No hidden fees
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-12">
        <Link href="/cars" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to All Cars
        </Link>
      </div>

      <Footer />
    </main>
  );
}
