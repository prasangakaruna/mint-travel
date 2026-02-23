"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Car,
  ArrowRight,
  MapPin,
  Calendar,
  Star,
  Users,
  Fuel,
  Gauge,
  Settings2,
} from "lucide-react";

const popularCars = [
  {
    id: "toyota-camry",
    name: "Toyota Camry",
    category: "Sedan",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80",
    price: 45,
    rating: 4.8,
    reviews: 234,
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["GPS", "Bluetooth", "USB"],
    badge: "Popular",
  },
  {
    id: "jeep-wrangler",
    name: "Jeep Wrangler",
    category: "SUV",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
    price: 89,
    rating: 4.9,
    reviews: 189,
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["4WD", "GPS", "Apple CarPlay"],
    badge: "Top Rated",
  },
  {
    id: "bmw-3series",
    name: "BMW 3 Series",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
    price: 120,
    rating: 4.9,
    reviews: 156,
    seats: 5,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["Leather", "Sunroof", "Premium Sound"],
    badge: "Premium",
  },
  {
    id: "ford-mustang",
    name: "Ford Mustang",
    category: "Convertible",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
    price: 99,
    rating: 4.7,
    reviews: 312,
    seats: 4,
    transmission: "Automatic",
    fuel: "Gasoline",
    features: ["Convertible", "V8 Engine", "Sport Mode"],
    badge: "Fun Drive",
  },
];

export default function CarRentalSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="cars" className="py-20 md:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={sectionRef} className="text-center mb-12 md:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-accent font-semibold text-sm tracking-[0.3em] uppercase mb-4"
          >
            Car Rental
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground"
          >
            Rent Your <span className="italic text-accent">Ride</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto mt-5 text-base md:text-lg leading-relaxed"
          >
            Choose from a wide range of vehicles — from budget-friendly sedans
            to luxury convertibles — at the best prices.
          </motion.p>
        </div>

        {/* Quick Search */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-muted rounded-2xl border border-border/50 p-5 md:p-7 mb-14"
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input
                type="text"
                placeholder="Pick-up location"
                className="w-full bg-white border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input
                type="date"
                className="w-full bg-white border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
              />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <input
                type="date"
                className="w-full bg-white border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent"
              />
            </div>
            <div className="relative">
              <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
              <select className="w-full bg-white border border-border rounded-xl pl-10 pr-3 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-accent appearance-none">
                <option>Any Type</option>
                <option>Sedan</option>
                <option>SUV</option>
                <option>Luxury</option>
                <option>Convertible</option>
                <option>Van</option>
              </select>
            </div>
            <Link
              href="/cars"
              className="bg-accent hover:bg-accent-dark text-white rounded-xl py-3 font-semibold text-sm transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent/30"
            >
              <Car className="w-4 h-4" />
              Search Cars
            </Link>
          </div>
        </motion.div>

        {/* Popular Cars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {popularCars.map((car, i) => (
            <CarCard key={car.id} car={car} index={i} />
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
            href="/cars"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-8 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-accent/30"
          >
            View All Cars
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function CarCard({
  car,
  index,
}: {
  car: (typeof popularCars)[number];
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
        href={`/cars/${car.id}`}
        className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-border/50 transition-all duration-500"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={car.image}
            alt={car.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 640px) 100vw, 25vw"
          />
          <div className="absolute top-3 left-3 bg-accent text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full tracking-wide">
            {car.badge}
          </div>
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-foreground text-[10px] font-bold uppercase px-2.5 py-1 rounded-full">
            {car.category}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-serif text-lg text-foreground font-semibold mb-1 group-hover:text-accent transition-colors">
            {car.name}
          </h3>

          {/* Specs */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3 text-accent" />
              {car.seats}
            </span>
            <span className="flex items-center gap-1">
              <Settings2 className="w-3 h-3 text-accent" />
              {car.transmission}
            </span>
            <span className="flex items-center gap-1">
              <Fuel className="w-3 h-3 text-accent" />
              {car.fuel}
            </span>
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-1 mb-3">
            {car.features.map((f) => (
              <span
                key={f}
                className="text-[10px] font-medium px-2 py-0.5 bg-muted text-muted-foreground rounded-full"
              >
                {f}
              </span>
            ))}
          </div>

          {/* Rating + Price */}
          <div className="flex items-end justify-between border-t border-border/50 pt-3">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-foreground">{car.rating}</span>
              <span className="text-xs text-muted-foreground">({car.reviews})</span>
            </div>
            <p className="text-xl font-black text-foreground">
              ${car.price}
              <span className="text-xs font-normal text-muted-foreground"> /day</span>
            </p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
